import { animate, easeOutCubic } from '@plait/common';
import {
    BoardTransforms,
    PlaitBoard,
    PlaitElement,
    Point,
    clampZoomLevel,
    getRealScrollBarWidth,
    getRectangleByElements,
    getViewportOrigination,
    toHostPointFromViewBoxPoint,
    toViewBoxPoint,
    updateViewBox,
    updateViewportByScrolling,
    updateViewportContainerScroll,
    updateViewportOffset,
    updateViewportOrigination
} from '@plait/core';
import { DEFAULT_MOVE_TO_CENTER_DURATION, DEFAULT_VIEWPORT_ZOOM_DURATION } from '../constants';

const BOARD_TO_VIEWPORT_ANIMATION_CANCEL = new WeakMap<PlaitBoard, () => void>();
const BOARD_TO_TARGET_ZOOM = new WeakMap<PlaitBoard, number>();

export interface ViewportAnimationOptions {
    animate?: boolean;
    duration?: number;
}

export interface FitForceAtlasViewportOptions extends ViewportAnimationOptions {
    padding?: number;
    elements?: PlaitElement[];
}

export function getForceAtlasTargetZoom(board: PlaitBoard): number {
    return BOARD_TO_TARGET_ZOOM.get(board) ?? board.viewport.zoom;
}

export function stopForceAtlasViewportAnimate(board: PlaitBoard) {
    BOARD_TO_TARGET_ZOOM.delete(board);
    const cancel = BOARD_TO_VIEWPORT_ANIMATION_CANCEL.get(board);
    if (cancel) {
        BOARD_TO_VIEWPORT_ANIMATION_CANCEL.delete(board);
        cancel();
    }
}

function animateViewportTransform(
    board: PlaitBoard,
    startCenter: Point,
    targetCenter: Point,
    startZoom: number,
    targetZoom: number,
    duration: number
) {
    const boardContainerRect = PlaitBoard.getBoardContainer(board).getBoundingClientRect();
    const targetOrigination: Point = [
        targetCenter[0] - boardContainerRect.width / 2 / targetZoom,
        targetCenter[1] - boardContainerRect.height / 2 / targetZoom
    ];

    if (
        duration <= 0 ||
        (Math.abs(targetZoom - startZoom) < 1e-4 && Math.hypot(targetCenter[0] - startCenter[0], targetCenter[1] - startCenter[1]) < 1)
    ) {
        BoardTransforms.updateViewport(board, targetOrigination, targetZoom);
        return;
    }

    const viewportContainer = PlaitBoard.getViewportContainer(board);
    let cleaned = false;
    let animation: { stop: () => void } | null = null;

    const cleanupListeners = () => {
        if (cleaned) {
            return;
        }
        cleaned = true;
        viewportContainer.removeEventListener('pointerdown', handleUserInterrupt);
        viewportContainer.removeEventListener('wheel', handleUserInterrupt);
    };

    const handleUserInterrupt = () => {
        stopForceAtlasViewportAnimate(board);
    };

    const cancel = () => {
        animation?.stop();
        cleanupListeners();
    };

    viewportContainer.addEventListener('pointerdown', handleUserInterrupt, { passive: true });
    viewportContainer.addEventListener('wheel', handleUserInterrupt, { passive: true });
    BOARD_TO_VIEWPORT_ANIMATION_CANCEL.set(board, cancel);
    BOARD_TO_TARGET_ZOOM.set(board, targetZoom);

    animation = animate(
        (progress: number) => {
            if (!PlaitBoard.isAlive(board)) {
                stopForceAtlasViewportAnimate(board);
                return;
            }
            const nextZoom = startZoom + (targetZoom - startZoom) * progress;
            const nextCenterX = startCenter[0] + (targetCenter[0] - startCenter[0]) * progress;
            const nextCenterY = startCenter[1] + (targetCenter[1] - startCenter[1]) * progress;
            const nextOrigination: Point = [
                nextCenterX - boardContainerRect.width / 2 / nextZoom,
                nextCenterY - boardContainerRect.height / 2 / nextZoom
            ];
            BoardTransforms.updateViewport(board, nextOrigination, nextZoom);
        },
        duration,
        easeOutCubic,
        () => {
            if (BOARD_TO_VIEWPORT_ANIMATION_CANCEL.get(board) === cancel) {
                BOARD_TO_VIEWPORT_ANIMATION_CANCEL.delete(board);
            }
            BOARD_TO_TARGET_ZOOM.delete(board);
            cleanupListeners();
            if (PlaitBoard.isAlive(board)) {
                BoardTransforms.updateViewport(board, targetOrigination, targetZoom);
            }
        }
    );
}

export function zoomForceAtlas(board: PlaitBoard, targetZoom: number, options: ViewportAnimationOptions = {}) {
    const clampedZoom = clampZoomLevel(targetZoom);
    stopForceAtlasViewportAnimate(board);

    const { animate: shouldAnimate = true, duration = DEFAULT_VIEWPORT_ZOOM_DURATION } = options;
    const boardContainerRect = PlaitBoard.getBoardContainer(board).getBoundingClientRect();
    const startOrigination = getViewportOrigination(board);
    if (!startOrigination) {
        BoardTransforms.updateViewport(board, [0, 0], clampedZoom);
        return;
    }
    if (!shouldAnimate || duration <= 0 || boardContainerRect.width === 0 || boardContainerRect.height === 0) {
        BoardTransforms.updateZoom(board, clampedZoom);
        return;
    }

    const startZoom = board.viewport.zoom;
    const centerPoint: Point = [
        startOrigination[0] + boardContainerRect.width / 2 / startZoom,
        startOrigination[1] + boardContainerRect.height / 2 / startZoom
    ];
    animateViewportTransform(board, centerPoint, centerPoint, startZoom, clampedZoom, duration);
}

export function fitForceAtlasViewport(board: PlaitBoard, options: FitForceAtlasViewportOptions = {}) {
    stopForceAtlasViewportAnimate(board);

    const { animate: shouldAnimate = true, duration = DEFAULT_MOVE_TO_CENTER_DURATION, padding = 48 } = options;
    const boardContainerRect = PlaitBoard.getBoardContainer(board).getBoundingClientRect();
    if (boardContainerRect.width === 0 || boardContainerRect.height === 0) {
        return;
    }

    const targetElements = options.elements?.length ? options.elements : board.children;
    const elementHostBox = getRectangleByElements(board, targetElements, true);
    const viewportWidth = Math.max(1, boardContainerRect.width - 2 * padding);
    const viewportHeight = Math.max(1, boardContainerRect.height - 2 * padding);
    let targetZoom = 1;
    if (
        elementHostBox.width > 0 &&
        elementHostBox.height > 0 &&
        (viewportWidth < elementHostBox.width || viewportHeight < elementHostBox.height)
    ) {
        targetZoom = clampZoomLevel(Math.min(viewportWidth / elementHostBox.width, viewportHeight / elementHostBox.height));
    }

    const scrollBarWidth = getRealScrollBarWidth(board);
    const targetCenter: Point = [
        elementHostBox.x + elementHostBox.width / 2 + scrollBarWidth / 2 / targetZoom,
        elementHostBox.y + elementHostBox.height / 2 + scrollBarWidth / 2 / targetZoom
    ];
    const targetOrigination: Point = [
        targetCenter[0] - boardContainerRect.width / 2 / targetZoom,
        targetCenter[1] - boardContainerRect.height / 2 / targetZoom
    ];

    const startOrigination = getViewportOrigination(board);
    if (!shouldAnimate || duration <= 0 || !startOrigination) {
        BoardTransforms.updateViewport(board, targetOrigination, targetZoom);
        return;
    }

    const startZoom = board.viewport.zoom;
    const startCenter: Point = [
        startOrigination[0] + boardContainerRect.width / 2 / startZoom,
        startOrigination[1] + boardContainerRect.height / 2 / startZoom
    ];
    animateViewportTransform(board, startCenter, targetCenter, startZoom, targetZoom, duration);
}

export function moveForceAtlasNodeToCenter(board: PlaitBoard, centerPoint: Point, options: ViewportAnimationOptions = {}) {
    stopForceAtlasViewportAnimate(board);

    const { animate: shouldAnimate = true, duration = DEFAULT_MOVE_TO_CENTER_DURATION } = options;
    if (!shouldAnimate || duration <= 0) {
        BoardTransforms.moveToCenter(board, centerPoint);
        return;
    }

    const boardContainerRect = PlaitBoard.getBoardContainer(board).getBoundingClientRect();
    if (boardContainerRect.width === 0 || boardContainerRect.height === 0) {
        BoardTransforms.moveToCenter(board, centerPoint);
        return;
    }

    updateViewBox(board);
    updateViewportOffset(board);

    const scrollBarWidth = getRealScrollBarWidth(board);
    const zoom = board.viewport.zoom;
    const targetOrigination: Point = [
        centerPoint[0] - boardContainerRect.width / 2 / zoom + scrollBarWidth / 2 / zoom,
        centerPoint[1] - boardContainerRect.height / 2 / zoom + scrollBarWidth / 2 / zoom
    ];

    const viewportContainer = PlaitBoard.getViewportContainer(board);
    const startOrigination = toViewBoxPoint(board, [viewportContainer.scrollLeft, viewportContainer.scrollTop]);

    if (Math.hypot((targetOrigination[0] - startOrigination[0]) * zoom, (targetOrigination[1] - startOrigination[1]) * zoom) < 1) {
        BoardTransforms.updateViewport(board, targetOrigination);
        return;
    }

    let cleaned = false;
    let animation: { stop: () => void } | null = null;

    const cleanupListeners = () => {
        if (cleaned) {
            return;
        }
        cleaned = true;
        viewportContainer.removeEventListener('pointerdown', handleUserInterrupt);
        viewportContainer.removeEventListener('wheel', handleUserInterrupt);
    };

    const handleUserInterrupt = () => {
        stopForceAtlasViewportAnimate(board);
        if (PlaitBoard.isAlive(board)) {
            updateViewportByScrolling(board, viewportContainer.scrollLeft, viewportContainer.scrollTop);
        }
    };

    const cancel = () => {
        animation?.stop();
        cleanupListeners();
    };

    viewportContainer.addEventListener('pointerdown', handleUserInterrupt, { passive: true });
    viewportContainer.addEventListener('wheel', handleUserInterrupt, { passive: true });
    BOARD_TO_VIEWPORT_ANIMATION_CANCEL.set(board, cancel);

    animation = animate(
        (progress: number) => {
            if (!PlaitBoard.isAlive(board)) {
                stopForceAtlasViewportAnimate(board);
                return;
            }
            const nextOrigination: Point = [
                startOrigination[0] + (targetOrigination[0] - startOrigination[0]) * progress,
                startOrigination[1] + (targetOrigination[1] - startOrigination[1]) * progress
            ];
            const [nextLeft, nextTop] = toHostPointFromViewBoxPoint(board, nextOrigination);
            updateViewportContainerScroll(board, nextLeft, nextTop, true);
            updateViewportOrigination(board, nextOrigination);
        },
        duration,
        easeOutCubic,
        () => {
            if (BOARD_TO_VIEWPORT_ANIMATION_CANCEL.get(board) === cancel) {
                BOARD_TO_VIEWPORT_ANIMATION_CANCEL.delete(board);
            }
            cleanupListeners();
            if (PlaitBoard.isAlive(board)) {
                BoardTransforms.updateViewport(board, targetOrigination);
            }
        }
    );
}
