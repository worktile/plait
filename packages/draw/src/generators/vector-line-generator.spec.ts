import {
    createG,
    createPointerEvent,
    NODE_TO_G,
    RectangleClient,
    rotatePoints,
    setupTestingBoard,
    TestingBoardFixture,
    toImage,
    toSvgData,
    withOptions
} from '@plait/core';
import { VectorLineShape } from '../interfaces';
import { withDraw } from '../plugins/with-draw';
import { getRotateHandleRectangle } from '../utils/position/geometry';
import { createVectorLineElement } from '../utils/vector-line';
import { VectorLineShapeGenerator } from './vector-line-generator';

describe('vector line export', () => {
    let fixture: TestingBoardFixture;
    afterEach(() => fixture.destroy());

    it('fits the rendered rotated curve inside the SVG and leaves a transparent PNG border', async () => {
        const curve = createVectorLineElement(
            VectorLineShape.curve,
            [
                [100, 100],
                [200, 100],
                [200, 195],
                [100, 195],
                [100, 100]
            ],
            { strokeWidth: 1 }
        );
        fixture = setupTestingBoard([withOptions, withDraw], [curve], { selectedElements: [curve], withRoughSVG: true });
        const { board } = fixture;
        const rect = board.getRectangle(curve)!;
        const start = RectangleClient.getCenterPoint(getRotateHandleRectangle(rect));
        const end = rotatePoints(start, RectangleClient.getCenterPoint(rect), Math.PI / 2);
        board.pointerDown(createPointerEvent('pointerdown', ...start));
        board.pointerMove(createPointerEvent('pointermove', ...end, undefined, undefined, { isPrimary: true, shiftKey: true }));
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        const up = createPointerEvent('pointerup', ...end);
        board.pointerUp(up);
        board.globalPointerUp(up);
        const rotated = board.children[0] as typeof curve;
        expect(rotated.angle!).toBeCloseTo(Math.PI / 2);
        const g = createG();
        NODE_TO_G.set(rotated, g);
        new VectorLineShapeGenerator(board).processDrawing(rotated, g);
        const svg = new DOMParser().parseFromString(await toSvgData(board, {}), 'image/svg+xml').querySelector('svg')!;
        document.body.append(svg);
        try {
            const bounds = (svg.firstElementChild as SVGGElement).getBBox();
            const box = svg.viewBox.baseVal;
            expect(bounds.width).toBeGreaterThan(100);
            expect(bounds.x).toBeGreaterThan(box.x);
            expect(bounds.y).toBeGreaterThan(box.y);
            expect(bounds.x + bounds.width).toBeLessThan(box.x + box.width);
            expect(bounds.y + bounds.height).toBeLessThan(box.y + box.height);
        } finally {
            svg.remove();
        }

        const image = new Image();
        image.src = (await toImage(board, {}))!;
        await image.decode();
        const canvas = document.createElement('canvas');
        const { naturalWidth: width, naturalHeight: height } = image;
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(image, 0, 0);
        const { data } = ctx.getImageData(0, 0, width, height);
        let ink = 0,
            edge = 0;
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                if (data[4 * (y * width + x) + 3] > 15) {
                    ink++;
                    if (!x || !y || x === width - 1 || y === height - 1) {
                        edge++;
                    }
                }
            }
        }
        expect(ink).toBeGreaterThan(0);
        expect(edge).toBe(0);
    });
});
