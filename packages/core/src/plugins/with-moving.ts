import { PlaitBoard } from '../interfaces/board';
import { isInPlaitBoard } from '../utils/board';
import { createG, isMainPointer } from '../utils/dom/common';
import { Point } from '../interfaces/point';
import { Transforms } from '../transforms';
import { PlaitElement } from '../interfaces/element';
import { getHitElementByPoint, getSelectedElements, isHitSelectedRectangle } from '../utils/selected-element';
import { PlaitNode } from '../interfaces/node';
import { throttleRAF } from '../utils/common';
import { cacheMovingElements, getMovingElements, isMovingElements, removeMovingElements } from '../utils/moving-element';
import { MERGING } from '../interfaces/history';
import {
    getBoundingRectangleByElements,
    distanceBetweenPointAndPoint,
    toHostPoint,
    toViewBoxPoint,
    hotkeys,
    getElementsInGroupByElement,
    duplicateElements,
    drawRectangle,
    depthFirstRecursion,
    getAngleByElement,
    setAngleForG,
    uniqueById,
    NODE_TO_INDEX
} from '../utils';
import { getSnapMovingRef } from '../utils/snap/snap-moving';
import { PlaitGroupElement, PlaitPointerType, RectangleClient, SELECTION_BORDER_COLOR, SELECTION_FILL_COLOR } from '../interfaces';
import { ACTIVE_MOVING_CLASS_NAME, PRESS_AND_MOVE_BUFFER } from '../constants';
import { addSelectionWithTemporaryElements } from '../transforms/selection';
import { isKeyHotkey } from 'is-hotkey';

export function withMoving(board: PlaitBoard) {
    const { pointerDown, pointerMove, globalPointerUp, globalPointerMove, globalKeyDown, keyUp, touchStart, touchMove, touchEnd } = board;

    let offsetX = 0;
    let offsetY = 0;
    let isPreventDefault = false;
    let startPoint: Point | null;
    let activeElements: PlaitElement[] = [];
    let movingElements: PlaitElement[] = [];
    let snapG: SVGGElement | null = null;
    let activeElementsRectangle: RectangleClient | null = null;
    let clearSelectionOnMove = false;
    let pendingNodesG: SVGGElement | null = null;
    let pointerId: null | number = null;

    board.globalKeyDown = (event: KeyboardEvent) => {
        if (!PlaitBoard.isReadonly(board)) {
            if (isKeyHotkey('option', event)) {
                event.preventDefault();
                if (startPoint && activeElements.length && !PlaitBoard.hasBeenTextEditing(board)) {
                    if (pendingNodesG) {
                        PlaitBoard.getElementTopHost(board).removeChild(pendingNodesG);
                    }
                    pendingNodesG = drawPendingNodesG(board, activeElements, offsetX, offsetY);
                    pendingNodesG && PlaitBoard.getElementTopHost(board).append(pendingNodesG);
                }
            }
        }
        globalKeyDown(event);
    };

    board.keyUp = (event: KeyboardEvent) => {
        if (!PlaitBoard.isReadonly(board)) {
            if (pendingNodesG && startPoint && activeElements.length && !PlaitBoard.hasBeenTextEditing(board)) {
                event.preventDefault();
                const currentElements = updatePoints(board, movingElements, offsetX, offsetY);
                PlaitBoard.getBoardContainer(board).classList.add('element-moving');
                cacheMovingElements(board, currentElements as PlaitElement[]);
            }
        }
        pendingNodesG?.remove();
        keyUp(event);
    };

    board.pointerDown = (event: PointerEvent) => {
        if (PlaitBoard.isReadonly(board) || !PlaitBoard.isPointer(board, PlaitPointerType.selection) || !isMainPointer(event)) {
            pointerDown(event);
            return;
        }
        const point = toViewBoxPoint(board, toHostPoint(board, event.x, event.y));
        const hitTargetElement = getHitElementByPoint(board, point, (el) => board.isMovable(el));
        const selectedElements = getSelectedElements(board);
        const isHitSelectedTarget = hitTargetElement && selectedElements.includes(hitTargetElement);
        clearSelectionOnMove = !!hitTargetElement && !isHitSelectedTarget && selectedElements.length > 0;
        // Groups and related connectors travel with the selection but do not define its hit area.
        if (isHitSelectedTarget || isHitSelectedRectangle(board, point)) {
            activeElements = getSelectedDragElements(board);
        } else if (hitTargetElement) {
            const relatedElements = board.getRelatedFragment([], [hitTargetElement]);
            activeElements = [...getElementsInGroupByElement(board, hitTargetElement), ...relatedElements];
        }
        if (activeElements.length) {
            startPoint = point;
            pointerId = event.pointerId;
            activeElementsRectangle = getBoundingRectangleByElements(board, activeElements, true);
            movingElements = getMovingTargets(board, activeElements);
        }
        pointerDown(event);
    };

    board.touchMove = (event: TouchEvent) => {
        if (startPoint && activeElements.length) {
            event.preventDefault();
            return;
        }
        touchMove(event);
    };

    board.pointerMove = (event: PointerEvent) => {
        if (startPoint && activeElements.length && !PlaitBoard.hasBeenTextEditing(board) && pointerId === event.pointerId) {
            if (!isPreventDefault) {
                isPreventDefault = true;
            }
            snapG?.remove();
            pendingNodesG?.remove();
            const endPoint = toViewBoxPoint(board, toHostPoint(board, event.x, event.y));
            offsetX = endPoint[0] - startPoint[0];
            offsetY = endPoint[1] - startPoint[1];
            const distance = distanceBetweenPointAndPoint(...endPoint, ...startPoint);
            if (distance > PRESS_AND_MOVE_BUFFER || getMovingElements(board).length > 0) {
                if (clearSelectionOnMove) {
                    addSelectionWithTemporaryElements(board, []);
                    clearSelectionOnMove = false;
                }
                throttleRAF(board, 'with-moving', () => {
                    if (!activeElementsRectangle) {
                        return;
                    }
                    const newRectangle = {
                        ...activeElementsRectangle,
                        x: activeElementsRectangle.x + offsetX,
                        y: activeElementsRectangle.y + offsetY
                    };
                    const ref = getSnapMovingRef(board, newRectangle, movingElements);
                    offsetX += ref.deltaX;
                    offsetY += ref.deltaY;
                    snapG = ref.snapG;
                    snapG.classList.add(ACTIVE_MOVING_CLASS_NAME);
                    PlaitBoard.getElementTopHost(board).append(snapG);
                    if (event.altKey) {
                        pendingNodesG = drawPendingNodesG(board, activeElements, offsetX, offsetY);
                        pendingNodesG && PlaitBoard.getElementTopHost(board).append(pendingNodesG);
                    } else {
                        const currentElements = updatePoints(board, movingElements, offsetX, offsetY);
                        PlaitBoard.getBoardContainer(board).classList.add('element-moving');
                        cacheMovingElements(board, currentElements as PlaitElement[]);
                    }
                });
            }
        }
        if (isPreventDefault) {
            // Prevent canvas scrolling behavior from being triggered during move
            event.preventDefault();
        }
        pointerMove(event);
    };

    board.globalPointerMove = (event: PointerEvent) => {
        if (startPoint) {
            const inPlaitBoardElement = isInPlaitBoard(board, event.x, event.y);
            if (!inPlaitBoardElement) {
                cancelMove(board);
            }
        }
        globalPointerMove(event);
    };

    board.globalPointerUp = (event) => {
        if (event.altKey && activeElements.length) {
            const validElements = getValidElements(board, activeElements);
            const rectangle = getBoundingRectangleByElements(board, validElements, false);
            duplicateElements(board, validElements, [rectangle.x + offsetX, rectangle.y + offsetY]);
        }
        isPreventDefault = false;
        clearSelectionOnMove = false;
        if (startPoint) {
            cancelMove(board);
        }
        globalPointerUp(event);
    };

    function cancelMove(board: PlaitBoard) {
        snapG?.remove();
        pendingNodesG?.remove();
        startPoint = null;
        pointerId = null;
        activeElementsRectangle = null;
        offsetX = 0;
        offsetY = 0;
        activeElements = [];
        movingElements = [];
        if (isMovingElements(board)) {
            removeMovingElements(board);
        }
        MERGING.set(board, false);
        PlaitBoard.getBoardContainer(board).classList.remove('element-moving');
    }

    return withArrowMoving(board);
}

export function withArrowMoving(board: PlaitBoard) {
    const { keyDown, keyUp } = board;
    board.keyDown = (event: KeyboardEvent) => {
        const selectedElements = getSelectedElements(board);
        if (!PlaitBoard.isReadonly(board) && selectedElements.length > 0 && (hotkeys.isArrow(event) || hotkeys.isExtendArrow(event))) {
            event.preventDefault();
            const isShift = event.shiftKey ? true : false;
            const offset = [0, 0];
            const buffer = isShift ? 10 : 1;
            switch (true) {
                case hotkeys.isMoveUp(event) || hotkeys.isExtendUp(event): {
                    offset[1] = -buffer;
                    break;
                }
                case hotkeys.isMoveDown(event) || hotkeys.isExtendDown(event): {
                    offset[1] = buffer;
                    break;
                }
                case hotkeys.isMoveBackward(event) || hotkeys.isExtendBackward(event): {
                    offset[0] = -buffer;
                    break;
                }
                case hotkeys.isMoveForward(event) || hotkeys.isExtendForward(event): {
                    offset[0] = buffer;
                    break;
                }
            }
            const targetElements = getSelectedTargetElements(board);
            throttleRAF(board, 'with-arrow-moving', () => {
                updatePoints(board, targetElements, offset[0], offset[1]);
            });
        }
        keyDown(event);
    };

    board.keyUp = (event: KeyboardEvent) => {
        MERGING.set(board, false);
        keyUp(event);
    };
    return board;
}

function getMovingTargets(board: PlaitBoard, elements: PlaitElement[]): PlaitElement[] {
    const related = board.getRelatedMovingElements(elements);
    return uniqueById([...elements, ...related]);
}

export function getSelectedTargetElements(board: PlaitBoard) {
    return getMovingTargets(board, getSelectedDragElements(board));
}

function getSelectedDragElements(board: PlaitBoard) {
    const selectedElements = getSelectedElements(board);
    const movableElements = board.children.filter((item) => board.isMovable(item));
    const targetElements = selectedElements.filter((element) => {
        return movableElements.includes(element);
    });
    const relatedElements = board.getRelatedFragment([]);
    targetElements.push(...relatedElements);
    return targetElements;
}

export function getValidElements(board: PlaitBoard, activeElements: PlaitElement[]) {
    const validElements = [...activeElements].filter(
        (element) => !PlaitGroupElement.isGroup(element) && PlaitElement.isRootElement(element)
    );
    return validElements;
}

export function updatePoints(board: PlaitBoard, activeElements: PlaitElement[], offsetX: number, offsetY: number) {
    const validElements = getValidElements(board, activeElements);
    const currentElements = validElements.map((element) => {
        const points = element.points || [];
        const newPoints = points.map((p) => [p[0] + offsetX, p[1] + offsetY]) as Point[];
        const index = NODE_TO_INDEX.get(element as PlaitElement) as number;
        Transforms.setNode(
            board,
            {
                points: newPoints
            },
            [index]
        );
        MERGING.set(board, true);
        return PlaitNode.get(board, [index]);
    });
    return currentElements;
}

export function drawPendingNodesG(board: PlaitBoard, activeElements: PlaitElement[], offsetX: number, offsetY: number) {
    let pendingNodesG: SVGElement | null = null;
    const elements: PlaitElement[] = [];
    const validElements = getValidElements(board, activeElements);
    validElements.forEach((element) => {
        depthFirstRecursion(
            element,
            (node) => {
                elements.push(node);
            },
            () => true
        );
    });
    elements
        .filter((value) => PlaitElement.hasMounted(value))
        .forEach((item) => {
            let rectangle = board.getRectangle(item);
            if (rectangle) {
                rectangle = {
                    x: rectangle.x + offsetX,
                    y: rectangle.y + offsetY,
                    width: rectangle.width,
                    height: rectangle.height
                };
                const movingG = drawRectangle(board, rectangle!, {
                    stroke: SELECTION_BORDER_COLOR,
                    strokeWidth: 1,
                    fill: SELECTION_FILL_COLOR,
                    fillStyle: 'solid'
                });
                if (!pendingNodesG) {
                    pendingNodesG = createG();
                    pendingNodesG.classList.add(ACTIVE_MOVING_CLASS_NAME);
                }
                const angle = getAngleByElement(item);
                angle && setAngleForG(movingG, RectangleClient.getCenterPoint(rectangle), angle);
                pendingNodesG.append(movingG);
            }
        });
    return pendingNodesG;
}
