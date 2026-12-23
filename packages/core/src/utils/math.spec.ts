import { Point } from '../interfaces';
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
        const rectangle = { x: 0, y: 0, width: 20, height: 10 };
        const radius = 4;

        it('should exclude points outside each rounded corner', () => {
            expect(isPointInRoundRectangle([1, 1], rectangle, radius)).toBeFalse();
            expect(isPointInRoundRectangle([19, 1], rectangle, radius)).toBeFalse();
            expect(isPointInRoundRectangle([19, 9], rectangle, radius)).toBeFalse();
            expect(isPointInRoundRectangle([1, 9], rectangle, radius)).toBeFalse();
        });

        it('should include points inside the rectangle and its rounded corners', () => {
            expect(isPointInRoundRectangle([10, 5], rectangle, radius)).toBeTrue();
            expect(isPointInRoundRectangle([4, 6], rectangle, radius)).toBeTrue();
            expect(isPointInRoundRectangle([16, 4], rectangle, radius)).toBeTrue();
        });
    });
});
