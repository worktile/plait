import { Alignment } from '@plait/common';
import { CoreTransforms, idCreator, PlaitBoard, PlaitHistoryBoard, Point, Transforms, updatePoints } from '@plait/core';
import { PlaitDrawElement, PlaitSwimlane, PlaitTableCell } from '../interfaces';
import { getCurrentRowOrColumnSize } from '../utils/table';
import { normalizeTableCellsOrder } from '../utils/table-cell-order';
import { getSwimlaneCount } from '../utils/swimlane';
import { getSwimlaneContentChanges } from '../utils/swimlane-content';
import { clearSelectedCells } from '../utils/table-selected';

export const updateSwimlaneCount = (board: PlaitBoard, swimlane: PlaitSwimlane, count: number) => {
    const current = getSwimlaneCount(swimlane);
    if (!current || !Number.isInteger(count) || count < 1 || count === current) {
        return;
    }
    // 工具栏调整数量只改变泳道结构，保留画布上的图形。
    const { table } = changeLanes(swimlane, Math.min(current, count), count - current);
    clearSelectedCells(swimlane);
    Transforms.setNode(board, table, PlaitBoard.findPath(board, swimlane));
};

export const addSwimlaneRow = (board: PlaitBoard, swimlane: PlaitSwimlane, index: number, count = 1) => {
    if (PlaitDrawElement.isHorizontalSwimlane(swimlane) && count > 0) {
        editLanes(board, swimlane, index, count);
    }
};

export const addSwimlaneColumn = (board: PlaitBoard, swimlane: PlaitSwimlane, index: number, count = 1) => {
    if (PlaitDrawElement.isVerticalSwimlane(swimlane) && count > 0) {
        editLanes(board, swimlane, index, count);
    }
};

export const removeSwimlaneRow = (board: PlaitBoard, swimlane: PlaitSwimlane, index: number, count = 1) => {
    if (PlaitDrawElement.isHorizontalSwimlane(swimlane) && count > 0) {
        editLanes(board, swimlane, index, -count);
    }
};

export const removeSwimlaneColumn = (board: PlaitBoard, swimlane: PlaitSwimlane, index: number, count = 1) => {
    if (PlaitDrawElement.isVerticalSwimlane(swimlane) && count > 0) {
        editLanes(board, swimlane, index, -count);
    }
};

function editLanes(board: PlaitBoard, swimlane: PlaitSwimlane, index: number, delta: number) {
    const count = getSwimlaneCount(swimlane);
    if (!Number.isInteger(index) || !Number.isInteger(delta) || index < 0 || index > count || index - delta > count) {
        return;
    }
    if (count + delta === 0) {
        Transforms.removeNode(board, PlaitBoard.findPath(board, swimlane));
        return;
    }
    const { table, dx, dy } = changeLanes(swimlane, index, delta);
    const { moved, removed, groupUpdates } = getSwimlaneContentChanges(board, swimlane, index, Math.max(0, -delta));
    clearSelectedCells(swimlane);
    PlaitHistoryBoard.withNewBatch(board, () => {
        Transforms.setNode(board, table, PlaitBoard.findPath(board, swimlane));
        groupUpdates.forEach(({ element, groupId }) => {
            Transforms.setNode(board, { groupId }, PlaitBoard.findPath(board, element));
        });
        updatePoints(board, moved, dx, dy);
        CoreTransforms.removeElements(board, removed);
    });
}

function changeLanes(swimlane: PlaitSwimlane, index: number, delta: number) {
    const horizontal = PlaitDrawElement.isHorizontalSwimlane(swimlane);
    const rows = [...swimlane.rows];
    const columns = [...swimlane.columns];
    const lanes = horizontal ? rows : columns;
    const title = swimlane.header ? swimlane.cells[0] : undefined;
    let cells = title ? swimlane.cells.slice(1) : [...swimlane.cells];
    let offset = 0;
    if (delta > 0) {
        const refIndex = Math.min(index, lanes.length - 1);
        offset = getCurrentRowOrColumnSize(swimlane, refIndex, horizontal) * delta;
        // 继承相邻行列的固定或自动尺寸，避免其他自动行列重新分配空间。
        const added = Array.from({ length: delta }, () => ({ ...lanes[refIndex], id: idCreator() }));
        lanes.splice(index, 0, ...added);
        added.forEach((lane) => cells.push(...createNewSwimlaneCells(swimlane, lane.id, horizontal ? 'column' : 'row')));
    } else {
        const removed = lanes.splice(index, -delta);
        const ids = new Set(removed.map((lane) => lane.id));
        cells = cells.filter((cell) => !ids.has(horizontal ? cell.rowId : cell.columnId));
        removed.forEach((_, i) => (offset -= getCurrentRowOrColumnSize(swimlane, index + i, horizontal)));
    }
    if (title) {
        cells.unshift({ ...title, rowId: rows[0].id, columnId: columns[0].id });
    }
    const dx = horizontal ? 0 : offset;
    const dy = horizontal ? offset : 0;
    const [start, end] = swimlane.points;
    const points: Point[] = [start, [end[0] + dx, end[1] + dy]];
    return { table: { rows, columns, cells: normalizeTableCellsOrder({ rows, columns, cells }), points }, dx, dy };
}

const createNewSwimlaneCells = (swimlane: PlaitSwimlane, newId: string, type: 'row' | 'column'): PlaitTableCell[] => {
    const cells: PlaitTableCell[] = swimlane[`${type}s`].map((item) => ({
        id: idCreator(),
        rowId: type === 'row' ? item.id : newId,
        columnId: type === 'row' ? newId : item.id
    }));
    if (swimlane.header) {
        cells.shift();
    }
    cells[0] = {
        ...cells[0],
        text: {
            children: [{ text: swimlane.header ? 'Lane' : 'New Swimlane' }],
            align: Alignment.center,
            direction: type === 'row' ? undefined : 'vertical'
        }
    };
    return cells;
};
