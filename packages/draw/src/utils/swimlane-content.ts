import {
    PlaitBoard,
    PlaitElement,
    PlaitGroup,
    PlaitGroupElement,
    Point,
    RectangleClient,
    depthFirstRecursion,
    getRectangleByElements,
    rotatePoints
} from '@plait/core';
import { PlaitDrawElement, PlaitSwimlane, PlaitArrowLine, PlaitVectorLine } from '../interfaces';
import { getSwimlaneBodies } from './swimlane';

export type SwimlaneContentAction = 'move' | 'remove' | 'keep';

interface HalfOpenBounds {
    minX: number;
    minY: number;
    maxX: number;
    maxY: number;
}

export function getLineAction(
    line: PlaitArrowLine | PlaitVectorLine,
    groupAction: SwimlaneContentAction | undefined,
    shapeActions: ReadonlyMap<string, SwimlaneContentAction>,
    getPointAction: (point: Point) => SwimlaneContentAction,
    movingSwimlane = false
): SwimlaneContentAction {
    const arrow = PlaitDrawElement.isArrowLine(line) ? line : undefined;
    const sourceId = arrow?.source.boundId;
    const targetId = arrow?.target.boundId;
    const sourceAction = sourceId ? shapeActions.get(sourceId) : undefined;
    const targetAction = targetId ? shapeActions.get(targetId) : undefined;
    if (sourceAction === 'remove' || targetAction === 'remove') {
        return 'remove';
    }
    if (groupAction) {
        if (groupAction !== 'move') {
            return groupAction;
        }
        // Bound endpoints are resolved from their shapes when drawn. Free ends travel with the group.
        if (movingSwimlane && (!sourceId || !targetId)) {
            return 'move';
        }
        return (!sourceId || sourceAction === 'move') && (!targetId || targetAction === 'move') ? 'move' : 'keep';
    }
    if (movingSwimlane) {
        // For ungrouped lines, only the endpoints determine whether manual bends travel with the swimlane.
        if (!line.points.length) {
            return 'keep';
        }
        const start = sourceId ? sourceAction : getPointAction(line.points[0]);
        const end = targetId ? targetAction : getPointAction(line.points[line.points.length - 1]);
        return start === 'move' && end === 'move' ? 'move' : 'keep';
    }
    // 单端移动时由连线组件重算绑定端点，两端同移时才平移手动折点。
    if (sourceId && targetId) {
        return sourceAction === 'move' && targetAction === 'move' ? 'move' : 'keep';
    }
    const pointActions = line.points.map((point, i) => {
        if (i === 0 && sourceId) {
            return sourceAction ?? 'keep';
        }
        if (i === line.points.length - 1 && targetId) {
            return targetAction ?? 'keep';
        }
        return getPointAction(point);
    });
    if (pointActions.length && pointActions.every((action) => action === 'remove')) {
        return 'remove';
    }
    if (pointActions.length && pointActions.every((action) => action === 'move')) {
        return 'move';
    }
    return 'keep';
}

export function getSwimlaneContentChanges(board: PlaitBoard, swimlane: PlaitSwimlane, index: number, removeCount: number) {
    const horizontal = PlaitDrawElement.isHorizontalSwimlane(swimlane);
    const lanes = horizontal ? swimlane.rows : swimlane.columns;
    if (index === lanes.length) {
        return { moved: [], removed: [], groupUpdates: [] as { element: PlaitElement; groupId: string | undefined }[] };
    }
    const bodies = getSwimlaneBodies(board, swimlane);
    const deletedRegion = getRegionBounds(bodies.slice(index, index + removeCount));
    const shiftedRegion = getRegionBounds(bodies.slice(index + removeCount));
    const getPointAction = (point: Point): SwimlaneContentAction => {
        if (isPointInBounds(point, deletedRegion)) {
            return 'remove';
        }
        if (isPointInBounds(point, shiftedRegion)) {
            return 'move';
        }
        return 'keep';
    };

    const { moved, removed, groupById, membersByGroupId } = collectSwimlaneContent(board, getPointAction);
    const groupUpdates = pruneIncompleteGroups(groupById, membersByGroupId, removed, moved);
    const removedElements = [...removed];
    return {
        moved: [...moved],
        removed: [...removedElements.filter(PlaitDrawElement.isLine), ...removedElements.filter((item) => !PlaitDrawElement.isLine(item))],
        groupUpdates
    };
}

export function getSwimlaneMovingElements(board: PlaitBoard, elements: PlaitElement[]) {
    const regions = elements.filter(PlaitDrawElement.isSwimlane).map((swimlane) => ({
        bounds: getRegionBounds(getSwimlaneBodies(board, swimlane)),
        center: RectangleClient.getCenterPoint(RectangleClient.getRectangleByPoints(swimlane.points)),
        angle: swimlane.angle
    }));
    if (!regions.length) {
        return [];
    }

    const getPointAction = (point: Point): SwimlaneContentAction => {
        const inside = regions.some(({ bounds, center, angle }) =>
            isPointInBounds(angle ? rotatePoints(point, center, -angle) : point, bounds)
        );
        return inside ? 'move' : 'keep';
    };
    const { moved } = collectSwimlaneContent(board, getPointAction, elements);
    return [...moved].filter((element) => !PlaitGroupElement.isGroup(element));
}

function collectSwimlaneContent(
    board: PlaitBoard,
    getPointAction: (point: Point) => SwimlaneContentAction,
    movingElements?: PlaitElement[]
) {
    const groupById = new Map<string, PlaitGroup>();
    const membersByGroupId = new Map<string, PlaitElement[]>();
    const lines: (PlaitArrowLine | PlaitVectorLine)[] = [];
    const topLevelElements: PlaitElement[] = [];

    for (const element of board.children) {
        if (PlaitGroupElement.isGroup(element)) {
            groupById.set(element.id, element);
        }
        if (PlaitDrawElement.isArrowLine(element) || PlaitDrawElement.isVectorLine(element)) {
            lines.push(element);
        }
        if (element.groupId) {
            let members = membersByGroupId.get(element.groupId);
            if (!members) {
                members = [];
                membersByGroupId.set(element.groupId, members);
            }
            members.push(element);
        } else if (!PlaitDrawElement.isSwimlane(element)) {
            topLevelElements.push(element);
        }
    }

    const moved = new Set<PlaitElement>();
    const removed = new Set<PlaitElement>();
    const elementActions = new Map<string, SwimlaneContentAction>();
    const lineGroupActions = new Map<string, SwimlaneContentAction>();
    const applyAction = (element: PlaitElement, action: SwimlaneContentAction) => {
        if (action === 'remove') {
            removed.add(element);
        } else if (action === 'move') {
            moved.add(element);
        }
    };

    for (const element of topLevelElements) {
        if (PlaitGroupElement.isGroup(element)) {
            const { all, leaves } = collectGroupDescendants(element, membersByGroupId);
            if (!leaves.length || all.some(PlaitDrawElement.isSwimlane)) {
                continue;
            }
            const drawables: PlaitElement[] = [];
            leaves.forEach((leaf) => {
                depthFirstRecursion(
                    leaf,
                    (node) => drawables.push(node),
                    () => true
                );
            });
            const action = getPointAction(RectangleClient.getCenterPoint(getRectangleByElements(board, drawables, false)));
            applyAction(element, action);
            for (const member of all) {
                if (PlaitDrawElement.isArrowLine(member) || PlaitDrawElement.isVectorLine(member)) {
                    lineGroupActions.set(member.id, action);
                } else {
                    applyAction(member, action);
                    if (PlaitDrawElement.isShapeElement(member)) {
                        elementActions.set(member.id, action);
                    }
                }
            }
        } else if (PlaitDrawElement.isShapeElement(element)) {
            const rect = board.getRectangle(element);
            if (rect) {
                const action = getPointAction(RectangleClient.getCenterPoint(rect));
                applyAction(element, action);
                elementActions.set(element.id, action);
            }
        }
    }

    // A fully selected group takes precedence over its center, even for bound lines filtered out by isMovable.
    movingElements?.forEach((element) => elementActions.set(element.id, 'move'));
    for (const line of lines) {
        const groupAction = line.groupId ? elementActions.get(line.groupId) ?? lineGroupActions.get(line.id) ?? 'keep' : undefined;
        let getLinePointAction = getPointAction;
        if (movingElements && !groupAction && line.angle) {
            // Use the rendered bounds, which can differ from the stored points for curves.
            const center = RectangleClient.getCenterPoint(board.getRectangle(line)!);
            getLinePointAction = (point) => getPointAction(rotatePoints(point, center, line.angle));
        }
        applyAction(line, getLineAction(line, groupAction, elementActions, getLinePointAction, !!movingElements));
    }

    return { moved, removed, groupById, membersByGroupId };
}

function getRegionBounds(bodies: { points: [Point, Point] }[]): HalfOpenBounds | undefined {
    if (!bodies.length) {
        return undefined;
    }
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const {
        points: [[x0, y0], [x1, y1]]
    } of bodies) {
        if (x0 < minX) minX = x0;
        if (y0 < minY) minY = y0;
        if (x1 > maxX) maxX = x1;
        if (y1 > maxY) maxY = y1;
    }
    return { minX, minY, maxX, maxY };
}

function isPointInBounds([x, y]: Point, bounds: HalfOpenBounds | undefined) {
    return !!bounds && bounds.minX <= x && x < bounds.maxX && bounds.minY <= y && y < bounds.maxY;
}

function collectGroupDescendants(group: PlaitGroup, membersByGroupId: ReadonlyMap<string, PlaitElement[]>) {
    const all: PlaitElement[] = [];
    const leaves: PlaitElement[] = [];
    const visit = (current: PlaitGroup) => {
        const children = membersByGroupId.get(current.id);
        if (!children) {
            return;
        }
        for (const child of children) {
            all.push(child);
            if (PlaitGroupElement.isGroup(child)) {
                visit(child);
            } else {
                leaves.push(child);
            }
        }
    };
    visit(group);
    return { all, leaves };
}

function pruneIncompleteGroups(
    groupById: ReadonlyMap<string, PlaitGroup>,
    membersByGroupId: ReadonlyMap<string, PlaitElement[]>,
    removed: Set<PlaitElement>,
    moved: Set<PlaitElement>
) {
    const affectedGroups = new Set<PlaitGroup>();
    for (const element of removed) {
        let parentId = element.groupId;
        while (parentId) {
            const parent = groupById.get(parentId);
            if (!parent || removed.has(parent) || affectedGroups.has(parent)) {
                break;
            }
            affectedGroups.add(parent);
            parentId = parent.groupId;
        }
    }

    const updates: { element: PlaitElement; groupId: string | undefined }[] = [];
    const resolveGroup = (group: PlaitGroup): PlaitElement | undefined => {
        const survivors: PlaitElement[] = [];
        for (const child of membersByGroupId.get(group.id) ?? []) {
            if (removed.has(child)) {
                continue;
            }
            if (PlaitGroupElement.isGroup(child) && affectedGroups.has(child)) {
                const survivor = resolveGroup(child);
                if (survivor) {
                    survivors.push(survivor);
                }
            } else {
                survivors.push(child);
            }
        }
        if (survivors.length <= 1) {
            removed.add(group);
            moved.delete(group);
            return survivors[0];
        }
        for (const survivor of survivors) {
            if (survivor.groupId !== group.id) {
                updates.push({ element: survivor, groupId: group.id });
            }
        }
        return group;
    };

    for (const group of affectedGroups) {
        const parent = group.groupId ? groupById.get(group.groupId) : undefined;
        if (!parent || !affectedGroups.has(parent)) {
            const survivor = resolveGroup(group);
            if (survivor && survivor !== group) {
                updates.push({ element: survivor, groupId: parent && !removed.has(parent) ? parent.id : undefined });
            }
        }
    }

    return updates;
}
