import { PlaitBoard, Point, isHandMode, isMainPointer, toHostPoint, toViewBoxPoint } from '@plait/core';
import { ForceAtlasElement, ForceAtlasNodeElement } from '../../interfaces';
import { NODE_CLASS_NAME, NODE_ICON_CLASS_NAME } from '../constants';
import { isForceAtlasNodeDragging } from '../with-force-atlas-moving';
import { getHitForceAtlasNode } from './node';
import { onForceAtlasViewportZoomChange } from './viewport';

const DEFAULT_DOUBLE_CLICK_INTERVAL = 350;
const DOUBLE_CLICK_SAME_SPOT_TOLERANCE = 10;

export interface ForceAtlasNodeHoverEvent {
    node: ForceAtlasNodeElement;
    anchor: Element;
}

export interface ForceAtlasNodeInteractionHandlers {
    onNodeClick?: (node: ForceAtlasNodeElement, event: PointerEvent) => void;
    onNodeDoubleClick?: (node: ForceAtlasNodeElement, event: PointerEvent) => void;
    onNodeHover?: (event: ForceAtlasNodeHoverEvent | null) => void;
    doubleClickInterval?: number;
}

function findForceAtlasNodeById(board: PlaitBoard, nodeId: string): ForceAtlasNodeElement | null {
    for (const item of board.children) {
        if (!ForceAtlasElement.isForceAtlas(item) || !item.children) {
            continue;
        }
        for (const child of item.children) {
            if (ForceAtlasElement.isForceAtlasNodeElement(child) && child.id === nodeId) {
                return child;
            }
        }
    }
    return null;
}

function resolveHoveredNode(board: PlaitBoard, target: EventTarget | null): ForceAtlasNodeHoverEvent | null {
    if (!(target instanceof Element)) {
        return null;
    }
    const nodeG = target.closest(`.${NODE_CLASS_NAME}`);
    if (!nodeG) {
        return null;
    }
    const nodeId = nodeG.closest('g[plait-data-id]')?.getAttribute('plait-data-id');
    if (!nodeId) {
        return null;
    }
    const node = findForceAtlasNodeById(board, nodeId);
    if (!node) {
        return null;
    }
    const anchor = nodeG.querySelector(`.${NODE_ICON_CLASS_NAME}`) || nodeG;
    return { node, anchor };
}

export function onForceAtlasNodeHover(board: PlaitBoard, listener: (event: ForceAtlasNodeHoverEvent | null) => void): () => void {
    const boardContainer = PlaitBoard.getBoardContainer(board);
    let hoveredNodeId: string | null = null;

    const emitLeave = () => {
        if (hoveredNodeId !== null) {
            hoveredNodeId = null;
            listener(null);
        }
    };

    const handlePointerOver = (event: PointerEvent) => {
        if (isForceAtlasNodeDragging(board) || isHandMode(board) || boardContainer.classList.contains('viewport-moving')) {
            emitLeave();
            return;
        }
        const hovered = resolveHoveredNode(board, event.target);
        if (!hovered) {
            return;
        }
        if (hoveredNodeId === hovered.node.id) {
            return;
        }
        hoveredNodeId = hovered.node.id;
        listener(hovered);
    };

    const handlePointerOut = (event: PointerEvent) => {
        if (hoveredNodeId === null) {
            return;
        }
        const nextHovered = resolveHoveredNode(board, event.relatedTarget);
        if (nextHovered?.node.id !== hoveredNodeId) {
            emitLeave();
        }
    };

    const handleInterrupt = () => {
        emitLeave();
    };

    boardContainer.addEventListener('pointerover', handlePointerOver);
    boardContainer.addEventListener('pointerout', handlePointerOut);
    boardContainer.addEventListener('pointerdown', handleInterrupt);
    boardContainer.addEventListener('wheel', handleInterrupt, { passive: true });

    return () => {
        emitLeave();
        boardContainer.removeEventListener('pointerover', handlePointerOver);
        boardContainer.removeEventListener('pointerout', handlePointerOut);
        boardContainer.removeEventListener('pointerdown', handleInterrupt);
        boardContainer.removeEventListener('wheel', handleInterrupt);
    };
}

export function onForceAtlasNodeInteraction(board: PlaitBoard, handlers: ForceAtlasNodeInteractionHandlers): () => void {
    const cleanups: Array<() => void> = [];

    if (handlers.onNodeHover) {
        cleanups.push(onForceAtlasNodeHover(board, handlers.onNodeHover));
    }

    if (handlers.onNodeClick || handlers.onNodeDoubleClick) {
        const doubleClickInterval = handlers.doubleClickInterval ?? DEFAULT_DOUBLE_CLICK_INTERVAL;
        const boardContainer = PlaitBoard.getBoardContainer(board);
        const prevPointerMove = board.pointerMove;
        const prevPointerUp = board.pointerUp;

        let disposed = false;
        let lastClickNode: ForceAtlasNodeElement | null = null;
        let lastClickTime = 0;
        let lastClickScreenPoint: Point | null = null;

        const clearCandidate = () => {
            lastClickNode = null;
            lastClickTime = 0;
            lastClickScreenPoint = null;
        };

        boardContainer.addEventListener('wheel', clearCandidate, { passive: true });
        boardContainer.addEventListener('pointercancel', clearCandidate);
        const unsubscribeZoom = onForceAtlasViewportZoomChange(board, clearCandidate);

        const wrappedPointerMove = (event: PointerEvent) => {
            prevPointerMove(event);
            if (!disposed && (isForceAtlasNodeDragging(board) || isHandMode(board))) {
                clearCandidate();
            }
        };

        const wrappedPointerUp = (event: PointerEvent) => {
            if (disposed) {
                prevPointerUp(event);
                return;
            }
            if (!isMainPointer(event) || isForceAtlasNodeDragging(board) || isHandMode(board)) {
                clearCandidate();
                prevPointerUp(event);
                return;
            }
            const point = toViewBoxPoint(board, toHostPoint(board, event.x, event.y));
            const hitNode = getHitForceAtlasNode(board, point);
            const existingCandidate = lastClickNode ? findForceAtlasNodeById(board, lastClickNode.id) : null;
            if (lastClickNode && !existingCandidate) {
                clearCandidate();
            }
            const now = Date.now();
            const withinInterval = now - lastClickTime < doubleClickInterval;
            const isSameNodeDoubleClick = !!hitNode && !!lastClickNode && lastClickNode.id === hitNode.id && withinInterval;
            // Support rapid in-place double-click even while a centering animation is panning the first node away.
            const isSameSpotDoubleClick =
                !!lastClickNode &&
                !!lastClickScreenPoint &&
                withinInterval &&
                Math.hypot(event.x - lastClickScreenPoint[0], event.y - lastClickScreenPoint[1]) < DOUBLE_CLICK_SAME_SPOT_TOLERANCE;

            if (handlers.onNodeDoubleClick && existingCandidate && (isSameNodeDoubleClick || isSameSpotDoubleClick)) {
                clearCandidate();
                handlers.onNodeDoubleClick(existingCandidate, event);
                return;
            }

            if (!hitNode) {
                clearCandidate();
                prevPointerUp(event);
                return;
            }

            lastClickNode = hitNode;
            lastClickTime = now;
            lastClickScreenPoint = [event.x, event.y];
            prevPointerUp(event);
            handlers.onNodeClick?.(hitNode, event);
        };

        board.pointerMove = wrappedPointerMove;
        board.pointerUp = wrappedPointerUp;

        cleanups.push(() => {
            disposed = true;
            clearCandidate();
            unsubscribeZoom();
            boardContainer.removeEventListener('wheel', clearCandidate);
            boardContainer.removeEventListener('pointercancel', clearCandidate);
            if (board.pointerMove === wrappedPointerMove) {
                board.pointerMove = prevPointerMove;
            }
            if (board.pointerUp === wrappedPointerUp) {
                board.pointerUp = prevPointerUp;
            }
        });
    }

    return () => {
        cleanups.forEach((cleanup) => cleanup());
    };
}
