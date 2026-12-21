import { Path, PlaitBoard, Transforms } from '@plait/core';
import { PlaitBaseTable, PlaitDrawElement, PlaitTableCell } from '../interfaces';
import { getSelectedCells } from '../utils';

export const setTableFill = (board: PlaitBoard, element: PlaitBaseTable, fill: string | null, path: Path) => {
    const selectedCells = getSelectedCells(element);
    let newCells = element.cells;
    if (selectedCells?.length) {
        const selectedIds = new Set(selectedCells.map((item) => item.id));
        newCells = element.cells.map((cell) => {
            if (selectedIds.has(cell.id) && (!PlaitDrawElement.isSwimlane(element) || cell.text)) {
                return getNewCell(cell, fill);
            }
            return cell;
        });
    } else {
        newCells = element.cells.map((cell) => {
            if (cell.text) {
                return getNewCell(cell, fill);
            }
            return cell;
        });
    }
    Transforms.setNode(board, { cells: newCells }, path);
};

const getNewCell = (cell: PlaitTableCell, fill: string | null) => {
    const newCell = {
        ...cell
    };
    if (fill) {
        newCell.fill = fill;
    } else {
        delete newCell.fill;
    }
    return newCell;
};
