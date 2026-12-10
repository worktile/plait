import { PlaitBoard, isHandMode } from '@plait/core';
import { ForceAtlasElement, ForceAtlasNodeElement } from '../../interfaces';
import { NODE_CLASS_NAME, NODE_ICON_CLASS_NAME } from '../constants';
import { isForceAtlasNodeDragging } from '../with-force-atlas-moving';

export interface ForceAtlasNodeHoverEvent {
    node: ForceAtlasNodeElement;
    anchor: Element;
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
