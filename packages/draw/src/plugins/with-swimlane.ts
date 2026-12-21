import { PlaitCommonElementRef } from '@plait/common';
import {
    PlaitBoard,
    PlaitElement,
    PlaitPluginElementContext,
    PlaitPointerType,
    RectangleClient,
    isMainPointer,
    toActivePoint
} from '@plait/core';
import { SwimlaneHandle, SwimlaneHandleGenerator } from '../generators/swimlane-handle.generator';
import { PlaitDrawElement, PlaitSwimlane } from '../interfaces';
import { buildSwimlaneTable, getSelectedSwimlaneIndex, getSwimlaneCount } from '../utils/swimlane';
import { isSingleSelectSwimlane, getSelectedSwimlane } from '../utils/selected';
import { getSwimlaneMovingElements } from '../utils/swimlane-content';
import { clearSelectedCells } from '../utils/table-selected';
import { addSwimlaneColumn, addSwimlaneRow, removeSwimlaneColumn, removeSwimlaneRow } from '../transforms/swimlane';
import { TableComponent } from '../table.component';
import { withSwimlaneCreateByDrag, withSwimlaneCreateByDrawing } from './with-swimlane-create';
import { PlaitBaseTable, PlaitTableBoard } from '../interfaces/table';

export const withSwimlane = (board: PlaitTableBoard) => {
    const {
        drawElement,
        buildTable,
        pointerDown,
        pointerUp,
        pointerMove,
        pointerLeave,
        pointerCancel,
        globalPointerUp,
        getRelatedMovingElements,
        getDeletedFragment,
        deleteFragment,
        onChange
    } = board;

    board.drawElement = (context: PlaitPluginElementContext) => {
        if (PlaitDrawElement.isSwimlane(context.element)) {
            return TableComponent;
        }
        return drawElement(context);
    };

    board.buildTable = (element: PlaitBaseTable) => {
        if (PlaitDrawElement.isSwimlane(element)) {
            return buildSwimlaneTable(element);
        }
        return buildTable(element);
    };

    board.getRelatedMovingElements = (elements) => [...getRelatedMovingElements(elements), ...getSwimlaneMovingElements(board, elements)];

    const getEditableSwimlane = () => {
        if (
            isSingleSelectSwimlane(board) &&
            !PlaitBoard.isReadonly(board) &&
            !PlaitBoard.hasBeenTextEditing(board) &&
            PlaitBoard.isPointer(board, PlaitPointerType.selection)
        ) {
            return getSelectedSwimlane(board);
        }
        return undefined;
    };

    const getHandles = (swimlane: PlaitSwimlane) => {
        const ref = PlaitElement.getElementRef<PlaitCommonElementRef>(swimlane);
        return ref?.getGenerator<SwimlaneHandleGenerator>(SwimlaneHandleGenerator.key);
    };

    let pressed: SwimlaneHandle | undefined;
    let hovered: SwimlaneHandle | undefined;
    const clearHover = () => {
        if (hovered) {
            hovered.g.classList.remove('hovered');
            PlaitBoard.getHost(board).style.cursor = '';
            hovered = undefined;
        }
    };

    board.pointerMove = (event) => {
        if (pressed) {
            return;
        }
        const swimlane = event.buttons ? undefined : getEditableSwimlane();
        const generator = swimlane && getHandles(swimlane);
        if (swimlane && generator?.g) {
            const point = toActivePoint(board, event.x, event.y);
            const handle = generator.handles.find(
                (item) =>
                    RectangleClient.isPointInRectangle(item.button, point) || RectangleClient.isPointInRectangle(item.hoverArea, point)
            );
            if (handle !== hovered) {
                clearHover();
                if (handle) {
                    generator.show(handle, PlaitDrawElement.isHorizontalSwimlane(swimlane));
                    hovered = handle;
                }
            }
            if (handle) {
                PlaitBoard.getHost(board).style.cursor = RectangleClient.isPointInRectangle(handle.button, point) ? 'pointer' : '';
            }
        } else {
            clearHover();
        }
        pointerMove(event);
    };

    board.pointerLeave = (event) => {
        clearHover();
        pointerLeave(event);
    };

    board.pointerDown = (event) => {
        const swimlane = getEditableSwimlane();
        if (swimlane && isMainPointer(event)) {
            const point = toActivePoint(board, event.x, event.y);
            if (hovered && hovered.g.isConnected && RectangleClient.isPointInRectangle(hovered.button, point)) {
                pressed = hovered;
                event.preventDefault();
                return;
            }
            clearHover();
            clearSelectedCells(swimlane);
        }
        pointerDown(event);
    };

    board.pointerUp = (event) => {
        if (!pressed) {
            pointerUp(event);
            return;
        }
        const swimlane = getEditableSwimlane();
        const point = toActivePoint(board, event.x, event.y);
        if (swimlane && pressed.g.isConnected && RectangleClient.isPointInRectangle(pressed.button, point)) {
            const insert = PlaitDrawElement.isHorizontalSwimlane(swimlane) ? addSwimlaneRow : addSwimlaneColumn;
            insert(board, swimlane, pressed.index);
        }
        clearHover();
    };

    board.pointerCancel = (event) => {
        pressed = undefined;
        clearHover();
        pointerCancel(event);
    };

    board.globalPointerUp = (event) => {
        pressed = undefined;
        globalPointerUp(event);
    };

    board.onChange = () => {
        onChange();
        if (hovered && !hovered.g.isConnected) {
            clearHover();
        }
    };

    const getDeletableLane = (elements?: PlaitElement[]) => {
        const swimlane = isSingleSelectSwimlane(board) ? getSelectedSwimlane(board) : undefined;
        if (!swimlane || (elements && !elements.includes(swimlane)) || getSwimlaneCount(swimlane) <= 1) {
            return undefined;
        }
        const index = getSelectedSwimlaneIndex(swimlane);
        return index >= 0 ? { swimlane, index } : undefined;
    };

    board.getDeletedFragment = (data: PlaitElement[]) => {
        const target = getDeletableLane();
        if (target) {
            return [target.swimlane];
        }
        return getDeletedFragment(data);
    };

    board.deleteFragment = (elements) => {
        const target = getDeletableLane(elements);
        if (target) {
            const remove = PlaitDrawElement.isHorizontalSwimlane(target.swimlane) ? removeSwimlaneRow : removeSwimlaneColumn;
            remove(board, target.swimlane, target.index);
            return;
        }
        deleteFragment(elements);
    };

    return withSwimlaneCreateByDrawing(withSwimlaneCreateByDrag(board));
};
