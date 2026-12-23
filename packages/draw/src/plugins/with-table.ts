import { TableComponent } from '../table.component';
import { PlaitBaseTable, PlaitTableBoard } from '../interfaces/table';
import {
    PlaitBoard,
    PlaitPluginElementContext,
    PlaitElement,
    RectangleClient,
    Selection,
    rotateAntiPointsByElement,
    toViewBoxPoint,
    toHostPoint,
    getHitElementByPoint,
    getSelectedElements,
    PlaitPointerType,
    isDragging,
    isMainPointer,
    isSecondaryPointer,
    isHandMode,
    hasValidAngle,
    Transforms,
    distanceBetweenPointAndPoint,
    HIT_DISTANCE_BUFFER
} from '@plait/core';
import { isRectangleHitRotatedElement } from '../utils/hit';
import { editCell, getHitCell } from '../utils/table';
import { withTableResize } from './with-table-resize';
import { isVirtualKey, isDelete, isSpaceHotkey, isResizing } from '@plait/common';
import { PlaitDrawElement } from '../interfaces';
import {
    clearSelectedCells,
    getSelectedCells,
    getSelectedSwimlane,
    getSelectedTableElements,
    getSwimlaneCells,
    isSingleSelectSwimlane,
    isSingleSelectTable,
    setSelectedCells
} from '../utils';
import { TableEngine } from '../engines/table/table';

export const withTable = (board: PlaitBoard) => {
    const tableBoard = board as PlaitTableBoard;

    const { drawElement, getRectangle, isRectangleHit, isHit, isMovable, dblClick, keyDown, pointerUp } = tableBoard;

    tableBoard.drawElement = (context: PlaitPluginElementContext) => {
        if (PlaitDrawElement.isElementByTable(context.element)) {
            return TableComponent;
        }
        return drawElement(context);
    };

    tableBoard.isHit = (element, point, isStrict?: boolean) => {
        if (PlaitDrawElement.isElementByTable(element)) {
            const client = RectangleClient.getRectangleByPoints(element.points);
            point = rotateAntiPointsByElement(tableBoard, point, element) || point;
            const nearestPoint = TableEngine.getNearestPoint(client, point);
            const distance = distanceBetweenPointAndPoint(nearestPoint[0], nearestPoint[1], point[0], point[1]);
            return distance <= HIT_DISTANCE_BUFFER || RectangleClient.isPointInRectangle(client, point);
        }
        return isHit(element, point, isStrict);
    };

    tableBoard.getRectangle = (element: PlaitElement) => {
        if (PlaitDrawElement.isElementByTable(element)) {
            return RectangleClient.getRectangleByPoints(element.points);
        }
        return getRectangle(element);
    };

    tableBoard.isMovable = (element: PlaitElement) => {
        if (PlaitDrawElement.isElementByTable(element)) {
            return true;
        }

        return isMovable(element);
    };

    tableBoard.isRectangleHit = (element: PlaitElement, selection: Selection) => {
        if (PlaitDrawElement.isElementByTable(element)) {
            const rangeRectangle = RectangleClient.getRectangleByPoints([selection.anchor, selection.focus]);
            return isRectangleHitRotatedElement(board, rangeRectangle, element);
        }
        return isRectangleHit(element, selection);
    };

    tableBoard.keyDown = (event: KeyboardEvent) => {
        const selectedElements = getSelectedElements(board);
        const isSingleSelection = selectedElements.length === 1;
        const targetElement = selectedElements[0];
        if (
            !PlaitBoard.isReadonly(board) &&
            !PlaitBoard.hasBeenTextEditing(tableBoard) &&
            !isVirtualKey(event) &&
            !isDelete(event) &&
            !isSpaceHotkey(event) &&
            isSingleSelection
        ) {
            event.preventDefault();
            if (PlaitDrawElement.isElementByTable(targetElement)) {
                const cells = getSelectedCells(targetElement);
                let cell = targetElement.cells.find((item) => item.text);
                if (cells?.length) {
                    cell = cells.find((item) => item.text);
                }
                if (cell) {
                    editCell(board, cell);
                    return;
                }
            }
        }
        keyDown(event);
    };

    tableBoard.dblClick = (event: MouseEvent) => {
        event.preventDefault();
        if (!PlaitBoard.isReadonly(board)) {
            const point = toViewBoxPoint(board, toHostPoint(board, event.x, event.y));
            const hitElement = getHitElementByPoint(board, point);
            if (hitElement && PlaitDrawElement.isElementByTable(hitElement)) {
                const hitCell = getHitCell(tableBoard, hitElement, point);
                if (hitCell && hitCell.text) {
                    editCell(board, hitCell);
                    return;
                }
            }
        }
        dblClick(event);
    };

    tableBoard.pointerUp = (event: PointerEvent) => {
        const secondary = isSecondaryPointer(event);
        const isSkip =
            isDragging(board) || isResizing(board) || isHandMode(board) || !PlaitBoard.isPointer(tableBoard, PlaitPointerType.selection);
        if (isSkip || (!isMainPointer(event) && !secondary)) {
            pointerUp(event);
            return;
        }
        const point = toViewBoxPoint(board, toHostPoint(board, event.x, event.y));
        const element = getHitElementByPoint(board, point);
        if (element && PlaitDrawElement.isSwimlane(element)) {
            const selectedElements = getSelectedElements(board);
            const isCurrentSingleSwimlane = isSingleSelectSwimlane(board) && getSelectedSwimlane(board) === element;
            const keepMultipleSelection = secondary && selectedElements.length > 1 && selectedElements.includes(element);
            const canSelectCell =
                !event.shiftKey &&
                !PlaitBoard.isReadonly(board) &&
                !hasValidAngle(element) &&
                !keepMultipleSelection &&
                (!element.groupId || isCurrentSingleSwimlane);
            if (canSelectCell) {
                const cell = getHitCell(tableBoard, element, point);
                if (cell?.text) {
                    setSelectedCells(element, getSwimlaneCells(element, cell));
                    if (secondary) {
                        Transforms.setSelection(board, { anchor: point, focus: point });
                    }
                } else if (secondary && isCurrentSingleSwimlane && getSelectedCells(element)?.length) {
                    clearSelectedCells(element);
                    Transforms.setSelection(board, { anchor: point, focus: point });
                }
            }
        } else if (!secondary && isSingleSelectTable(board)) {
            const selectedTable = getSelectedTableElements(board)[0];
            const hitCell = getHitCell(tableBoard, selectedTable, point);
            if (hitCell?.text) {
                setSelectedCells(selectedTable, [hitCell]);
            }
        }
        pointerUp(event);
    };

    tableBoard.buildTable = (element: PlaitBaseTable) => {
        return element;
    };

    return withTableResize(tableBoard);
};
