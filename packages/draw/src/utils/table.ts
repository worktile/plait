import { idCreator, isAxisChangedByAngle, PlaitBoard, Point, RectangleClient } from '@plait/core';
import { PlaitBaseTable, PlaitTable, PlaitTableBoard, PlaitTableCell, PlaitTableCellWithPoints } from '../interfaces/table';
import { getTextManage } from '../generators/text.generator';
import { Alignment, normalizeShapePoints } from '@plait/common';
import { TEXT_DEFAULT_HEIGHT } from '@plait/text-plugins';
import { getSelectedCells, getSelectedTableElements, isSingleSelectTable } from './table-selected';
import { BaseEditor } from 'slate';

export function getCellsWithPoints(board: PlaitBoard, element: PlaitBaseTable): PlaitTableCellWithPoints[] {
    const table = (board as PlaitTableBoard)?.buildTable(element);
    if (!table || !table.points || !table.columns || !table.rows) {
        throw new Error('can not get table cells points');
    }
    const rectangle = RectangleClient.getRectangleByPoints(table.points);
    const columnsCount = table.columns.length;
    const rowsCount = table.rows.length;
    const cellWidths = calculateCellsSize(table.columns, rectangle.width, columnsCount, true);
    const cellHeights = calculateCellsSize(table.rows, rectangle.height, rowsCount, false);
    const cells: PlaitTableCellWithPoints[] = table.cells.map((cell) => {
        const rowIdx = table.rows.findIndex((row) => row.id === cell.rowId);
        const columnIdx = table.columns.findIndex((column) => column.id === cell.columnId);

        let cellTopLeftX = rectangle.x;
        for (let i = 0; i < columnIdx; i++) {
            cellTopLeftX += cellWidths[i];
        }

        let cellTopLeftY = rectangle.y;
        for (let i = 0; i < rowIdx; i++) {
            cellTopLeftY += cellHeights[i];
        }

        const cellWidth = calculateCellSize(cell, cellWidths, columnIdx, true);
        const cellBottomRightX = cellTopLeftX + cellWidth;

        const cellHeight = calculateCellSize(cell, cellHeights, rowIdx, false);
        const cellBottomRightY = cellTopLeftY + cellHeight;

        return {
            ...cell,
            points: [
                [cellTopLeftX, cellTopLeftY],
                [cellBottomRightX, cellBottomRightY]
            ]
        };
    });

    return cells;
}

export function getCellWithPoints(board: PlaitBoard, table: PlaitBaseTable, cellId: string) {
    try {
        const cells = getCellsWithPoints(board as PlaitTableBoard, table);
        const cellIndex = cells && table.cells.findIndex((item) => item.id === cellId);
        return cells[cellIndex];
    } catch (error) {
        throw new Error('can not get table cell points');
    }
}

function calculateCellsSize(items: { id: string; [key: string]: any }[], tableSize: number, count: number, isWidth: boolean) {
    const cellSizes: number[] = [];
    const sizeType = isWidth ? 'width' : 'height';

    // The remaining size of the table excluding cells with already set sizes.
    let totalSizeRemaining = tableSize;

    items.forEach((item, index) => {
        if (item[sizeType]) {
            cellSizes[index] = item[sizeType];
            totalSizeRemaining -= item[sizeType];
        }
    });

    // Divide the remaining size equally.
    const remainingItemCount = count - cellSizes.filter((item) => !!item).length;
    const remainingCellSize = remainingItemCount > 0 ? totalSizeRemaining / remainingItemCount : 0;
    for (let i = 0; i < count; i++) {
        if (!cellSizes[i]) {
            cellSizes[i] = remainingCellSize;
        }
    }
    return cellSizes;
}

function calculateCellSize(cell: PlaitTableCell, sizes: number[], index: number, isWidth: boolean) {
    const span = isWidth ? cell.colspan || 1 : cell.rowspan || 1;
    let size = 0;
    for (let i = 0; i < span; i++) {
        const cellIndex = index + i;
        size += sizes[cellIndex];
    }
    return size;
}

export function getHitCell(board: PlaitTableBoard, element: PlaitBaseTable, point: Point) {
    const table = board.buildTable(element);
    const cells = getCellsWithPoints(board, table);
    const rectangle = RectangleClient.getRectangleByPoints([point, point]);
    const cell = cells.find((item) => {
        const cellRectangle = RectangleClient.getRectangleByPoints(item.points);
        return RectangleClient.isHit(rectangle, cellRectangle);
    });
    if (cell) {
        return table.cells.find((item) => item.id === cell.id);
    }
    return null;
}

export function editCell(board: PlaitBoard, cell: PlaitTableCell) {
    const textManage = getTextManageByCell(board, cell);
    textManage && textManage.edit();
}

export function getTextManageByCell(board: PlaitBoard, cell: PlaitTableCell) {
    return getTextManage(board, undefined, cell);
}

export const MIN_CELL_SIZE = 20;

// Constrain the whole selection before transforming it so that the fixed corner and relative positions stay aligned.
export function constrainTableZoom(tables: PlaitBaseTable[], zoom: { xZoom: number; yZoom: number }, angle: number, uniform: boolean) {
    let minX = 0;
    let minY = 0;
    const minimumScale = (sizes: number[]) => {
        const smallest = Math.min(...sizes);
        return smallest > MIN_CELL_SIZE ? MIN_CELL_SIZE / smallest : 1;
    };
    for (const table of tables) {
        const { width, height } = RectangleClient.getRectangleByPoints(table.points);
        const widths = calculateCellsSize(table.columns, width, table.columns.length, true);
        const heights = calculateCellsSize(table.rows, height, table.rows.length, false);
        const swap = !angle && table.angle && isAxisChangedByAngle(table.angle);
        minX = Math.max(minX, minimumScale(swap ? heights : widths));
        minY = Math.max(minY, minimumScale(swap ? widths : heights));
    }
    if (uniform) {
        minX = minY = Math.max(minX, minY);
    }
    const clamp = (value: number, min: number) => (value < -1 ? Math.min(value, -1 - min) : Math.max(value, min - 1));
    return { xZoom: clamp(zoom.xZoom, minX), yZoom: clamp(zoom.yZoom, minY) };
}

function scaleRowsOrColumns(
    data: { id: string; width?: number; height?: number }[],
    from: number,
    to: number,
    dimension: 'height' | 'width'
) {
    if (!from || from === to) {
        return data;
    }
    return data.map((item) => {
        const size = item[dimension];
        return size ? { ...item, [dimension]: size * (to / from) } : item;
    });
}

export function resizeTable(table: PlaitBaseTable, points: Point[]) {
    const origin = RectangleClient.getRectangleByPoints(table.points);
    const target = RectangleClient.getRectangleByPoints(points);
    return {
        points: normalizeShapePoints(points as [Point, Point]),
        columns: scaleRowsOrColumns(table.columns, origin.width, target.width, 'width'),
        rows: scaleRowsOrColumns(table.rows, origin.height, target.height, 'height')
    };
}

export type ResizeEdge = 'start' | 'end';

export function getCurrentRowOrColumnSize(table: PlaitBaseTable, index: number, isRow: boolean) {
    const rectangle = RectangleClient.getRectangleByPoints(table.points);
    const data = isRow ? table.rows : table.columns;
    const sizes = calculateCellsSize(data, isRow ? rectangle.height : rectangle.width, data.length, !isRow);
    return sizes[index] || 0;
}

export const updateColumns = (table: PlaitBaseTable, columnId: string, width: number, offset: number, edge: ResizeEdge = 'end') => {
    const columns = table.columns.map((item) => (item.id === columnId ? { ...item, width } : item));
    let points = [table.points[0], [table.points[1][0] + offset, table.points[1][1]]] as Point[];
    if (edge === 'start') {
        points = [[table.points[0][0] - offset, table.points[0][1]], table.points[1]] as Point[];
    }
    return { columns, points };
};

export const updateRows = (table: PlaitBaseTable, rowId: string, height: number, offset: number, edge: ResizeEdge = 'end') => {
    const rows = table.rows.map((item) => (item.id === rowId ? { ...item, height } : item));
    let points = [table.points[0], [table.points[1][0], table.points[1][1] + offset]] as Point[];
    if (edge === 'start') {
        points = [[table.points[0][0], table.points[0][1] - offset], table.points[1]] as Point[];
    }
    return { rows, points };
};

export function updateCellIdsByRowOrColumn(cells: PlaitTableCell[], oldId: string, newId: string, type: 'row' | 'column') {
    const id: 'rowId' | 'columnId' = `${type}Id`;
    cells.forEach((item) => {
        if (item[id] === oldId) {
            item[id] = newId;
        }
    });
}

export function updateRowOrColumnIds(element: PlaitTable, type: 'row' | 'column') {
    element[`${type}s`].forEach((item) => {
        const newId = idCreator();
        updateCellIdsByRowOrColumn(element.cells, item.id, newId, type);
        item.id = newId;
    });
}

export function updateCellIds(cells: PlaitTableCell[]) {
    cells.forEach((item) => {
        const newId = idCreator();
        item.id = newId;
    });
}

export function isCellIncludeText(cell: PlaitTableCell) {
    return cell.text;
}

export function getCellsRectangle(board: PlaitTableBoard, element: PlaitTable, cells: PlaitTableCell[]) {
    const cellsWithPoints = getCellsWithPoints(board as PlaitTableBoard, element);
    const points = cells.map((cell) => {
        const cellWithPoints = cellsWithPoints.find((item) => item.id === cell.id);
        return cellWithPoints!.points;
    });
    return RectangleClient.getRectangleByPoints(points);
}

export const createCell = (rowId: string, columnId: string, text: string | null = null) => {
    const cell: PlaitTableCell = {
        id: idCreator(),
        rowId,
        columnId
    };
    if (text !== null) {
        cell['text'] = {
            children: [{ text }],
            align: Alignment.center
        };
    }
    return cell;
};

export const getSelectedTableCellsEditor = (board: PlaitBoard): BaseEditor[] | undefined => {
    if (isSingleSelectTable(board)) {
        const elements = getSelectedTableElements(board);
        const selectedCells = getSelectedCells(elements[0]);
        const selectedCellsEditor = selectedCells?.filter((cell) => cell.text).map((cell) => getTextManageByCell(board, cell)?.editor);
        if (selectedCellsEditor?.length) {
            return selectedCellsEditor as BaseEditor[];
        }
    }
    return undefined;
};
