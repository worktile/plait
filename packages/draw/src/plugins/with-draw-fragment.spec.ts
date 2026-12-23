import { fakeAsync, tick } from '@angular/core/testing';
import { withGroup } from '@plait/common';
import {
    createPointerEvent,
    deleteFragment,
    getDataTransferClipboard,
    setFragment,
    setupTestingBoard,
    IS_APPLE,
    TestingBoardFixture,
    WritableClipboardOperationType,
    withHistory,
    withHotkey,
    withMoving,
    withOptions,
    withRelatedFragment,
    withSelection
} from '@plait/core';
import { ArrowLineMarkerType, ArrowLineShape, BasicShapes } from '../interfaces';
import { createArrowLineElement, getArrowLinePoints } from '../utils/arrow-line';
import { createGeometryElement } from '../utils/geometry';
import { withDraw } from './with-draw';

describe('draw clipboard connectors', () => {
    let fixture: TestingBoardFixture;
    let clipboard: PropertyDescriptor | undefined;
    beforeEach(() => {
        clipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
        Object.defineProperty(navigator, 'clipboard', { configurable: true, value: {} });
    });
    afterEach(() => {
        fixture?.destroy();
        if (clipboard) {
            Object.defineProperty(navigator, 'clipboard', clipboard);
        } else {
            Reflect.deleteProperty(navigator, 'clipboard');
        }
    });

    for (const explicit of [false, true]) {
        for (const action of ['copy', 'cut', 'duplicate', 'alt']) {
            it(`translates an ${explicit ? 'explicit' : 'automatic'} connector exactly once on ${action}`, fakeAsync(() => {
                const a = createGeometryElement(
                    BasicShapes.rectangle,
                    [
                        [0, 0],
                        [300, 20]
                    ],
                    ''
                );
                const b = createGeometryElement(
                    BasicShapes.rectangle,
                    [
                        [200, 200],
                        [500, 220]
                    ],
                    ''
                );
                a.angle = b.angle = Math.PI / 2;
                const line = createArrowLineElement(
                    ArrowLineShape.straight,
                    [
                        [140, 10],
                        [360, 210]
                    ],
                    { boundId: a.id, connection: [0.5, 1], marker: ArrowLineMarkerType.none },
                    { boundId: b.id, connection: [0.5, 0], marker: ArrowLineMarkerType.none }
                );
                line.points.splice(1, 0, [230, 110]);
                const children = [a, b, line];
                fixture = setupTestingBoard(
                    [withOptions, withMoving, withSelection, withHistory, withHotkey, withRelatedFragment, withDraw, withGroup],
                    children,
                    { selectedElements: explicit ? children : [a, b], withRoughSVG: true }
                );
                const { board } = fixture;
                if (action === 'duplicate') {
                    board.keyDown(new KeyboardEvent('keydown', { key: 'd', ctrlKey: !IS_APPLE, metaKey: IS_APPLE }));
                } else if (action === 'alt') {
                    const pointer = (type: string, x: number, y: number) =>
                        createPointerEvent(type, x, y, undefined, undefined, { isPrimary: true, altKey: true });
                    board.pointerDown(pointer('pointerdown', 250, 110));
                    board.pointerMove(pointer('pointermove', 300, 150));
                    tick(16);
                    const up = pointer('pointerup', 300, 150);
                    board.pointerUp(up);
                    board.globalPointerUp(up);
                } else {
                    const data = new DataTransfer();
                    setFragment(board, action === 'cut' ? WritableClipboardOperationType.cut : WritableClipboardOperationType.copy, data);
                    const fragment = getDataTransferClipboard(data);
                    expect(fragment.elements!.length).toBe(3);
                    if (action === 'cut') {
                        deleteFragment(board);
                        expect(board.children.length).toBe(0);
                    }
                    board.insertFragment(fragment, [500, 500], WritableClipboardOperationType.paste);
                }
                tick(16);
                const copies = action === 'cut' ? board.children : board.children.slice(3);
                expect(copies.length).toBe(3);
                const connector = copies[2] as typeof line;
                expect(connector.source.boundId).toBe(copies[0].id);
                expect(connector.target.boundId).toBe(copies[1].id);
                const bend = getArrowLinePoints(board, connector)[1];
                const [dx, dy] = copies[0].points![0];
                if (action === 'alt') {
                    expect(dx).toBeCloseTo(50);
                    expect(dy).toBeCloseTo(40);
                }
                expect(bend[0]).toBeCloseTo(230 + dx);
                expect(bend[1]).toBeCloseTo(110 + dy);
                expect(line.points[1]).toEqual([230, 110]);
            }));
        }
    }
});
