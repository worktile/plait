import { Point, RectangleClient, TestingBoardFixture, setupTestingBoard, withHistory, deleteFragment } from '@plait/core';
import { withDraw } from '../plugins/with-draw';
import { ArrowLineMarkerType, ArrowLineShape, BasicShapes, PlaitSwimlane, SwimlaneDrawSymbols } from '../interfaces';
import { createGeometryElement } from '../utils/geometry';
import { createArrowLineElement, getArrowLinePoints } from '../utils/arrow-line';
import { getCellsWithPoints } from '../utils/table';
import { setSelectedCells } from '../utils/table-selected';
import { createDefaultSwimlane, getSelectedSwimlaneIndex, getSwimlaneCells } from '../utils/swimlane';
import { SwimlaneHandleGenerator } from '../generators/swimlane-handle.generator';
import { getRotateHandleRectangle } from '../utils/position/geometry';
import { setTableFill } from './table';
import { addSwimlaneColumn, addSwimlaneRow, removeSwimlaneColumn, removeSwimlaneRow, updateSwimlaneCount } from './swimlane';

describe('swimlane transforms', () => {
    let fixture: TestingBoardFixture | null = null;

    afterEach(() => {
        fixture?.destroy();
    });

    const expectCellsInRowMajorOrder = (swimlane: PlaitSwimlane) => {
        const expectedPositions = swimlane.rows.flatMap((row) =>
            swimlane.columns.map((column) => ({ rowId: row.id, columnId: column.id }))
        );
        expect(swimlane.cells.map(({ rowId, columnId }) => ({ rowId, columnId }))).toEqual(expectedPositions);
    };

    it('should keep cells ordered after adding a row in the middle', () => {
        const swimlane = createDefaultSwimlane(SwimlaneDrawSymbols.swimlaneHorizontal, [
            [0, 0],
            [600, 300]
        ]);
        fixture = setupTestingBoard([withDraw], [swimlane]);
        addSwimlaneRow(fixture.board, swimlane, 1);
        expectCellsInRowMajorOrder(fixture.board.children[0] as PlaitSwimlane);
    });

    it('should keep cells ordered after adding a column in the middle', () => {
        const swimlane = createDefaultSwimlane(SwimlaneDrawSymbols.swimlaneVertical, [
            [0, 0],
            [600, 300]
        ]);
        fixture = setupTestingBoard([withDraw], [swimlane]);
        addSwimlaneColumn(fixture.board, swimlane, 1);
        expectCellsInRowMajorOrder(fixture.board.children[0] as PlaitSwimlane);
    });

    const shape = (x: number, y: number) =>
        createGeometryElement(
            BasicShapes.rectangle,
            [
                [x - 15, y - 15],
                [x + 15, y + 15]
            ],
            ''
        );
    const line = (start: Point, end: Point, from?: string, to?: string) =>
        createArrowLineElement(
            ArrowLineShape.straight,
            [start, end],
            { boundId: from, connection: [0.5, 1], marker: ArrowLineMarkerType.none },
            { boundId: to, connection: [0.5, 0], marker: ArrowLineMarkerType.none }
        );

    for (const horizontal of [true, false]) {
        const symbol = horizontal ? SwimlaneDrawSymbols.swimlaneHorizontalWithHeader : SwimlaneDrawSymbols.swimlaneVerticalWithHeader;
        const insert = horizontal ? addSwimlaneRow : addSwimlaneColumn;
        const remove = horizontal ? removeSwimlaneRow : removeSwimlaneColumn;

        it('selects the lane by its title and keeps the merged title separate for ' + symbol, () => {
            const sw = createDefaultSwimlane(symbol, [
                [0, 0],
                [600, 600]
            ]);
            const [header, title] = sw.cells;
            setSelectedCells(sw, getSwimlaneCells(sw, header));
            expect(getSelectedSwimlaneIndex(sw)).toBe(-1);
            const lane = getSwimlaneCells(sw, title);
            expect(lane).toEqual([title, sw.cells[4]]);
            setSelectedCells(sw, lane);
            expect(getSelectedSwimlaneIndex(sw)).toBe(0);
        });

        it('preserves the merged title when changing the first lane of ' + symbol, () => {
            const sw = createDefaultSwimlane(symbol, [
                [0, 0],
                [600, 600]
            ]);
            sw.cells[0].fill = '#ffee00';
            const title = sw.cells[0];
            fixture = setupTestingBoard([withDraw], [sw]);
            const board = fixture.board;
            remove(board, sw, 0);
            const next = board.children[0] as PlaitSwimlane;
            expect(next.points[1]).toEqual(horizontal ? [600, 400] : [400, 600]);
            expect(next.cells[0]).toEqual({ ...title, rowId: next.rows[0].id, columnId: next.columns[0].id });
            expect(getCellsWithPoints(board, next)[0].points[1]).toEqual(horizontal ? [42, 400] : [400, 42]);
            insert(board, next, 0);
            const result = board.children[0] as PlaitSwimlane;
            expect(result.cells[0]).toEqual({ ...title, rowId: result.rows[0].id, columnId: result.columns[0].id });
            expect(result.points).toEqual(sw.points);
        });
    }

    it('uses the center inside the body and shifts the entire group when inserting a fixed-width column', () => {
        const sw = createDefaultSwimlane(SwimlaneDrawSymbols.swimlaneVerticalWithHeader, [
            [0, 0],
            [600, 600]
        ]);
        sw.columns[1].width = 160;
        const left = shape(215, 130),
            right = shape(225, 130),
            outside = shape(300, 605),
            label = shape(300, 60);
        const group = { type: 'group', id: 'group' };
        const a = { ...shape(210, 300), groupId: group.id },
            b = { ...shape(290, 300), groupId: group.id };
        fixture = setupTestingBoard([withDraw], [sw, left, right, outside, label, group, a, b]);
        const board = fixture.board;
        addSwimlaneColumn(board, sw, 1);
        expect(board.children[1]).toEqual(left);
        expect(board.children[2].points).toEqual(shape(385, 130).points);
        expect(board.children[3]).toEqual(outside);
        expect(board.children[4]).toEqual(label);
        expect(board.children[6].points).toEqual(shape(370, 300).points);
        expect(board.children[7].points).toEqual(shape(450, 300).points);
        expect(
            getCellsWithPoints(board, board.children[0] as PlaitSwimlane).find((cell) => cell.columnId === sw.columns[1].id)!.points[0][0]
        ).toBe(380);
    });

    it('removes incident lines, shortens crossing lines and translates manual bends in one undo step', () => {
        const sw = createDefaultSwimlane(SwimlaneDrawSymbols.swimlaneHorizontal, [
            [0, 0],
            [600, 600]
        ]);
        const a = shape(120, 100),
            b = shape(230, 300),
            c = shape(120, 500),
            d = shape(360, 500);
        const ab = line([120, 115], [230, 285], a.id, b.id);
        const bc = line([230, 315], [120, 485], b.id, c.id);
        const ac = line([120, 115], [120, 485], a.id, c.id);
        const cd = line([120, 515], [360, 485], c.id, d.id);
        cd.shape = ArrowLineShape.elbow;
        cd.points.splice(1, 0, [120, 550], [360, 550]);
        const half = line([230, 315], [550, 500], b.id);
        const free = line([400, 310], [460, 350]);
        const crossing = line([540, 100], [540, 500]);
        const children = [a, ab, b, sw, c, d, bc, ac, cd, half, free, crossing];
        fixture = setupTestingBoard([withHistory, withDraw], children);
        const board = fixture.board;
        removeSwimlaneRow(board, sw, 1);
        expect(board.children.map((e) => e.id)).toEqual([a, sw, c, d, ac, cd, crossing].map((e) => e.id));
        expect(getArrowLinePoints(board, ac)).toEqual([
            [120, 115],
            [120, 285]
        ]);
        expect(board.children[5].points).toEqual([
            [120, 315],
            [120, 350],
            [360, 350],
            [360, 285]
        ]);
        expect(board.children[6]).toEqual(crossing);
        board.undo();
        expect(board.children).toEqual(children);
        board.redo();
        expect(board.children.length).toBe(7);
    });

    it('moves free lines across jointly shifted lanes but leaves free ends in unshifted lanes alone', () => {
        const sw = createDefaultSwimlane(SwimlaneDrawSymbols.swimlaneHorizontal, [
            [0, 0],
            [600, 600]
        ]);
        const a = shape(120, 300);
        const inside = line([120, 315], [180, 360], a.id);
        const shiftedCross = line([120, 315], [180, 450], a.id);
        const unshiftedCross = line([120, 285], [180, 100], a.id);
        const free = line([120, 300], [180, 450]);
        const crossing = line([120, 100], [180, 500]);
        fixture = setupTestingBoard([withDraw], [sw, a, inside, shiftedCross, unshiftedCross, free, crossing]);
        const board = fixture.board;
        addSwimlaneRow(board, sw, 1);
        expect(board.children[2].points).toEqual([
            [120, 515],
            [180, 560]
        ]);
        expect(board.children[3].points).toEqual([
            [120, 515],
            [180, 650]
        ]);
        expect(getArrowLinePoints(board, unshiftedCross)).toEqual([
            [120, 515],
            [180, 100]
        ]);
        expect(board.children[5].points).toEqual([
            [120, 500],
            [180, 650]
        ]);
        expect(board.children[6]).toEqual(crossing);
    });

    it('only fills the title cell when a swimlane lane is selected', () => {
        const sw = createDefaultSwimlane(SwimlaneDrawSymbols.swimlaneHorizontalWithHeader, [
            [0, 0],
            [600, 600]
        ]);
        fixture = setupTestingBoard([withDraw], [sw], { selectedElements: [sw] });
        const board = fixture.board;
        const lane = getSwimlaneCells(sw, sw.cells[1]);
        setSelectedCells(sw, lane);
        setTableFill(board, sw, '#ffee00', [0]);
        const next = board.children[0] as PlaitSwimlane;
        expect(next.cells.find((cell) => cell.id === lane[0].id)?.fill).toBe('#ffee00');
        expect(next.cells.find((cell) => cell.id === lane[1].id)?.fill).toBeUndefined();
    });

    it('prunes single-member group when removing an incident line and skips shifting cross-lane grouped lines', () => {
        const sw = createDefaultSwimlane(SwimlaneDrawSymbols.swimlaneHorizontal, [
            [0, 0],
            [600, 600]
        ]);
        const a = shape(120, 100),
            b = shape(230, 300),
            c = shape(230, 500);
        const group = { type: 'group', id: 'group-1' };
        const groupedC = { ...c, groupId: group.id };
        const bc = { ...line([230, 315], [230, 485], b.id, c.id), groupId: group.id };
        const children = [sw, a, b, group, groupedC, bc];
        fixture = setupTestingBoard([withHistory, withDraw], children);
        const board = fixture.board;
        removeSwimlaneRow(board, sw, 1);
        expect(board.children.map((e) => e.id)).toEqual([sw.id, a.id, c.id]);
        expect(board.children[2].groupId).toBeUndefined();
        board.undo();
        expect(board.children).toEqual(children);

        const group2 = { type: 'group', id: 'group-2' };
        const groupedC2 = { ...shape(230, 500), groupId: group2.id };
        const ac = { ...line([120, 115], [230, 485], a.id, groupedC2.id), groupId: group2.id };
        ac.shape = ArrowLineShape.elbow;
        ac.points.splice(1, 0, [120, 260], [230, 260]);
        fixture.destroy();
        fixture = setupTestingBoard([withDraw], [sw, a, group2, groupedC2, ac]);
        addSwimlaneRow(fixture.board, sw, 1);
        expect(fixture.board.children[3].points).toEqual(shape(230, 700).points);
        expect(fixture.board.children[4].points).toEqual(ac.points);
    });

    it('keeps horizontal bottom insert handle clear of the rotate handle', () => {
        const sw = createDefaultSwimlane(SwimlaneDrawSymbols.swimlaneHorizontal, [
            [0, 0],
            [600, 600]
        ]);
        fixture = setupTestingBoard([withDraw], [sw], { selectedElements: [sw] });
        const generator = new SwimlaneHandleGenerator(fixture.board);
        generator.draw(sw);
        const bottom = generator.handles[generator.handles.length - 1];
        const rotate = getRotateHandleRectangle(RectangleClient.getRectangleByPoints(sw.points));
        expect(RectangleClient.isHit(bottom.button, rotate)).toBeFalse();
        expect(RectangleClient.isHit(bottom.hoverArea, rotate)).toBeFalse();
    });

    it('only deletes the selected lane, deletes the whole swimlane on the last lane, and preserves content when setting the count', () => {
        const sw = createDefaultSwimlane(SwimlaneDrawSymbols.swimlaneHorizontalWithHeader, [
            [0, 0],
            [600, 600]
        ]);
        const a = shape(120, 300),
            b = shape(240, 500);
        fixture = setupTestingBoard([withDraw], [sw, a, b], { selectedElements: [sw] });
        const board = fixture.board;
        setSelectedCells(sw, getSwimlaneCells(sw, sw.cells[2]));
        deleteFragment(board);
        const next = board.children[0] as PlaitSwimlane;
        expect(next.rows.length).toBe(2);
        expect(board.children.length).toBe(2);
        expect(board.children[1].id).toBe(b.id);
        updateSwimlaneCount(board, next, 1);
        const last = board.children[0] as PlaitSwimlane;
        expect(last.rows.length).toBe(1);
        expect(board.children[1].points).toEqual(shape(240, 300).points);
        setSelectedCells(last, getSwimlaneCells(last, last.cells[1]));
        deleteFragment(board);
        expect(board.children.map((e) => e.id)).toEqual([b.id]);
    });
});
