import {
    BoardTransforms,
    PlaitBoard,
    PlaitElement,
    PlaitNode,
    PlaitPointerType,
    Point,
    Transforms,
    isHandMode,
    isHitElement,
    isMainPointer,
    setDragging,
    toHostPoint,
    toViewBoxPoint,
    updateViewportContainerScroll,
    updateViewportOrigination
} from '@plait/core';
import { ForceAtlasEdgeElement, ForceAtlasElement, ForceAtlasNodeElement } from '../interfaces';
import { previewNodeMove } from './viewport-render';
import { NODE_DRAG_THRESHOLD } from './constants';
import { getEdgeGenerator, getEdgesInSourceOrTarget } from './utils/edge';
import { getHitForceAtlasNode, getNodeById } from './utils/node';
import { stopForceAtlasViewportAnimate } from './utils/viewport';

const BOARD_TO_DRAGGING_NODE = new WeakMap<PlaitBoard, boolean>();
const EDGE_PAN_MARGIN = 48;
const EDGE_PAN_MAX_SPEED = 14;

export function isForceAtlasNodeDragging(board: PlaitBoard): boolean {
    return !!BOARD_TO_DRAGGING_NODE.get(board);
}

export const withForceAtlasMoving = (board: PlaitBoard) => {
    const { pointerDown, pointerMove, globalPointerMove, pointerUp, globalPointerUp, pointerCancel } = board;

    let draggingNode: ForceAtlasNodeElement | null = null;
    let parentElement: ForceAtlasElement | null = null;
    let draggingGraphId: string | null = null;
    let draggingNodeId: string | null = null;
    let relatedEdges: ForceAtlasEdgeElement[] = [];
    let pointerId: number | null = null;
    let startScreenPoint: Point | null = null;
    let lastClientPoint: Point | null = null;
    let startPoint: Point | null = null;
    let originPoint: Point | null = null;
    let currentOffset: Point = [0, 0];
    let isDraggingNode = false;
    let dragRafId: number | null = null;
    let autoPanRafId: number | null = null;
    let hasAutoPanned = false;

    const resolveCurrentDraggingTarget = (): {
        graph: ForceAtlasElement;
        node: ForceAtlasNodeElement;
        path: [number, number];
    } | null => {
        if (!draggingGraphId || !draggingNodeId) {
            return null;
        }
        const graphIndex = board.children.findIndex((item) => ForceAtlasElement.isForceAtlas(item) && item.id === draggingGraphId);
        if (graphIndex < 0) {
            return null;
        }
        const graph = board.children[graphIndex] as ForceAtlasElement;
        const childIndex = (graph.children || []).findIndex(
            (child) => ForceAtlasElement.isForceAtlasNodeElement(child) && child.id === draggingNodeId
        );
        if (childIndex < 0) {
            return null;
        }
        return { graph, node: graph.children[childIndex] as ForceAtlasNodeElement, path: [graphIndex, childIndex] };
    };

    const cancelPendingDragFrame = () => {
        if (dragRafId !== null) {
            cancelAnimationFrame(dragRafId);
            dragRafId = null;
        }
    };

    const stopAutoPan = () => {
        if (autoPanRafId !== null) {
            cancelAnimationFrame(autoPanRafId);
            autoPanRafId = null;
        }
    };

    const getEdgePanVelocity = (clientPoint: Point): Point => {
        const rect = PlaitBoard.getBoardContainer(board).getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
            return [0, 0];
        }
        let vx = 0;
        let vy = 0;
        if (clientPoint[0] < rect.left + EDGE_PAN_MARGIN) {
            const ratio = Math.min(1, (rect.left + EDGE_PAN_MARGIN - clientPoint[0]) / EDGE_PAN_MARGIN);
            vx = -ratio * EDGE_PAN_MAX_SPEED;
        } else if (clientPoint[0] > rect.right - EDGE_PAN_MARGIN) {
            const ratio = Math.min(1, (clientPoint[0] - (rect.right - EDGE_PAN_MARGIN)) / EDGE_PAN_MARGIN);
            vx = ratio * EDGE_PAN_MAX_SPEED;
        }
        if (clientPoint[1] < rect.top + EDGE_PAN_MARGIN) {
            const ratio = Math.min(1, (rect.top + EDGE_PAN_MARGIN - clientPoint[1]) / EDGE_PAN_MARGIN);
            vy = -ratio * EDGE_PAN_MAX_SPEED;
        } else if (clientPoint[1] > rect.bottom - EDGE_PAN_MARGIN) {
            const ratio = Math.min(1, (clientPoint[1] - (rect.bottom - EDGE_PAN_MARGIN)) / EDGE_PAN_MARGIN);
            vy = ratio * EDGE_PAN_MAX_SPEED;
        }
        return [vx, vy];
    };

    const stepAutoPan = () => {
        autoPanRafId = null;
        if (!isDraggingNode || !draggingNode || !startPoint || !lastClientPoint || !PlaitBoard.isAlive(board)) {
            return;
        }
        const [vx, vy] = getEdgePanVelocity(lastClientPoint);
        if (vx === 0 && vy === 0) {
            return;
        }
        const viewportContainer = PlaitBoard.getViewportContainer(board);
        const maxScrollLeft = Math.max(0, viewportContainer.scrollWidth - viewportContainer.clientWidth);
        const maxScrollTop = Math.max(0, viewportContainer.scrollHeight - viewportContainer.clientHeight);
        const nextLeft = Math.min(maxScrollLeft, Math.max(0, viewportContainer.scrollLeft + vx));
        const nextTop = Math.min(maxScrollTop, Math.max(0, viewportContainer.scrollTop + vy));
        if (Math.abs(nextLeft - viewportContainer.scrollLeft) > 0.1 || Math.abs(nextTop - viewportContainer.scrollTop) > 0.1) {
            hasAutoPanned = true;
            updateViewportContainerScroll(board, nextLeft, nextTop, true);
            updateViewportOrigination(board, toViewBoxPoint(board, [nextLeft, nextTop]));
            const currentPoint = toViewBoxPoint(board, toHostPoint(board, lastClientPoint[0], lastClientPoint[1]));
            currentOffset = [currentPoint[0] - startPoint[0], currentPoint[1] - startPoint[1]];
            updateDragPreview(currentOffset);
        }
        autoPanRafId = requestAnimationFrame(stepAutoPan);
    };

    const ensureAutoPan = () => {
        if (!isDraggingNode || !lastClientPoint || autoPanRafId !== null) {
            return;
        }
        const [vx, vy] = getEdgePanVelocity(lastClientPoint);
        if (vx !== 0 || vy !== 0) {
            autoPanRafId = requestAnimationFrame(stepAutoPan);
        }
    };

    const scheduleDragPreview = () => {
        if (dragRafId !== null) {
            return;
        }
        dragRafId = requestAnimationFrame(() => {
            dragRafId = null;
            if (isDraggingNode && draggingNode && PlaitBoard.isAlive(board)) {
                updateDragPreview(currentOffset);
            }
        });
    };

    const getEdgePreviewPoints = (edge: ForceAtlasEdgeElement, overridePoint: Point): [Point, Point] | null => {
        if (!parentElement || !draggingNode) {
            return null;
        }
        const sourceNode = getNodeById(edge.source, parentElement);
        const targetNode = getNodeById(edge.target, parentElement);
        if (!sourceNode.points?.length || !targetNode.points?.length) {
            return null;
        }
        const startPt = edge.source === draggingNode.id ? overridePoint : sourceNode.points[0];
        const endPt = edge.target === draggingNode.id ? overridePoint : targetNode.points[0];
        return [startPt, endPt];
    };

    const updateDragPreview = (offset: Point) => {
        if (!draggingNode || !originPoint) {
            return;
        }
        const resolved = resolveCurrentDraggingTarget();
        if (!resolved) {
            const staleG = PlaitElement.hasMounted(draggingNode) ? PlaitElement.getElementG(draggingNode) : null;
            staleG?.removeAttribute('transform');
            resetDragState();
            return;
        }
        if (resolved.node !== draggingNode) {
            const staleG = PlaitElement.hasMounted(draggingNode) ? PlaitElement.getElementG(draggingNode) : null;
            staleG?.removeAttribute('transform');
            parentElement = resolved.graph;
            draggingNode = resolved.node;
            relatedEdges = getEdgesInSourceOrTarget(resolved.node.id, resolved.graph);
        }
        const nodeG = PlaitElement.hasMounted(draggingNode) ? PlaitElement.getElementG(draggingNode) : null;
        const atOrigin = offset[0] === 0 && offset[1] === 0;
        if (atOrigin) {
            nodeG?.removeAttribute('transform');
        } else {
            nodeG?.setAttribute('transform', `translate(${offset[0]}, ${offset[1]})`);
        }

        const previewPoint: Point = [originPoint[0] + offset[0], originPoint[1] + offset[1]];
        if (previewNodeMove(resolved.graph, resolved.node.id, atOrigin ? undefined : previewPoint)) {
            return;
        }
        relatedEdges.forEach((edge) => {
            if (!PlaitElement.hasMounted(edge)) {
                return;
            }
            const points = getEdgePreviewPoints(edge, previewPoint);
            if (points) {
                getEdgeGenerator(edge)?.updatePoints(points[0], points[1]);
            }
        });
    };

    const resetDragState = () => {
        cancelPendingDragFrame();
        stopAutoPan();
        draggingNode = null;
        parentElement = null;
        draggingGraphId = null;
        draggingNodeId = null;
        relatedEdges = [];
        pointerId = null;
        startScreenPoint = null;
        lastClientPoint = null;
        startPoint = null;
        originPoint = null;
        currentOffset = [0, 0];
        hasAutoPanned = false;
        if (isDraggingNode) {
            isDraggingNode = false;
            BOARD_TO_DRAGGING_NODE.set(board, false);
            setDragging(board, false);
            PlaitBoard.getBoardContainer(board).classList.remove('element-moving');
        }
    };

    const commitDrag = () => {
        if (!draggingNode || !originPoint) {
            resetDragState();
            return;
        }
        const staleNode = draggingNode;
        const resolved = resolveCurrentDraggingTarget();
        const finalPoint: Point = [originPoint[0] + currentOffset[0], originPoint[1] + currentOffset[1]];
        const shouldSyncViewport = hasAutoPanned;
        const viewportContainer = PlaitBoard.getViewportContainer(board);
        const syncedOrigination = shouldSyncViewport
            ? toViewBoxPoint(board, [viewportContainer.scrollLeft, viewportContainer.scrollTop])
            : null;
        const staleNodeG = PlaitElement.hasMounted(staleNode) ? PlaitElement.getElementG(staleNode) : null;
        staleNodeG?.removeAttribute('transform');

        if (!resolved) {
            resetDragState();
            return;
        }
        if (resolved.node !== staleNode) {
            const currentNodeG = PlaitElement.hasMounted(resolved.node) ? PlaitElement.getElementG(resolved.node) : null;
            currentNodeG?.removeAttribute('transform');
        }
        if (Point.isEquals(finalPoint, originPoint)) {
            updateDragPreview([0, 0]);
            resetDragState();
            return;
        }

        resetDragState();

        if (syncedOrigination) {
            BoardTransforms.updateViewport(board, syncedOrigination);
        }
        Transforms.setNode(board, { points: [finalPoint] }, resolved.path);
    };

    const cancelDrag = () => {
        if (draggingNode && originPoint && isDraggingNode) {
            if (resolveCurrentDraggingTarget()) {
                updateDragPreview([0, 0]);
            } else {
                const staleG = PlaitElement.hasMounted(draggingNode) ? PlaitElement.getElementG(draggingNode) : null;
                staleG?.removeAttribute('transform');
            }
        }
        resetDragState();
    };

    board.pointerDown = (event: PointerEvent) => {
        if (!PlaitBoard.isReadonly(board) && PlaitBoard.isPointer(board, PlaitPointerType.selection) && isMainPointer(event)) {
            const point = toViewBoxPoint(board, toHostPoint(board, event.x, event.y));
            const hitNode = getHitForceAtlasNode(board, point);
            if (hitNode && hitNode.points?.length) {
                try {
                    const path = PlaitBoard.findPath(board, hitNode);
                    parentElement = PlaitNode.parent(board, path) as ForceAtlasElement;
                    draggingNode = hitNode;
                    draggingGraphId = parentElement.id;
                    draggingNodeId = hitNode.id;
                    relatedEdges = getEdgesInSourceOrTarget(hitNode.id, parentElement);
                    pointerId = event.pointerId;
                    startScreenPoint = [event.x, event.y];
                    lastClientPoint = [event.x, event.y];
                    startPoint = point;
                    originPoint = [hitNode.points[0][0], hitNode.points[0][1]];
                    currentOffset = [0, 0];
                    isDraggingNode = false;
                    hasAutoPanned = false;
                } catch {
                    resetDragState();
                }
            }
        }
        pointerDown(event);
    };

    const handleDragMove = (event: PointerEvent): boolean => {
        if (draggingNode && startPoint && startScreenPoint && originPoint && event.pointerId === pointerId) {
            lastClientPoint = [event.x, event.y];
            const screenDist = Math.hypot(event.x - startScreenPoint[0], event.y - startScreenPoint[1]);
            if (!isDraggingNode && screenDist > NODE_DRAG_THRESHOLD) {
                isDraggingNode = true;
                BOARD_TO_DRAGGING_NODE.set(board, true);
                setDragging(board, true);
                stopForceAtlasViewportAnimate(board);
                startPoint = toViewBoxPoint(board, toHostPoint(board, startScreenPoint[0], startScreenPoint[1]));
                PlaitBoard.getBoardContainer(board).classList.add('element-moving');
            }
            if (isDraggingNode) {
                event.preventDefault();
                const currentPoint = toViewBoxPoint(board, toHostPoint(board, event.x, event.y));
                currentOffset = [currentPoint[0] - startPoint[0], currentPoint[1] - startPoint[1]];
                scheduleDragPreview();
                ensureAutoPan();
                return true;
            }
        }
        return false;
    };

    board.pointerMove = (event: PointerEvent) => {
        if (handleDragMove(event)) {
            return;
        }
        pointerMove(event);
    };

    board.globalPointerMove = (event: PointerEvent) => {
        if (draggingNode && handleDragMove(event)) {
            return;
        }
        globalPointerMove(event);
    };

    board.pointerUp = (event: PointerEvent) => {
        if (isDraggingNode && event.pointerId === pointerId) {
            commitDrag();
            return;
        }
        resetDragState();

        if (!isHandMode(board) && PlaitBoard.isPointer(board, PlaitPointerType.selection) && isMainPointer(event)) {
            const point = toViewBoxPoint(board, toHostPoint(board, event.x, event.y));
            if (!isHitElement(board, point)) {
                return;
            }
        }
        pointerUp(event);
    };

    board.globalPointerUp = (event: PointerEvent) => {
        if (event.pointerId === pointerId) {
            if (isDraggingNode) {
                commitDrag();
            } else if (draggingNode) {
                resetDragState();
            }
        }
        globalPointerUp(event);
    };

    board.pointerCancel = (event: PointerEvent) => {
        cancelDrag();
        pointerCancel(event);
    };

    return board;
};
