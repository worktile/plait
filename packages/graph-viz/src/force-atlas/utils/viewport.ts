import { animate, easeOutCubic } from '@plait/common';
import {
    BoardTransforms,
    MIN_ZOOM,
    PlaitBoard,
    PlaitElement,
    Point,
    calcNewViewBox,
    clampZoomLevel,
    getRealScrollBarWidth,
    getBoundingRectangleByElements,
    getViewportOrigination,
    isHandMode,
    setIsFromViewportChange,
    setSVGViewBox,
    toHostPointFromViewBoxPoint,
    toViewBoxPoint,
    updateViewBox,
    updateViewportOffset,
    updateViewportOrigination
} from '@plait/core';
import { DEFAULT_MOVE_TO_CENTER_DURATION, DEFAULT_VIEWPORT_ZOOM_DURATION } from '../constants';

const BOARD_TO_VIEWPORT_ANIMATION_CANCEL = new WeakMap<PlaitBoard, () => void>();
const BOARD_TO_TARGET_ZOOM = new WeakMap<PlaitBoard, number>();
const BOARD_TO_TRANSIENT_ZOOM = new WeakMap<PlaitBoard, number>();
const BOARD_TO_COMMITTED_ZOOM = new WeakMap<PlaitBoard, number>();
const BOARD_TO_PENDING_PREVIEW = new WeakMap<PlaitBoard, { origination: Point; zoom: number }>();
const BOARD_TO_ZOOM_LISTENERS = new WeakMap<PlaitBoard, Set<(zoom: number) => void>>();

export interface ViewportAnimationOptions {
    animate?: boolean;
    duration?: number;
}

export interface FitForceAtlasViewportOptions extends ViewportAnimationOptions {
    padding?: number;
    elements?: PlaitElement[];
}

function notifyZoomListeners(board: PlaitBoard, zoom: number): void {
    const listeners = BOARD_TO_ZOOM_LISTENERS.get(board);
    if (!listeners?.size) {
        return;
    }
    listeners.forEach((listener) => listener(zoom));
}

export function onForceAtlasViewportZoomChange(board: PlaitBoard, listener: (zoom: number) => void): () => void {
    let listeners = BOARD_TO_ZOOM_LISTENERS.get(board);
    if (!listeners) {
        listeners = new Set();
        BOARD_TO_ZOOM_LISTENERS.set(board, listeners);
    }
    listeners.add(listener);
    return () => {
        listeners?.delete(listener);
        if (listeners && listeners.size === 0) {
            BOARD_TO_ZOOM_LISTENERS.delete(board);
        }
    };
}

export function getForceAtlasTargetZoom(board: PlaitBoard): number {
    return BOARD_TO_TARGET_ZOOM.get(board) ?? getForceAtlasTransientZoom(board);
}

export function getForceAtlasTransientZoom(board: PlaitBoard): number {
    return BOARD_TO_TRANSIENT_ZOOM.get(board) ?? board.viewport.zoom;
}

function cancelActiveViewportAnimation(board: PlaitBoard, preservePendingPreview: boolean): void {
    BOARD_TO_TARGET_ZOOM.delete(board);
    if (!preservePendingPreview) {
        BOARD_TO_TRANSIENT_ZOOM.delete(board);
        BOARD_TO_COMMITTED_ZOOM.delete(board);
        BOARD_TO_PENDING_PREVIEW.delete(board);
    }
    const cancel = BOARD_TO_VIEWPORT_ANIMATION_CANCEL.get(board);
    if (cancel) {
        BOARD_TO_VIEWPORT_ANIMATION_CANCEL.delete(board);
        cancel();
    }
}

export function stopForceAtlasViewportAnimate(board: PlaitBoard): void {
    const pendingPreview = BOARD_TO_PENDING_PREVIEW.get(board);
    cancelActiveViewportAnimation(board, !!pendingPreview);
    if (pendingPreview && PlaitBoard.isAlive(board)) {
        commitViewportTransform(board, pendingPreview.origination, pendingPreview.zoom);
    } else {
        cancelActiveViewportAnimation(board, false);
    }
}

function commitViewportTransform(board: PlaitBoard, origination: Point, zoom: number): void {
    if (!PlaitBoard.isAlive(board)) {
        return;
    }
    const prevZoom = getForceAtlasTransientZoom(board);
    const committedZoom = BOARD_TO_COMMITTED_ZOOM.get(board);
    BOARD_TO_PENDING_PREVIEW.delete(board);
    BOARD_TO_COMMITTED_ZOOM.delete(board);
    BOARD_TO_TRANSIENT_ZOOM.delete(board);
    BOARD_TO_TARGET_ZOOM.delete(board);
    if (typeof committedZoom === 'number') {
        board.viewport = { ...board.viewport, zoom: committedZoom };
    }
    BoardTransforms.updateViewport(board, origination, zoom);
    if (Math.abs(zoom - prevZoom) >= 1e-4) {
        notifyZoomListeners(board, zoom);
    }
}

function previewViewportTransform(board: PlaitBoard, origination: Point, zoom: number, isZooming: boolean): void {
    if (isZooming) {
        board.viewport = { ...board.viewport, zoom };
        setSVGViewBox(board, calcNewViewBox(board, zoom));
    }
    const [nextLeft, nextTop] = toHostPointFromViewBoxPoint(board, origination);
    const viewportContainer = PlaitBoard.getViewportContainer(board);
    const prevLeft = viewportContainer.scrollLeft;
    const prevTop = viewportContainer.scrollTop;
    if (Math.abs(prevLeft - nextLeft) >= 0.5 || Math.abs(prevTop - nextTop) >= 0.5) {
        viewportContainer.scrollLeft = nextLeft;
        viewportContainer.scrollTop = nextTop;
        if (viewportContainer.scrollLeft !== prevLeft || viewportContainer.scrollTop !== prevTop) {
            setIsFromViewportChange(board, true);
        }
    }
    updateViewportOrigination(board, origination);
    BOARD_TO_PENDING_PREVIEW.set(board, { origination, zoom });
    if (isZooming) {
        BOARD_TO_TRANSIENT_ZOOM.set(board, zoom);
        notifyZoomListeners(board, zoom);
    }
}

function animateViewportTransform(
    board: PlaitBoard,
    startCenter: Point,
    targetCenter: Point,
    startZoom: number,
    targetZoom: number,
    duration: number
): void {
    const boardContainerRect = PlaitBoard.getBoardContainer(board).getBoundingClientRect();
    const targetOrigination: Point = [
        targetCenter[0] - boardContainerRect.width / 2 / targetZoom,
        targetCenter[1] - boardContainerRect.height / 2 / targetZoom
    ];
    const isZooming = Math.abs(targetZoom - startZoom) >= 1e-4;
    const distancePx = Math.hypot((targetCenter[0] - startCenter[0]) * targetZoom, (targetCenter[1] - startCenter[1]) * targetZoom);

    if (duration <= 0 || (!isZooming && distancePx < 1)) {
        commitViewportTransform(board, targetOrigination, targetZoom);
        return;
    }

    if (!BOARD_TO_COMMITTED_ZOOM.has(board)) {
        BOARD_TO_COMMITTED_ZOOM.set(board, startZoom);
    }

    const viewportContainer = PlaitBoard.getViewportContainer(board);
    let cleaned = false;
    let animation: { stop: () => void } | null = null;

    const cleanupListeners = () => {
        if (cleaned) {
            return;
        }
        cleaned = true;
        if (isZooming) {
            viewportContainer.removeEventListener('pointerdown', handleUserInterrupt, { capture: true });
        }
        viewportContainer.removeEventListener('wheel', handleUserInterrupt, { capture: true });
    };

    const handleUserInterrupt = () => {
        stopForceAtlasViewportAnimate(board);
    };

    const cancel = () => {
        animation?.stop();
        cleanupListeners();
    };

    if (isZooming) {
        viewportContainer.addEventListener('pointerdown', handleUserInterrupt, { capture: true, passive: true });
    }
    viewportContainer.addEventListener('wheel', handleUserInterrupt, { capture: true, passive: true });
    BOARD_TO_VIEWPORT_ANIMATION_CANCEL.set(board, cancel);
    BOARD_TO_TARGET_ZOOM.set(board, targetZoom);

    animation = animate(
        (progress: number) => {
            if (!PlaitBoard.isAlive(board)) {
                stopForceAtlasViewportAnimate(board);
                return;
            }
            if (!isZooming && isHandMode(board)) {
                cancelActiveViewportAnimation(board, false);
                return;
            }
            const nextZoom = isZooming ? startZoom + (targetZoom - startZoom) * progress : targetZoom;
            const nextCenterX = startCenter[0] + (targetCenter[0] - startCenter[0]) * progress;
            const nextCenterY = startCenter[1] + (targetCenter[1] - startCenter[1]) * progress;
            const nextOrigination: Point = [
                nextCenterX - boardContainerRect.width / 2 / nextZoom,
                nextCenterY - boardContainerRect.height / 2 / nextZoom
            ];
            previewViewportTransform(board, nextOrigination, nextZoom, isZooming);
        },
        duration,
        easeOutCubic,
        () => {
            if (BOARD_TO_VIEWPORT_ANIMATION_CANCEL.get(board) !== cancel) {
                return;
            }
            BOARD_TO_VIEWPORT_ANIMATION_CANCEL.delete(board);
            cleanupListeners();
            commitViewportTransform(board, targetOrigination, targetZoom);
        }
    );
}

export function zoomForceAtlas(board: PlaitBoard, targetZoom: number, options: ViewportAnimationOptions = {}): void {
    const startZoom = getForceAtlasTransientZoom(board);
    const clampedZoom = clampZoomLevel(targetZoom, Math.min(startZoom, MIN_ZOOM));
    cancelActiveViewportAnimation(board, true);

    const { animate: shouldAnimate = true, duration = DEFAULT_VIEWPORT_ZOOM_DURATION } = options;
    const boardContainerRect = PlaitBoard.getBoardContainer(board).getBoundingClientRect();
    const startOrigination = getViewportOrigination(board);
    if (!shouldAnimate || duration <= 0 || !startOrigination || boardContainerRect.width === 0 || boardContainerRect.height === 0) {
        if (startOrigination && boardContainerRect.width > 0 && boardContainerRect.height > 0) {
            const centerX = startOrigination[0] + boardContainerRect.width / 2 / startZoom;
            const centerY = startOrigination[1] + boardContainerRect.height / 2 / startZoom;
            commitViewportTransform(
                board,
                [centerX - boardContainerRect.width / 2 / clampedZoom, centerY - boardContainerRect.height / 2 / clampedZoom],
                clampedZoom
            );
        } else {
            const committedZoom = BOARD_TO_COMMITTED_ZOOM.get(board);
            BOARD_TO_COMMITTED_ZOOM.delete(board);
            BOARD_TO_PENDING_PREVIEW.delete(board);
            BOARD_TO_TRANSIENT_ZOOM.delete(board);
            if (typeof committedZoom === 'number') {
                board.viewport = { ...board.viewport, zoom: committedZoom };
            }
            BoardTransforms.updateZoom(board, clampedZoom);
            if (Math.abs(clampedZoom - startZoom) >= 1e-4) {
                notifyZoomListeners(board, clampedZoom);
            }
        }
        return;
    }

    const centerPoint: Point = [
        startOrigination[0] + boardContainerRect.width / 2 / startZoom,
        startOrigination[1] + boardContainerRect.height / 2 / startZoom
    ];
    animateViewportTransform(board, centerPoint, centerPoint, startZoom, clampedZoom, duration);
}

export function fitForceAtlasViewport(board: PlaitBoard, options: FitForceAtlasViewportOptions = {}): void {
    const startZoom = getForceAtlasTransientZoom(board);
    cancelActiveViewportAnimation(board, true);

    const { animate: shouldAnimate = true, duration = DEFAULT_MOVE_TO_CENTER_DURATION, padding = 48 } = options;
    const boardContainerRect = PlaitBoard.getBoardContainer(board).getBoundingClientRect();
    if (boardContainerRect.width === 0 || boardContainerRect.height === 0) {
        return;
    }

    const targetElements = options.elements?.length ? options.elements : board.children;
    const elementHostBox = getBoundingRectangleByElements(board, targetElements, true);
    const viewportWidth = Math.max(1, boardContainerRect.width - 2 * padding);
    const viewportHeight = Math.max(1, boardContainerRect.height - 2 * padding);
    let targetZoom = 1;
    if (
        elementHostBox.width > 0 &&
        elementHostBox.height > 0 &&
        (viewportWidth < elementHostBox.width || viewportHeight < elementHostBox.height)
    ) {
        // A large graph can require a smaller scale than the manual wheel zoom minimum.
        targetZoom = Math.min(viewportWidth / elementHostBox.width, viewportHeight / elementHostBox.height);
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
        commitViewportTransform(board, targetOrigination, targetZoom);
        return;
    }

    const startCenter: Point = [
        startOrigination[0] + boardContainerRect.width / 2 / startZoom,
        startOrigination[1] + boardContainerRect.height / 2 / startZoom
    ];
    animateViewportTransform(board, startCenter, targetCenter, startZoom, targetZoom, duration);
}

export function moveForceAtlasNodeToCenter(board: PlaitBoard, centerPoint: Point, options: ViewportAnimationOptions = {}): void {
    const zoom = getForceAtlasTransientZoom(board);
    cancelActiveViewportAnimation(board, true);

    const { animate: shouldAnimate = true, duration = DEFAULT_MOVE_TO_CENTER_DURATION } = options;
    const boardContainerRect = PlaitBoard.getBoardContainer(board).getBoundingClientRect();
    const scrollBarWidth = getRealScrollBarWidth(board);
    const targetCenter: Point = [centerPoint[0] + scrollBarWidth / 2 / zoom, centerPoint[1] + scrollBarWidth / 2 / zoom];
    const targetOrigination: Point = [
        targetCenter[0] - boardContainerRect.width / 2 / zoom,
        targetCenter[1] - boardContainerRect.height / 2 / zoom
    ];

    if (!shouldAnimate || duration <= 0 || boardContainerRect.width === 0 || boardContainerRect.height === 0) {
        if (boardContainerRect.width === 0 || boardContainerRect.height === 0) {
            stopForceAtlasViewportAnimate(board);
            BoardTransforms.moveToCenter(board, centerPoint);
        } else {
            commitViewportTransform(board, targetOrigination, zoom);
        }
        return;
    }

    updateViewBox(board);
    updateViewportOffset(board);

    const viewportContainer = PlaitBoard.getViewportContainer(board);
    const startOrigination =
        getViewportOrigination(board) || toViewBoxPoint(board, [viewportContainer.scrollLeft, viewportContainer.scrollTop]);
    const startCenter: Point = [
        startOrigination[0] + boardContainerRect.width / 2 / zoom,
        startOrigination[1] + boardContainerRect.height / 2 / zoom
    ];
    animateViewportTransform(board, startCenter, targetCenter, zoom, zoom, duration);
}
