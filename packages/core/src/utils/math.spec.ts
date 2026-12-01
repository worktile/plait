import { Point } from '../interfaces';
import { RectangleClient } from '../interfaces/rectangle-client';
import { isLineHitLine, isPointInRoundRectangle } from './math';

describe('math', () => {
    describe('isLineHitLine', () => {
        it('should not hit when two lines both are point', () => {
            const p1 = [0, 0] as Point;
            const p2 = [0, 0] as Point;
            const p3 = [1, 2] as Point;
            const p4 = [1, 2] as Point;
            const isHit = isLineHitLine(p1, p2, p3, p4);
            expect(isHit).toEqual(false);
        });
    });

    describe('isPointInRoundRectangle', () => {
        const rectangle: RectangleClient = { x: 0, y: 0, width: 20, height: 10 };
        const radius = 4;

        it('should exclude points outside each corner arc', () => {
            expect(isPointInRoundRectangle([1, 1], rectangle, radius)).toEqual(false);
            expect(isPointInRoundRectangle([19, 1], rectangle, radius)).toEqual(false);
            expect(isPointInRoundRectangle([19, 9], rectangle, radius)).toEqual(false);
            expect(isPointInRoundRectangle([1, 9], rectangle, radius)).toEqual(false);
        });

        it('should include points inside the corner arcs', () => {
            expect(isPointInRoundRectangle([4, 4], rectangle, radius)).toEqual(true);
            expect(isPointInRoundRectangle([16, 4], rectangle, radius)).toEqual(true);
            expect(isPointInRoundRectangle([16, 6], rectangle, radius)).toEqual(true);
            expect(isPointInRoundRectangle([4, 6], rectangle, radius)).toEqual(true);
        });

        it('should include points in the body and exclude points outside the rectangle', () => {
            expect(isPointInRoundRectangle([10, 5], rectangle, radius)).toEqual(true);
            expect(isPointInRoundRectangle([0, 5], rectangle, radius)).toEqual(true);
            expect(isPointInRoundRectangle([-1, 5], rectangle, radius)).toEqual(false);
            expect(isPointInRoundRectangle([10, 11], rectangle, radius)).toEqual(false);
        });
    });
});
