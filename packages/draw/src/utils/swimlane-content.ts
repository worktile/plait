import {
    PlaitBoard,
    PlaitElement,
    PlaitGroup,
    PlaitGroupElement,
    Point,
    RectangleClient,
    getElementsInGroup,
    getGroupByElement,
    getRectangleByGroup
} from '@plait/core';
import { PlaitDrawElement, PlaitSwimlane, PlaitArrowLine, PlaitVectorLine } from '../interfaces';
import { getSwimlaneBodies } from './swimlane';

export function getSwimlaneContentChanges(board: PlaitBoard, swimlane: PlaitSwimlane, index: number, removeCount: number) {
    const horizontal = PlaitDrawElement.isHorizontalSwimlane(swimlane);
    const lanes = horizontal ? swimlane.rows : swimlane.columns;
    if (index === lanes.length) {
        return { moved: [], removed: [], groupUpdates: [] as { element: PlaitElement; groupId: string | undefined }[] };
    }
    const bodies = getSwimlaneBodies(board, swimlane);
    const getLane = ([x, y]: Point) => {
        const body = bodies.find(({ points: [[x0, y0], [x1, y1]] }) => x0 <= x && x < x1 && y0 <= y && y < y1);
        return body && (horizontal ? body.rowId : body.columnId);
    };
    const deletedLanes = new Set(lanes.slice(index, index + removeCount).map((lane) => lane.id));
    const shiftedLanes = new Set(lanes.slice(index + removeCount).map((lane) => lane.id));
    const moved = new Set<PlaitElement>();
    const removed = new Set<PlaitElement>();
    const shapeLanes = new Map<string, string>();
    const lines: (PlaitArrowLine | PlaitVectorLine)[] = [];

    function collect(element: PlaitElement, lane: string | undefined) {
        if (!lane) {
            return;
        }
        if (deletedLanes.has(lane)) {
            removed.add(element);
        }
        if (shiftedLanes.has(lane)) {
            moved.add(element);
        }
        if (PlaitDrawElement.isShapeElement(element)) {
            shapeLanes.set(element.id, lane);
        }
    }

    for (const element of board.children) {
        if (PlaitDrawElement.isArrowLine(element) || PlaitDrawElement.isVectorLine(element)) {
            lines.push(element);
        }
        if (element.groupId || PlaitDrawElement.isSwimlane(element)) {
            continue;
        }
        if (PlaitGroupElement.isGroup(element)) {
            const members = getElementsInGroup(board, element, true, true);
            if (members.some(PlaitDrawElement.isSwimlane)) {
                continue;
            }
            const lane = getLane(RectangleClient.getCenterPoint(getRectangleByGroup(board, element, true)));
            collect(element, lane);
            members.forEach((member) => collect(member, lane));
        } else if (PlaitDrawElement.isShapeElement(element)) {
            const rect = board.getRectangle(element);
            if (rect) {
                collect(element, getLane(RectangleClient.getCenterPoint(rect)));
            }
        }
    }

    for (const line of lines) {
        const arrow = PlaitDrawElement.isArrowLine(line) ? line : undefined;
        const sourceId = arrow?.source.boundId;
        const targetId = arrow?.target.boundId;
        const sourceLane = sourceId ? shapeLanes.get(sourceId) : undefined;
        const targetLane = targetId ? shapeLanes.get(targetId) : undefined;
        if ((sourceLane && deletedLanes.has(sourceLane)) || (targetLane && deletedLanes.has(targetLane))) {
            moved.delete(line);
            removed.add(line);
            continue;
        }
        if (line.groupId) {
            if (
                moved.has(line) &&
                ((sourceId && !(sourceLane && shiftedLanes.has(sourceLane))) || (targetId && !(targetLane && shiftedLanes.has(targetLane))))
            ) {
                moved.delete(line);
            }
            continue;
        }
        // 单端移动时由连线组件重算绑定端点，两端同移时才平移手动折点。
        if (sourceId && targetId) {
            if (sourceLane && targetLane && shiftedLanes.has(sourceLane) && shiftedLanes.has(targetLane)) {
                moved.add(line);
            }
        } else {
            const pointLanes = line.points.map((point, i) => {
                if (i === 0 && sourceId) {
                    return sourceLane;
                }
                if (i === line.points.length - 1 && targetId) {
                    return targetLane;
                }
                return getLane(point);
            });
            if (pointLanes.every((lane) => lane && deletedLanes.has(lane))) {
                removed.add(line);
            } else if (pointLanes.every((lane) => lane && shiftedLanes.has(lane))) {
                moved.add(line);
            }
        }
    }
    const groupUpdates = pruneIncompleteGroups(board, removed, moved);
    const removedElements = [...removed];
    return {
        moved: [...moved],
        removed: [...removedElements.filter(PlaitDrawElement.isLine), ...removedElements.filter((item) => !PlaitDrawElement.isLine(item))],
        groupUpdates
    };
}

function pruneIncompleteGroups(board: PlaitBoard, removed: Set<PlaitElement>, moved: Set<PlaitElement>) {
    const reparented = new Set<PlaitElement>();
    const promoted = new Set<PlaitGroup>();
    const queue: PlaitGroup[] = [];
    const queued = new Set<PlaitGroup>();
    const enqueueParent = (element: PlaitElement) => {
        const parent = element.groupId ? (getGroupByElement(board, element) as PlaitGroup | null) : null;
        if (parent && !removed.has(parent) && !queued.has(parent)) {
            queued.add(parent);
            queue.push(parent);
        }
    };
    removed.forEach(enqueueParent);
    while (queue.length) {
        const group = queue.shift()!;
        if (removed.has(group)) {
            continue;
        }
        const remaining = getElementsInGroup(board, group, false, true).filter(
            (item) => !removed.has(item) || promoted.has(item as PlaitGroup)
        );
        if (remaining.length <= 1) {
            removed.add(group);
            moved.delete(group);
            if (remaining.length === 1) {
                promoted.add(group);
                reparented.add(remaining[0]);
            } else {
                enqueueParent(group);
            }
        }
    }
    const updates: { element: PlaitElement; groupId: string | undefined }[] = [];
    reparented.forEach((element) => {
        if (removed.has(element)) {
            return;
        }
        const ancestors = getGroupByElement(board, element, true) as PlaitGroup[];
        const nextGroup = ancestors.find((group) => !removed.has(group));
        updates.push({ element, groupId: nextGroup?.id });
    });
    return updates;
}
