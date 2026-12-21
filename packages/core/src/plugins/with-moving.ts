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
    getRectangleByElements,
    distanceBetweenPointAndPoint,
    toHostPoint,
    toViewBoxPoint,
    hotkeys,
    getElementsInGroupByElement,
    getRectangleByAngle,
    getSelectionAngle,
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
    let selectedTargetElements: PlaitElement[] | null = null;
    let hitTargetElement: PlaitElement | undefined = undefined;
    let isHitSelectedTarget: boolean | undefined = undefined;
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
        hitTargetElement = getHitElementByPoint(board, point, (el) => board.isMovable(el));
        selectedTargetElements = getSelectedDragElements(board);
        isHitSelectedTarget = hitTargetElement && selectedTargetElements.includes(hitTargetElement);
        if (hitTargetElement && (isHitSelectedTarget || isHitSelectedRectangle(board, point))) {
            startPoint = point;
            pointerId = event.pointerId;
            activeElements = selectedTargetElements;
            activeElementsRectangle = getRectangleByElements(board, activeElements, true);
        } else if (hitTargetElement) {
            startPoint = point;
            pointerId = event.pointerId;
            const relatedElements = board.getRelatedFragment([], [hitTargetElement]);
            activeElements = [...getElementsInGroupByElement(board, hitTargetElement), ...relatedElements];
            activeElementsRectangle = getRectangleByElements(board, activeElements, true);
        } else {
            // 只有判定用户未击中元素之后才可以验证用户是否击中了已选元素所在的空白区域
            // Only after it is determined that the user has not hit the element can it be verified whether the user hit the blank area where the selected element is located.
            const targetRectangle = selectedTargetElements.length > 0 && getRectangleByElements(board, selectedTargetElements, false);
            const isHitInTargetRectangle = targetRectangle && RectangleClient.isPointInRectangle(targetRectangle, point);
            if (isHitInTargetRectangle) {
                startPoint = point;
                pointerId = event.pointerId;
                activeElements = selectedTargetElements;
                activeElementsRectangle = targetRectangle;
            }
        }
        // Only expand the translation after hit testing. Alt-drag still copies the original fragment.
        if (startPoint) {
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
                if (hitTargetElement && !isHitSelectedTarget && selectedTargetElements && selectedTargetElements.length > 0) {
                    addSelectionWithTemporaryElements(board, []);
                    hitTargetElement = undefined;
                    selectedTargetElements = null;
                    isHitSelectedTarget = undefined;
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
                    const activeRectangle = getRectangleByAngle(newRectangle, getSelectionAngle(activeElements));
                    const ref = getSnapMovingRef(board, activeRectangle, movingElements);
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
            const rectangle = getRectangleByElements(board, validElements, false);
            duplicateElements(board, validElements, [rectangle.x + offsetX, rectangle.y + offsetY]);
        }
        isPreventDefault = false;
        hitTargetElement = undefined;
        selectedTargetElements = null;
        isHitSelectedTarget = undefined;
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
