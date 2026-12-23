import { fakeAsync, tick } from '@angular/core/testing';
import { withGroup } from '@plait/common';
import {
    BoardTransforms,
    ELEMENT_TO_REF,
    NODE_TO_G,
    NODE_TO_CONTAINER_G,
    PlaitBoard,
    PlaitElement,
    Point,
    IS_APPLE,
    TestingBoardFixture,
    WritableClipboardOperationType,
    cacheSelectedElements,
    createG,
    createPointerEvent,
    deleteFragment,
    getBoundingRectangleByElements,
    getHitSelectedElements,
    getSelectedElements,
    getSelectedTargetElements,
    setupTestingBoard,
    toImage,
    toSvgData,
    withHistory,
    withMoving,
    withOptions,
    withRelatedFragment,
    withSelection
} from '@plait/core';
import { ArrowLineMarkerType, ArrowLineShape, BasicShapes, PlaitSwimlane, SwimlaneDrawSymbols, VectorLineShape } from '../interfaces';
import { createArrowLineElement, getArrowLinePoints } from '../utils/arrow-line';
import { createGeometryElement } from '../utils/geometry';
import { createDefaultSwimlane } from '../utils/swimlane';
import { getCellsWithPoints, resizeTable } from '../utils/table';
import { createVectorLineElement } from '../utils/vector-line';
import { withDraw } from './with-draw';

describe('swimlane interactions', () => {
    let fixture: TestingBoardFixture;
    let sw: PlaitSwimlane;
    const shape = (x: number, y: number) =>
        createGeometryElement(
            BasicShapes.rectangle,
            [
                [x - 10, y - 10],
                [x + 10, y + 10]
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

    beforeEach(() => {
        sw = createDefaultSwimlane(SwimlaneDrawSymbols.swimlaneHorizontalWithHeader, [
            [0, 0],
            [600, 300]
        ]);
    });

    const setup = (children: PlaitElement[], selectedElements: PlaitElement[] = [sw]) => {
        fixture = setupTestingBoard(
            [withOptions, withMoving, withSelection, withHistory, withRelatedFragment, withDraw, withGroup],
            children,
            {
                selectedElements,
                withRoughSVG: true
            }
        );
        NODE_TO_CONTAINER_G.set(sw, createG());
        ELEMENT_TO_REF.set(sw, { getGenerator: () => ({ recoverAutoCompleteG: () => {} }) });
        for (const group of children.filter((element) => element.type === 'group')) {
            NODE_TO_G.set(group, createG());
            ELEMENT_TO_REF.set(group, { getGenerator: () => ({ processDrawing: () => {} }) });
        }
        return fixture.board;
    };

    afterEach(() => {
        NODE_TO_CONTAINER_G.delete(sw);
        ELEMENT_TO_REF.delete(sw);
        fixture?.board.children
            .filter((element) => element.type === 'group')
            .forEach((group) => {
                NODE_TO_G.delete(group);
                ELEMENT_TO_REF.delete(group);
            });
        fixture?.destroy();
    });

    const drag = (from: Point, to: Point, modifiers: Pick<PointerEventInit, 'altKey' | 'shiftKey'> = {}) => {
        const { board } = fixture;
        const options = { isPrimary: true, ...modifiers };
        board.pointerDown(createPointerEvent('pointerdown', ...from, undefined, undefined, options));
        board.pointerMove(createPointerEvent('pointermove', ...to, undefined, undefined, options));
        tick(16);
        const up = createPointerEvent('pointerup', ...to, undefined, undefined, options);
        board.pointerUp(up);
        board.globalPointerUp(up);
    };

    const nudge = (shiftKey = false) => {
        const { board } = fixture;
        const options = { key: 'ArrowRight', shiftKey };
        board.keyDown(new KeyboardEvent('keydown', options));
        tick(16);
        board.keyUp(new KeyboardEvent('keyup', options));
    };

    it('drags an unselected swimlane from the initial snapshot without snapping to its contents and undoes in one step', fakeAsync(() => {
        const inside = shape(331, 171);
        const children = [sw, inside, shape(63, 120), shape(700, 100)];
        const board = setup(children, []);
        board.pointerDown(createPointerEvent('pointerdown', 20, 120));
        board.pointerMove(createPointerEvent('pointermove', 50, 140));
        tick(16);
        expect(board.children[0].points).toEqual([
            [30, 20],
            [630, 320]
        ]);
        board.pointerMove(createPointerEvent('pointermove', 80, 160));
        tick(16);
        board.globalPointerUp(createPointerEvent('pointerup', 80, 160));
        expect(board.children[1].points).toEqual(shape(391, 211).points);
        expect(board.children.slice(2)).toEqual(children.slice(2));
        expect(board.history.undos.length).toBe(1);
        board.undo();
        expect(board.children).toEqual(children);
    }));

    it('nudges only centers in the half-open body and leaves the actual selection unchanged', fakeAsync(() => {
        const children = [sw, shape(84, 0), shape(83, 100), shape(600, 200), shape(200, 300)];
        const board = setup(children);
        nudge();
        expect(board.children.slice(2)).toEqual(children.slice(2));
        nudge(true);
        expect(board.children[0].points![0]).toEqual([11, 0]);
        expect(board.children[1].points).toEqual(shape(95, 0).points);
        // The first nudge brought the right-edge shape inside the body.
        expect(board.children[3].points).toEqual(shape(610, 200).points);
        expect(getSelectedElements(board)).toEqual([board.children[0]]);
    }));

    it('undoes an arrow-key nudge of the swimlane, shapes and connector in a single step', fakeAsync(() => {
        const a = shape(200, 100),
            b = shape(300, 200);
        const connector = line([200, 110], [300, 190], a.id, b.id);
        const children = [sw, a, b, connector];
        const board = setup(children);
        nudge();
        expect(board.children[0].points![0]).toEqual([1, 0]);
        expect(board.children[1].points).toEqual(shape(201, 100).points);
        expect(board.children[3].points).toEqual([
            [201, 110],
            [301, 190]
        ]);
        expect(board.history.undos.length).toBe(1);
        board.undo();
        expect(board.children).toEqual(children);
    }));

    it('moves a marquee-selected shape once even if it also belongs to the swimlane body', fakeAsync(() => {
        const a = shape(250, 150);
        const board = setup([sw, a, shape(400, 150)], []);
        drag([-30, -30], [300, 190]);
        tick(16);
        expect(getSelectedElements(board)).toEqual([sw, a]);
        drag([20, 120], [50, 160]);
        expect(board.children[1].points).toEqual(shape(280, 190).points);
        expect(board.children[2].points).toEqual(shape(430, 190).points);
        expect(board.history.undos[0].length).toBe(3);
    }));

    it('moves nested groups by their combined center and skips groups containing swimlanes', fakeAsync(() => {
        const group = { id: 'root', type: 'group' };
        const nested = { id: 'child', type: 'group', groupId: group.id };
        const a = { ...shape(400, 120), groupId: group.id };
        const b = { ...shape(650, 120), groupId: nested.id };
        const other = createDefaultSwimlane(SwimlaneDrawSymbols.swimlaneVertical, [
            [100, 80],
            [400, 280]
        ]);
        const ownGroup = { id: 'own', type: 'group' };
        sw.groupId = ownGroup.id;
        const sibling = { ...shape(330, 170), groupId: ownGroup.id };
        const board = setup([sw, group, nested, a, b, other, ownGroup, sibling]);
        nudge();
        expect(board.children[3].points).toEqual(shape(401, 120).points);
        expect(board.children[4].points).toEqual(shape(651, 120).points);
        expect(board.children.slice(5)).toEqual([other, ownGroup, sibling]);
    }));

    for (const action of ['drag', 'nudge', 'direct']) {
        it(`moves connectors grouped with their swimlane after Ctrl+G on ${action}`, fakeAsync(() => {
            const a = shape(200, 100),
                b = shape(400, 200),
                external = shape(810, 100);
            const internal = line([200, 110], [400, 190], a.id, b.id);
            internal.points.splice(1, 0, [320, 90]);
            const half = line([200, 110], [370, 180], a.id);
            const outside = line([810, 110], [380, 180], external.id);
            const selected = [sw, internal, half, outside];
            const board = setup([...selected, a, b, external], selected);
            board.keyDown(new KeyboardEvent('keydown', { key: 'g', ctrlKey: !IS_APPLE, metaKey: IS_APPLE }));
            const grouped = board.children;
            const group = grouped[grouped.length - 1];
            expect(group.type).toBe('group');
            NODE_TO_G.set(group, createG());
            ELEMENT_TO_REF.set(group, { getGenerator: () => ({ processDrawing: () => {} }) });
            NODE_TO_CONTAINER_G.set(grouped[0], createG());
            ELEMENT_TO_REF.set(grouped[0], { getGenerator: () => ({ recoverAutoCompleteG: () => {} }) });
            tick();
            if (action === 'direct') {
                cacheSelectedElements(board, []);
            }
            if (action === 'nudge') {
                nudge(true);
            } else {
                drag([20, 120], [30, 120]);
            }
            expect(getArrowLinePoints(board, board.children[1] as typeof internal)).toEqual([
                [210, 110],
                [330, 90],
                [410, 190]
            ]);
            expect(getArrowLinePoints(board, board.children[2] as typeof half)).toEqual([
                [210, 110],
                [380, 180]
            ]);
            expect(getArrowLinePoints(board, board.children[3] as typeof outside)).toEqual([
                [810, 110],
                [390, 180]
            ]);
            expect(board.children[6]).toEqual(external);
            board.undo();
            expect(board.children).toEqual(grouped);
        }));
    }

    for (const action of ['drag', 'nudge', 'swimlane only']) {
        it(`moves the bend of an outside group only when selected with the swimlane (${action})`, fakeAsync(() => {
            const a = shape(200, 250);
            const b = shape(400, 260);
            const connector = line([200, 260], [400, 250], a.id, b.id);
            connector.points.splice(1, 0, [320, 220]);
            const label = createGeometryElement(
                BasicShapes.rectangle,
                [
                    [280, 380],
                    [360, 400]
                ],
                ''
            );
            const board = setup([sw, a, b, connector, label], []);
            for (const element of [connector, label]) {
                NODE_TO_CONTAINER_G.set(element, createG());
                ELEMENT_TO_REF.set(element, { getTextManages: () => [], getGenerator: () => ({ recoverAutoCompleteG: () => {} }) });
            }
            const click = (x: number, y: number, shiftKey = false) => {
                const options = { isPrimary: true, shiftKey };
                board.pointerDown(createPointerEvent('pointerdown', x, y, undefined, undefined, options));
                const up = createPointerEvent('pointerup', x, y, undefined, undefined, options);
                board.pointerUp(up);
                board.globalPointerUp(up);
                tick(16);
            };

            click(320, 220);
            expect(getSelectedElements(board)).toEqual([connector]);
            click(280, 390, true);
            expect(getSelectedElements(board)).toEqual([connector, label]);
            board.keyDown(new KeyboardEvent('keydown', { key: 'g', ctrlKey: !IS_APPLE, metaKey: IS_APPLE }));
            const group = board.children[5];
            expect(group.type).toBe('group');
            NODE_TO_G.set(group, createG());
            ELEMENT_TO_REF.set(group, { getGenerator: () => ({ processDrawing: () => {} }) });
            tick(16);
            const selectGroup = action !== 'swimlane only';
            click(20, 120, selectGroup);
            const before = board.children;
            expect(getSelectedElements(board)).toEqual(selectGroup ? [sw, before[3], before[4]] : [sw]);
            if (action === 'drag') {
                drag([20, 120], [30, 120]);
            } else {
                nudge(true);
            }
            const after = board.children;
            expect(after[0].points![0]).toEqual([10, 0]);
            expect(after[4].points![0]).toEqual([selectGroup ? 290 : 280, 380]);
            expect(getArrowLinePoints(board, after[3] as typeof connector)).toEqual([
                [210, 260],
                [selectGroup ? 330 : 320, 220],
                [410, 250]
            ]);
            board.undo();
            expect(board.children).toEqual(before);
            board.redo();
            expect(board.children).toEqual(after);
        }));
    }

    it('moves grouped free ends outside the body but preserves a stationary external binding', fakeAsync(() => {
        const group = { id: 'group', type: 'group' };
        const groupId = group.id;
        const member = { ...shape(200, 100), groupId };
        const outside = shape(750, 150);
        const vector = {
            ...createVectorLineElement(VectorLineShape.straight, [
                [300, 80],
                [650, 80]
            ]),
            groupId
        };
        const free = { ...line([250, 130], [630, 130]), groupId };
        const half = { ...line([200, 110], [640, 200], member.id), groupId };
        const cross = { ...line([200, 110], [750, 140], member.id, outside.id), groupId };
        const board = setup([sw, group, member, vector, free, half, cross, outside]);
        nudge(true);
        expect(board.children[2].points).toEqual(shape(210, 100).points);
        expect(board.children[3].points).toEqual([
            [310, 80],
            [660, 80]
        ]);
        expect(board.children[4].points).toEqual([
            [260, 130],
            [640, 130]
        ]);
        expect(board.children[5].points).toEqual([
            [210, 110],
            [650, 200]
        ]);
        expect(board.children.slice(6)).toEqual([cross, outside]);
        expect(getArrowLinePoints(board, cross)).toEqual([
            [210, 110],
            [750, 140]
        ]);
    }));

    for (const action of ['nudge', 'drag']) {
        it(`moves either free end of a grouped arrow on ${action} without moving the external binding`, fakeAsync(() => {
            const group = { id: 'group', type: 'group' };
            const groupId = group.id;
            const member = { ...shape(200, 150), groupId };
            const outside = shape(750, 150);
            const forward = { ...line([200, 100], [750, 140], undefined, outside.id), groupId };
            const reverse = { ...line([750, 160], [200, 200], outside.id), groupId };
            const ungrouped = line([200, 100], [750, 140], undefined, outside.id);
            const children = [sw, group, member, outside, forward, reverse, ungrouped];
            const board = setup(children);
            const [dx, dy] = action === 'nudge' ? [10, 0] : [40, 30];
            if (action === 'nudge') {
                nudge(true);
            } else {
                drag([20, 120], [20 + dx, 120 + dy]);
            }
            expect(board.children[2].points).toEqual(shape(200 + dx, 150 + dy).points);
            expect(board.children[3]).toEqual(outside);
            const movedForward = board.children[4] as typeof forward;
            const movedReverse = board.children[5] as typeof reverse;
            expect(movedForward.target).toEqual(forward.target);
            expect(movedReverse.source).toEqual(reverse.source);
            expect(getArrowLinePoints(board, movedForward)).toEqual([
                [200 + dx, 100 + dy],
                [750, 140]
            ]);
            expect(getArrowLinePoints(board, movedReverse)).toEqual([
                [750, 160],
                [200 + dx, 200 + dy]
            ]);
            expect(board.children[6]).toEqual(ungrouped);
            expect(board.history.undos.length).toBe(1);
            board.undo();
            expect(board.children).toEqual(children);
        }));
    }

    it('nudges a rotated vector only when both rendered endpoints are inside the body', fakeAsync(() => {
        const inside = createVectorLineElement(VectorLineShape.straight, [
            [50, 150],
            [250, 150]
        ]);
        const crossing = createVectorLineElement(VectorLineShape.straight, [
            [100, 50],
            [300, 50]
        ]);
        inside.angle = crossing.angle = Math.PI / 2;
        const board = setup([sw, inside, crossing]);
        nudge(true);
        expect(board.children[1].points).toEqual([
            [60, 150],
            [260, 150]
        ]);
        expect(board.children[2]).toEqual(crossing);
    }));

    it('hit tests and collects contents in the local coordinates of a rotated swimlane', fakeAsync(() => {
        sw.angle = Math.PI / 2;
        const board = setup([sw, shape(300, 400), shape(300, -100), shape(500, 100)], []);
        drag([300, 420], [320, 440]);
        expect(board.children[1].points).toEqual(shape(320, 420).points);
        expect(board.children[2].points).toEqual(shape(300, -100).points);
        expect(board.children[3].points).toEqual(shape(500, 100).points);
    }));

    it('translates internal and free line bends while leaving crossing endpoints to the binding logic', fakeAsync(() => {
        const a = shape(200, 100),
            b = shape(300, 200),
            outside = shape(750, 150);
        const internal = line([200, 110], [300, 190], a.id, b.id);
        internal.points.splice(1, 0, [650, 130]);
        const cross = line([200, 110], [750, 140], a.id, outside.id);
        const free = line([230, 100], [350, 200]);
        free.points.splice(1, 0, [230, 340]);
        const half = line([200, 110], [700, 200], a.id);
        const crossing = line([200, 110], [700, 200]);
        const board = setup([sw, internal, a, b, outside, cross, free, half, crossing]);
        nudge(true);
        expect(board.children[1].points).toEqual([
            [210, 110],
            [660, 130],
            [310, 190]
        ]);
        expect(board.children[5]).toEqual(cross);
        expect(getArrowLinePoints(board, cross)).toEqual([
            [210, 110],
            [750, 140]
        ]);
        expect(board.children[6].points).toEqual([
            [240, 100],
            [240, 340],
            [360, 200]
        ]);
        expect(board.children.slice(7)).toEqual([half, crossing]);
    }));

    it('keeps the vertical title and crossing vector lines in place while moving the body', fakeAsync(() => {
        sw = createDefaultSwimlane(SwimlaneDrawSymbols.swimlaneVertical, [
            [0, 0],
            [300, 600]
        ]);
        const vector = {
            type: 'vector-line',
            id: 'vector',
            points: [
                [50, 70],
                [50, 90]
            ] as Point[]
        };
        const cross = {
            ...vector,
            id: 'cross',
            points: [
                [100, 20],
                [100, 130]
            ] as Point[]
        };
        const title = shape(110, 25);
        const board = setup([sw, title, vector, cross]);
        nudge();
        expect(board.children[1]).toEqual(title);
        expect(board.children[2].points).toEqual([
            [51, 70],
            [51, 90]
        ]);
        expect(board.children[3]).toEqual(cross);
    }));

    it('collects a connector between two moving swimlanes only once', () => {
        const other = createDefaultSwimlane(SwimlaneDrawSymbols.swimlaneVertical, [
            [600, 0],
            [900, 300]
        ]);
        const a = shape(200, 100),
            b = shape(700, 200);
        const connector = line([200, 110], [700, 190], a.id, b.id);
        const board = setup([sw, other, a, b, connector], [sw, other, a]);
        const targets = getSelectedTargetElements(board);
        expect(targets.length).toBe(5);
        expect(targets).toContain(connector);
    });

    it('keeps copy, cut and whole-table deletion independent of the move targets', () => {
        const inner = shape(200, 100);
        const board = setup([sw, inner]);
        expect(board.getRelatedFragment([])).toEqual([]);
        for (const operation of [WritableClipboardOperationType.copy, WritableClipboardOperationType.cut]) {
            const data = board.buildFragment(null, null, operation);
            expect(data?.elements.map((element) => element.type)).toEqual(['swimlane']);
        }
        deleteFragment(board);
        expect(board.children).toEqual([inner]);
    });

    it('duplicates only the swimlane on Alt-drag', fakeAsync(() => {
        const inner = shape(200, 100);
        const board = setup([sw, inner]);
        drag([20, 120], [70, 170], { altKey: true });
        expect(board.children.map((el) => el.type)).toEqual(['swimlane', 'geometry', 'swimlane']);
        expect(board.children[1]).toEqual(inner);
    }));

    for (const grouped of [true, false]) {
        it(
            'resizes only explicit members of a ' + (grouped ? 'group' : 'multiple selection') + ' from the original layout',
            fakeAsync(() => {
                const group = { id: 'group', type: 'group' };
                const a = shape(200, 100),
                    b = shape(400, 200);
                if (grouped) {
                    sw.groupId = a.groupId = group.id;
                }
                sw.rows[0].height = 60;
                const children = [sw, a, b, ...(grouped ? [group] : [])];
                const board = setup(children, [sw, a]);
                board.pointerDown(createPointerEvent('pointerdown', 600, 300));
                board.pointerMove(createPointerEvent('pointermove', 900, 450));
                tick(16);
                expect(board.children[0].columns[0].width).toBe(63);
                board.pointerMove(createPointerEvent('pointermove', 1200, 450));
                tick(16);
                board.globalPointerUp(createPointerEvent('pointerup', 1200, 450));
                const resized = board.children[0] as PlaitSwimlane;
                expect(resized.points).toEqual([
                    [0, 0],
                    [1200, 450]
                ]);
                expect(resized.columns.map((column) => column.width)).toEqual([84, 84, undefined]);
                expect(resized.rows[0].height).toBe(90);
                expect(getCellsWithPoints(board, resized)[4].points).toEqual([
                    [168, 0],
                    [1200, 90]
                ]);
                expect(board.children[1].points).toEqual([
                    [380, 135],
                    [420, 165]
                ]);
                expect(board.children[2]).toEqual(b);
                board.undo();
                expect(board.children).toEqual(children);
            })
        );
    }

    it('keeps a single swimlane resize and divider drag independent of inner shapes', fakeAsync(() => {
        const inner = shape(200, 170);
        const board = setup([sw, inner]);
        drag([600, 300], [900, 450]);
        expect(board.children[0].points![1]).toEqual([900, 450]);
        expect(board.children[1]).toEqual(inner);
        drag([350, 150], [350, 200]);
        expect(board.children[0].rows[0].height).toBe(200);
        expect(board.children[1]).toEqual(inner);
    }));

    it('keeps a shared scale when the header reaches the cell minimum', fakeAsync(() => {
        const inner = shape(200, 100);
        const board = setup([sw, inner], [sw, inner]);
        drag([600, 300], [60, 150]);
        expect(board.children[0].columns[0].width).toBeCloseTo(20);
        expect(board.children[0].points![1][0]).toBeCloseTo((600 * 20) / 42);
        expect(board.children[1].points![0][0]).toBeCloseTo((190 * 20) / 42);
        expect(board.children[1].points![0][1]).toBe(45);
    }));

    it('constrains both axes of a multi-selection to the header minimum on Shift-resize', fakeAsync(() => {
        const inner = shape(200, 100);
        const board = setup([sw, inner], [sw, inner]);
        drag([600, 300], [60, 240], { shiftKey: true });
        const scale = 20 / 42;
        expect(board.children[0].columns[0].width).toBeCloseTo(20);
        expect(board.children[0].points![1][0]).toBeCloseTo(600 * scale);
        expect(board.children[0].points![1][1]).toBeCloseTo(300 * scale);
        expect(board.children[1].points![0][0]).toBeCloseTo(190 * scale);
        expect(board.children[1].points![0][1]).toBeCloseTo(90 * scale);
    }));

    it('hit tests a single rotated swimlane in its local frame', () => {
        const board = setup([sw]);
        for (const angle of [0, Math.PI]) {
            sw.angle = angle;
            expect(getHitSelectedElements(board, [550, 150])).toEqual([sw]);
            expect(getHitSelectedElements(board, [300, 400])).toEqual([]);
        }
        for (const angle of [Math.PI / 2, (3 * Math.PI) / 2]) {
            sw.angle = angle;
            expect(getHitSelectedElements(board, [550, 150])).toEqual([]);
            expect(getHitSelectedElements(board, [300, 400])).toEqual([sw]);
        }
        sw.angle = Math.PI / 4;
        expect(getHitSelectedElements(board, [460, 310])).toEqual([sw]);
        expect(getHitSelectedElements(board, [460, -10])).toEqual([]);
    });

    it('only drags a rotated group from inside its visible selection', fakeAsync(() => {
        const group = { id: 'group', type: 'group' };
        const inner = shape(300, 150);
        sw.angle = Math.PI / 4;
        inner.angle = (3 * Math.PI) / 4;
        inner.groupId = sw.groupId = group.id;
        const children = [sw, inner, group];
        const board = setup(children, [sw, inner]);
        expect(getHitSelectedElements(board, [460, -10])).toEqual([]);
        drag([460, -10], [510, 30]);
        expect(board.children).toEqual(children);
        expect(board.history.undos.length).toBe(0);

        cacheSelectedElements(board, [sw, inner]);
        drag([460, 310], [510, 350]);
        expect(board.children[0].points![0]).toEqual([50, 40]);
        expect(board.children[1].points).toEqual(shape(350, 190).points);
        expect(board.history.undos.length).toBe(1);
        board.undo();
        expect(board.children).toEqual(children);
    }));

    it('keeps a related connector out of the hit area but moves its bends from the selection gap', fakeAsync(() => {
        const a = shape(200, 50);
        const b = shape(400, 250);
        a.angle = Math.PI / 4;
        b.angle = (3 * Math.PI) / 4;
        const connector = line([200, 60], [400, 240], a.id, b.id);
        connector.points.splice(1, 0, [450, 50]);
        const children = [a, b, connector];
        const board = setup(children, [a, b]);
        expect(board.getRelatedFragment([])).toEqual([connector]);
        drag([390, 80], [440, 120]);
        expect(board.children).toEqual(children);
        cacheSelectedElements(board, [a, b]);
        drag([300, 150], [350, 190]);
        expect(board.children[0].points).toEqual(shape(250, 90).points);
        expect(board.children[1].points).toEqual(shape(450, 290).points);
        expect(board.children[2].points![1]).toEqual([500, 90]);
        expect(board.history.undos.length).toBe(1);
        board.undo();
        expect(board.children).toEqual(children);
    }));

    it('keeps nested groups and only explicit members in the rotated clipboard fragment', () => {
        const outer = { id: 'outer', type: 'group' };
        const group = { id: 'group', type: 'group', groupId: outer.id };
        const inner = { ...shape(300, 150), groupId: group.id, angle: (3 * Math.PI) / 4 };
        const sibling = { ...shape(320, 170), groupId: outer.id, angle: Math.PI / 4 };
        sw.angle = Math.PI / 4;
        sw.groupId = group.id;
        const selected = [inner, sw, sibling];
        const content = shape(350, 200);
        const board = setup([...selected, content, group, outer], selected);
        expect(getSelectedTargetElements(board)).toContain(content);
        const bounds = getBoundingRectangleByElements(board, selected, false);
        const fragment = board.buildFragment(null, bounds, WritableClipboardOperationType.copy)!;
        expect(fragment.elements.map((element) => element.id).sort()).toEqual(
            [...selected, group, outer].map((element) => element.id).sort()
        );
        expect(fragment.elements[1].points[0][0]).toBeCloseTo(-bounds.x);
        expect(fragment.elements[1].points[0][1]).toBeCloseTo(-bounds.y);
    });

    it('uses the visible outline for a 45 degree selection with perpendicular elements', () => {
        const inner = shape(300, 150);
        sw.angle = Math.PI / 4;
        inner.angle = (3 * Math.PI) / 4;
        const board = setup([sw, inner], [sw, inner]);
        expect(getHitSelectedElements(board, [460, 310])).toEqual([sw, inner]);
        expect(getHitSelectedElements(board, [460, -10])).toEqual([]);
    });

    it('measures a group from its rotated members in board coordinates', () => {
        const group = { id: 'group', type: 'group' };
        const inner = shape(200, 100);
        inner.angle = Math.PI / 2;
        inner.groupId = sw.groupId = group.id;
        const board = setup([inner, sw, group]);
        expect(getBoundingRectangleByElements(board, [group], false)).toEqual({ x: 0, y: 0, width: 600, height: 300 });
        expect(PlaitBoard.getRectangle(board)).toEqual({ x: 0, y: 0, width: 600, height: 300 });
        sw.angle = inner.angle;
        const bounds = getBoundingRectangleByElements(board, [group], false);
        expect(bounds.x).toBeCloseTo(150);
        expect(bounds.y).toBeCloseTo(-150);
        expect(bounds.width).toBeCloseTo(300);
        expect(bounds.height).toBeCloseTo(600);
    });

    for (const shapeFirst of [true, false]) {
        const order = shapeFirst ? 'before' : 'after';
        const setupMixedSelection = () => {
            const inner = shape(200, 100);
            inner.angle = Math.PI / 2;
            const children = shapeFirst ? [inner, sw] : [sw, inner];
            return setup(children, children);
        };

        for (const corner of [true, false]) {
            it(`keeps image size on ${corner ? 'corner' : 'edge'} resize with a rotated image ${order} the swimlane`, fakeAsync(() => {
                const group = { id: 'group', type: 'group' };
                sw.groupId = group.id;
                const image: PlaitElement = {
                    id: 'image',
                    type: 'image',
                    url: 'image.png',
                    groupId: group.id,
                    angle: Math.PI / 2,
                    points: [
                        [170, 80],
                        [230, 120]
                    ]
                };
                const selected = shapeFirst ? [image, sw] : [sw, image];
                const board = setup([...selected, group], selected);
                drag(corner ? [600, 300] : [600, 150], corner ? [900, 450] : [900, 150]);
                const points = board.children[shapeFirst ? 0 : 1].points!;
                const lane = board.children[shapeFirst ? 1 : 0];
                expect(lane.points![1][0]).toBeCloseTo(900);
                expect(lane.points![1][1]).toBeCloseTo(corner ? 450 : 300);
                expect(points[0][0]).toBeCloseTo(270);
                expect(points[1][0]).toBeCloseTo(330);
                expect(points[0][1]).toBeCloseTo(corner ? 130 : 80);
                expect(points[1][1]).toBeCloseTo(corner ? 170 : 120);
            }));
        }

        it(`uses the same Shift corner scale with the rotated shape ${order} the swimlane`, fakeAsync(() => {
            const board = setupMixedSelection();
            board.pointerDown(createPointerEvent('pointerdown', 600, 300));
            for (const y of [300, 150]) {
                board.pointerMove(createPointerEvent('pointermove', 900, y, undefined, undefined, { isPrimary: true, shiftKey: true }));
                tick(16);
                const lane = board.children[shapeFirst ? 1 : 0];
                expect(lane.points![1][0]).toBeCloseTo(900);
                expect(lane.points![1][1]).toBeCloseTo(450);
                expect(board.children[shapeFirst ? 0 : 1].points![0][0]).toBeCloseTo(285);
            }
            board.globalPointerUp(createPointerEvent('pointerup', 900, 150));
        }));

        it(`exports the full drawing with the rotated shape ${order} the swimlane`, async () => {
            const board = setupMixedSelection();
            board.children.forEach((element) => NODE_TO_G.set(element, createG()));
            const svg = await toSvgData(board, {});
            const root = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement;
            expect(root.getAttribute('viewBox')).toBe('-4,-4,608,308');
            const image = new Image();
            image.src = (await toImage(board, {}))!;
            await image.decode();
            expect([image.naturalWidth, image.naturalHeight]).toEqual([1200, 600]);
        });

        it(`fits the viewport with the rotated shape ${order} the swimlane`, () => {
            const board = setupMixedSelection();
            spyOn(PlaitBoard.getBoardContainer(board), 'getBoundingClientRect').and.returnValue(new DOMRect(0, 0, 332, 632));
            BoardTransforms.fitViewport(board);
            expect(board.viewport.zoom).toBeCloseTo(0.5);
            BoardTransforms.fitViewportWidth(board, { autoFitPadding: 16, limitHeight: 632, containerClass: 'board' });
            expect(board.viewport.zoom).toBeCloseTo(0.5);
        });

        it(`only starts a drag inside the selection with the rotated shape ${order} the swimlane`, fakeAsync(() => {
            const board = setupMixedSelection();
            const children = board.children;
            expect(getHitSelectedElements(board, [300, 400])).toEqual([]);
            expect(getHitSelectedElements(board, [20, 120])).toEqual(children);
            drag([300, 400], [350, 440]);
            expect(board.children).toEqual(children);
            cacheSelectedElements(board, children);
            drag([20, 120], [70, 160]);
            expect(board.children[shapeFirst ? 1 : 0].points![0]).toEqual([50, 40]);
            expect(board.children[shapeFirst ? 0 : 1].points).toEqual(shape(250, 140).points);
        }));

        it(`resizes the right edge with the rotated shape ${order} the swimlane`, fakeAsync(() => {
            const board = setupMixedSelection();
            const check = (scale: number) => {
                const lane = board.children[shapeFirst ? 1 : 0] as PlaitSwimlane;
                const rect = board.children[shapeFirst ? 0 : 1];
                expect(lane.points[0][0]).toBeCloseTo(0);
                expect(lane.points[0][1]).toBeCloseTo(0);
                expect(lane.points[1][0]).toBeCloseTo(600 * scale);
                expect(lane.points[1][1]).toBeCloseTo(300);
                expect(lane.columns[0].width).toBeCloseTo(42 * scale);
                expect(rect.points![0][0]).toBeCloseTo(200 * scale - 10);
                expect(rect.points![0][1]).toBeCloseTo(100 - 10 * scale);
            };
            board.pointerDown(createPointerEvent('pointerdown', 600, 150));
            board.pointerMove(createPointerEvent('pointermove', 900, 150));
            tick(16);
            check(1.5);
            board.pointerMove(createPointerEvent('pointermove', 60, 150));
            tick(16);
            board.globalPointerUp(createPointerEvent('pointerup', 60, 150));
            check(20 / 42);
        }));
    }

    it('moves a fixed-size image in the rotated selection frame', fakeAsync(() => {
        sw.angle = Math.PI / 2;
        const image: PlaitElement = {
            id: 'image',
            type: 'image',
            url: 'image.png',
            angle: sw.angle,
            points: [
                [270, 130],
                [330, 170]
            ]
        };
        const board = setup([sw, image], [sw, image]);
        drag([150, 450], [150, 750]);
        const points = board.children[1].points!;
        expect(points[0][0]).toBeCloseTo(270);
        expect(points[0][1]).toBeCloseTo(280);
        expect(points[1][0]).toBeCloseTo(330);
        expect(points[1][1]).toBeCloseTo(320);
    }));

    it('keeps the local Shift axis for a single rotated rectangle', fakeAsync(() => {
        const rect = createGeometryElement(
            BasicShapes.rectangle,
            [
                [0, 0],
                [600, 300]
            ],
            ''
        );
        rect.angle = Math.PI / 2;
        const board = setup([rect], [rect]);
        drag([150, 450], [300, 750], { shiftKey: true });
        const [start, end] = board.children[0].points!;
        expect(end[0] - start[0]).toBeCloseTo(900);
        expect(end[1] - start[1]).toBeCloseTo(450);
    }));

    it('resizes a rotated group along its local axes', fakeAsync(() => {
        const inner = shape(300, 150);
        sw.angle = inner.angle = Math.PI / 2;
        const board = setup([sw, inner], [sw, inner]);
        drag([150, 450], [150, 750]);
        expect(board.children[0].columns[0].width).toBeCloseTo(63);
        expect(board.children[0].points![0][0]).toBeCloseTo(-150);
        expect(board.children[0].points![0][1]).toBeCloseTo(150);
        expect(board.children[1].points![0][0]).toBeCloseTo(285);
        expect(board.children[1].points![0][1]).toBeCloseTo(290);
    }));

    it('normalizes flipped points and avoids division by zero for a collapsed table', () => {
        sw.points = [
            [0, 0],
            [0, 300]
        ];
        const resized = resizeTable(sw, [
            [200, 400],
            [0, 0]
        ]);
        expect(resized.points).toEqual([
            [0, 0],
            [200, 400]
        ]);
        expect(resized.columns).toEqual(sw.columns);
    });
});
