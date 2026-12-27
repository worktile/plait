import {
    ACTIVE_STROKE_WIDTH,
    PlaitBoard,
    ROTATE_HANDLE_CLASS_NAME,
    NODE_TO_G,
    RectangleClient,
    createG,
    createPointerEvent,
    deleteTemporaryElements,
    getSelectionRectangle,
    rotateElements,
    rotatePoints,
    setupTestingBoard,
    TestingBoardFixture,
    withOptions,
    withSelection
} from '@plait/core';
import { ArrowLineShapeGenerator } from '../generators/arrow-line.generator';
import { ArrowLineMarkerType, ArrowLineShape, BasicShapes, PlaitArrowLine, PlaitGeometry } from '../interfaces';
import { createArrowLineElement, getArrowLinePoints, getCurvePoints } from '../utils/arrow-line';
import { createGeometryElement } from '../utils/geometry';
import { getRotateHandleRectangle } from '../utils/position/geometry';
import { withDraw } from './with-draw';

describe('draw rotate connected arrow lines', () => {
    let fixture: TestingBoardFixture;

    afterEach(async () => {
        if (fixture) {
            await Promise.resolve();
            deleteTemporaryElements(fixture.board);
            fixture.destroy();
        }
    });

    function createConnectedDiagram(
        shape: ArrowLineShape = ArrowLineShape.straight,
        marker: ArrowLineMarkerType = ArrowLineMarkerType.none
    ) {
        const source = createGeometryElement(
            BasicShapes.rectangle,
            [
                [0, 0],
                [100, 60]
            ],
            ''
        );
        const target = createGeometryElement(
            BasicShapes.rectangle,
            [
                [200, 0],
                [300, 60]
            ],
            ''
        );
        const line = createArrowLineElement(
            shape,
            [
                [100, 30],
                [200, 30]
            ],
            { boundId: source.id, connection: [1, 0.5], marker: ArrowLineMarkerType.none },
            { boundId: target.id, connection: [0, 0.5], marker },
            [],
            { strokeWidth: 2 }
        );
        return { source, target, line };
    }

    it('keeps a bound straight connector attached without double rotation when rotating nodes and line together via rotateElements', () => {
        const { source, target, line } = createConnectedDiagram(ArrowLineShape.straight, ArrowLineMarkerType.none);
        fixture = setupTestingBoard([withOptions, withSelection, withDraw], [source, target, line], {
            selectedElements: [source, target, line],
            withRoughSVG: true
        });
        const { board } = fixture;

        rotateElements(board, [source, target, line], Math.PI / 2);

        const rotatedSource = board.children[0] as PlaitGeometry;
        const rotatedTarget = board.children[1] as PlaitGeometry;
        const rotatedLine = board.children[2] as PlaitArrowLine;
        const g = createG();
        NODE_TO_G.set(rotatedLine, g);
        const generator = new ArrowLineShapeGenerator(board);
        generator.processDrawing(rotatedLine, g);

        expect(rotatedSource.angle!).toBeCloseTo(Math.PI / 2);
        expect(rotatedTarget.angle!).toBeCloseTo(Math.PI / 2);
        expect(rotatedLine.angle || 0).toBe(0);
        expect(generator.g?.getAttribute('transform')).toBeNull();

        const points = getArrowLinePoints(board, rotatedLine);
        expect(points[0][0]).toBeCloseTo(150);
        expect(points[0][1]).toBeCloseTo(-20);
        expect(points[points.length - 1][0]).toBeCloseTo(150);
        expect(points[points.length - 1][1]).toBeCloseTo(80);
        expect(board.isHit(rotatedLine, [150, 0])).toBeTrue();
    });

    it('rotates middle bend points of a bound connector around the selection center', () => {
        const { source, target, line } = createConnectedDiagram(ArrowLineShape.straight, ArrowLineMarkerType.none);
        line.points.splice(1, 0, [150, 10]);
        fixture = setupTestingBoard([withOptions, withSelection, withDraw], [source, target, line], {
            selectedElements: [source, target, line],
            withRoughSVG: true
        });
        const { board } = fixture;

        const selectionCenter = RectangleClient.getCenterPoint(getSelectionRectangle(board, [source, target, line]));
        const expectedBend = rotatePoints([150, 10], selectionCenter, Math.PI / 2);
        rotateElements(board, [source, target, line], Math.PI / 2);

        const rotatedLine = board.children[2] as PlaitArrowLine;
        expect(rotatedLine.angle || 0).toBe(0);
        const points = getArrowLinePoints(board, rotatedLine);
        expect(points[1][0]).toBeCloseTo(expectedBend[0]);
        expect(points[1][1]).toBeCloseTo(expectedBend[1]);
    });

    it('applies marker offset along the rotated normal instead of rotating it twice', () => {
        const { source, target, line } = createConnectedDiagram(ArrowLineShape.straight, ArrowLineMarkerType.arrow);
        fixture = setupTestingBoard([withOptions, withSelection, withDraw], [source, target, line], {
            selectedElements: [source, target, line],
            withRoughSVG: true
        });
        const { board } = fixture;

        rotateElements(board, [source, target, line], Math.PI / 2);

        const rotatedLine = board.children[2] as PlaitArrowLine;
        const points = getArrowLinePoints(board, rotatedLine);
        expect(points[points.length - 1][0]).toBeCloseTo(150);
        expect(points[points.length - 1][1]).toBeCloseTo(78);
    });

    it('rotates curve tangent vectors when connected nodes rotate', () => {
        const { source, target, line } = createConnectedDiagram(ArrowLineShape.curve, ArrowLineMarkerType.none);
        fixture = setupTestingBoard([withOptions, withSelection, withDraw], [source, target, line], {
            selectedElements: [source, target, line],
            withRoughSVG: true
        });
        const { board } = fixture;

        rotateElements(board, [source, target, line], Math.PI / 2);

        const rotatedLine = board.children[2] as PlaitArrowLine;
        const curvePoints = getCurvePoints(board, rotatedLine);
        expect(curvePoints.every((point) => Math.abs(point[0] - 150) < 1e-4)).toBeTrue();
    });

    it('keeps a bound elbow connector aligned when rotating nodes and line together', () => {
        const { source, target, line } = createConnectedDiagram(ArrowLineShape.elbow, ArrowLineMarkerType.arrow);
        fixture = setupTestingBoard([withOptions, withSelection, withDraw], [source, target, line], {
            selectedElements: [source, target, line],
            withRoughSVG: true
        });
        const { board } = fixture;

        rotateElements(board, [source, target, line], Math.PI / 2);

        const rotatedLine = board.children[2] as PlaitArrowLine;
        expect(rotatedLine.angle || 0).toBe(0);
        const points = getArrowLinePoints(board, rotatedLine);
        expect(points[0][0]).toBeCloseTo(150);
        expect(points[0][1]).toBeCloseTo(-20);
        expect(points[points.length - 1][0]).toBeCloseTo(150);
        expect(points[points.length - 1][1]).toBeCloseTo(78);
    });

    it('clears a stale non-zero angle on a bound arrow line during rotation', () => {
        const { source, target, line } = createConnectedDiagram(ArrowLineShape.straight, ArrowLineMarkerType.none);
        line.angle = Math.PI / 2;
        fixture = setupTestingBoard([withOptions, withSelection, withDraw], [source, target, line], {
            selectedElements: [source, target, line],
            withRoughSVG: true
        });
        const { board } = fixture;

        rotateElements(board, [source, target, line], Math.PI / 2);

        const rotatedLine = board.children[2] as PlaitArrowLine;
        expect(rotatedLine.angle).toBe(0);
    });

    it('shows the rotate handle and keeps the connector attached when dragging the rotate handle for nodes and their bound line', async () => {
        const { source, target, line } = createConnectedDiagram(ArrowLineShape.straight, ArrowLineMarkerType.arrow);
        fixture = setupTestingBoard([withOptions, withSelection, withDraw], [source, target, line], {
            selectedElements: [source, target, line],
            withRoughSVG: true
        });
        const { board } = fixture;
        board.afterChange();

        const handle = PlaitBoard.getActiveHost(board).querySelector(`.${ROTATE_HANDLE_CLASS_NAME}`);
        expect(handle).not.toBeNull();

        const rect = getSelectionRectangle(board, [source, target, line]);
        const start = RectangleClient.getCenterPoint(getRotateHandleRectangle(rect));
        const end = rotatePoints(start, RectangleClient.getCenterPoint(rect), Math.PI / 2);
        board.pointerDown(createPointerEvent('pointerdown', ...start));
        board.pointerMove(createPointerEvent('pointermove', ...end, undefined, undefined, { isPrimary: true, shiftKey: true }));
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        const up = createPointerEvent('pointerup', ...end);
        board.pointerUp(up);
        board.globalPointerUp(up);

        const rotatedSource = board.children[0] as PlaitGeometry;
        const rotatedTarget = board.children[1] as PlaitGeometry;
        const rotatedLine = board.children[2] as PlaitArrowLine;
        expect(rotatedSource.angle!).toBeCloseTo(Math.PI / 2);
        expect(rotatedTarget.angle!).toBeCloseTo(Math.PI / 2);
        expect(rotatedLine.angle || 0).toBe(0);

        const points = getArrowLinePoints(board, rotatedLine);
        expect(points[0][0]).toBeCloseTo(150);
        expect(points[0][1]).toBeCloseTo(-20);
        expect(points[points.length - 1][0]).toBeCloseTo(150);
        expect(points[points.length - 1][1]).toBeCloseTo(78);
    });

    it('hides the rotate handle when a selected arrow line is alone or misses a bound endpoint', () => {
        const { source, target, line } = createConnectedDiagram(ArrowLineShape.straight, ArrowLineMarkerType.none);
        fixture = setupTestingBoard([withOptions, withSelection, withDraw], [source, target, line], {
            selectedElements: [source, line],
            withRoughSVG: true
        });
        fixture.board.afterChange();
        expect(PlaitBoard.getActiveHost(fixture.board).querySelector(`.${ROTATE_HANDLE_CLASS_NAME}`)).toBeNull();
        fixture.destroy();

        const alone = createConnectedDiagram(ArrowLineShape.straight, ArrowLineMarkerType.none);
        fixture = setupTestingBoard([withOptions, withSelection, withDraw], [alone.source, alone.target, alone.line], {
            selectedElements: [alone.line],
            withRoughSVG: true
        });
        fixture.board.afterChange();
        expect(PlaitBoard.getActiveHost(fixture.board).querySelector(`.${ROTATE_HANDLE_CLASS_NAME}`)).toBeNull();
    });

    it('keeps a single-bound connector attached when rotating the bound node and line together', () => {
        const source = createGeometryElement(
            BasicShapes.rectangle,
            [
                [0, 0],
                [100, 60]
            ],
            ''
        );
        const line = createArrowLineElement(
            ArrowLineShape.straight,
            [
                [100, 30],
                [200, 30]
            ],
            { boundId: source.id, connection: [1, 0.5], marker: ArrowLineMarkerType.none },
            { marker: ArrowLineMarkerType.none },
            [],
            { strokeWidth: 2 }
        );
        fixture = setupTestingBoard([withOptions, withSelection, withDraw], [source, line], {
            selectedElements: [source, line],
            withRoughSVG: true
        });
        const { board } = fixture;

        const selectionCenter = RectangleClient.getCenterPoint(getSelectionRectangle(board, [source, line]));
        const expectedSourceEnd = rotatePoints([100, 30], selectionCenter, Math.PI / 2);
        const expectedFreeEnd = rotatePoints([200, 30], selectionCenter, Math.PI / 2);
        rotateElements(board, [source, line], Math.PI / 2);

        const rotatedLine = board.children[1] as PlaitArrowLine;
        expect(rotatedLine.angle || 0).toBe(0);
        const points = getArrowLinePoints(board, rotatedLine);
        expect(points[0][0]).toBeCloseTo(expectedSourceEnd[0]);
        expect(points[0][1]).toBeCloseTo(expectedSourceEnd[1]);
        expect(points[points.length - 1][0]).toBeCloseTo(expectedFreeEnd[0]);
        expect(points[points.length - 1][1]).toBeCloseTo(expectedFreeEnd[1]);
    });

    it('keeps a stable rotation pivot and selection box across multiple drag frames for top-connected nodes', async () => {
        const source = createGeometryElement(
            BasicShapes.rectangle,
            [
                [0, 0],
                [100, 60]
            ],
            ''
        );
        const target = createGeometryElement(
            BasicShapes.rectangle,
            [
                [200, 0],
                [300, 60]
            ],
            ''
        );
        const line = createArrowLineElement(
            ArrowLineShape.straight,
            [
                [50, 0],
                [250, 0]
            ],
            { boundId: source.id, connection: [0.5, 0], marker: ArrowLineMarkerType.none },
            { boundId: target.id, connection: [0.5, 0], marker: ArrowLineMarkerType.none },
            [],
            { strokeWidth: 2 }
        );
        fixture = setupTestingBoard([withOptions, withSelection, withDraw], [source, target, line], {
            selectedElements: [source, target, line],
            withRoughSVG: true
        });
        const { board } = fixture;
        board.afterChange();

        const rect = getSelectionRectangle(board, [source, target, line]);
        const center = RectangleClient.getCenterPoint(rect);
        const start = RectangleClient.getCenterPoint(getRotateHandleRectangle(rect));
        const end45 = rotatePoints(start, center, Math.PI / 4);
        const end90 = rotatePoints(start, center, Math.PI / 2);

        board.pointerDown(createPointerEvent('pointerdown', ...start));
        board.pointerMove(createPointerEvent('pointermove', ...end45, undefined, undefined, { isPrimary: true, shiftKey: true }));
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        await Promise.resolve();

        const rectSpy = spyOn(PlaitBoard.getRoughSVG(board), 'rectangle').and.callThrough();
        board.drawSelectionRectangle();
        expect(rectSpy).toHaveBeenCalledTimes(1);
        const [, , selectionWidth, selectionHeight] = rectSpy.calls.mostRecent().args;
        expect(selectionWidth).toBeCloseTo(rect.width + ACTIVE_STROKE_WIDTH);
        expect(selectionHeight).toBeCloseTo(rect.height + ACTIVE_STROKE_WIDTH);

        board.pointerMove(createPointerEvent('pointermove', ...end90, undefined, undefined, { isPrimary: true, shiftKey: true }));
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        await Promise.resolve();
        const up = createPointerEvent('pointerup', ...end90);
        board.pointerUp(up);
        board.globalPointerUp(up);

        const rotatedSource = board.children[0] as PlaitGeometry;
        const rotatedTarget = board.children[1] as PlaitGeometry;
        const rotatedLine = board.children[2] as PlaitArrowLine;
        const rotatedSourceCenter = RectangleClient.getCenterPoint(RectangleClient.getRectangleByPoints(rotatedSource.points));
        const rotatedTargetCenter = RectangleClient.getCenterPoint(RectangleClient.getRectangleByPoints(rotatedTarget.points));
        expect(rotatedSourceCenter[0]).toBeCloseTo(150);
        expect(rotatedSourceCenter[1]).toBeCloseTo(-70);
        expect(rotatedTargetCenter[0]).toBeCloseTo(150);
        expect(rotatedTargetCenter[1]).toBeCloseTo(130);
        expect(rotatedSource.angle!).toBeCloseTo(Math.PI / 2);
        expect(rotatedTarget.angle!).toBeCloseTo(Math.PI / 2);
        expect(rotatedLine.angle || 0).toBe(0);

        const points = getArrowLinePoints(board, rotatedLine);
        expect(points[0][0]).toBeCloseTo(180);
        expect(points[0][1]).toBeCloseTo(-70);
        expect(points[points.length - 1][0]).toBeCloseTo(180);
        expect(points[points.length - 1][1]).toBeCloseTo(130);
    });

    it('keeps a stable rotation pivot across multiple drag frames for a single-bound connector', async () => {
        const source = createGeometryElement(
            BasicShapes.rectangle,
            [
                [0, 0],
                [100, 60]
            ],
            ''
        );
        const line = createArrowLineElement(
            ArrowLineShape.straight,
            [
                [100, 30],
                [300, 30]
            ],
            { boundId: source.id, connection: [1, 0.5], marker: ArrowLineMarkerType.none },
            { marker: ArrowLineMarkerType.none },
            [],
            { strokeWidth: 2 }
        );
        fixture = setupTestingBoard([withOptions, withSelection, withDraw], [source, line], {
            selectedElements: [source, line],
            withRoughSVG: true
        });
        const { board } = fixture;
        board.afterChange();

        const rect = getSelectionRectangle(board, [source, line]);
        const center = RectangleClient.getCenterPoint(rect);
        const start = RectangleClient.getCenterPoint(getRotateHandleRectangle(rect));
        const end90 = rotatePoints(start, center, Math.PI / 2);
        const end180 = rotatePoints(start, center, Math.PI);

        board.pointerDown(createPointerEvent('pointerdown', ...start));
        board.pointerMove(createPointerEvent('pointermove', ...end90, undefined, undefined, { isPrimary: true, shiftKey: true }));
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        await Promise.resolve();

        board.pointerMove(createPointerEvent('pointermove', ...end180, undefined, undefined, { isPrimary: true, shiftKey: true }));
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        await Promise.resolve();
        const up = createPointerEvent('pointerup', ...end180);
        board.pointerUp(up);
        board.globalPointerUp(up);

        const rotatedSource = board.children[0] as PlaitGeometry;
        const rotatedLine = board.children[1] as PlaitArrowLine;
        const rotatedSourceCenter = RectangleClient.getCenterPoint(RectangleClient.getRectangleByPoints(rotatedSource.points));
        expect(rotatedSourceCenter[0]).toBeCloseTo(250);
        expect(rotatedSourceCenter[1]).toBeCloseTo(30);
        expect(rotatedSource.angle!).toBeCloseTo(Math.PI);
        expect(rotatedLine.angle || 0).toBe(0);

        const points = getArrowLinePoints(board, rotatedLine);
        expect(points[0][0]).toBeCloseTo(200);
        expect(points[0][1]).toBeCloseTo(30);
        expect(points[points.length - 1][0]).toBeCloseTo(0);
        expect(points[points.length - 1][1]).toBeCloseTo(30);
    });
});
