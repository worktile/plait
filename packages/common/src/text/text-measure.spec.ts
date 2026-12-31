import { buildText, getLineHeightByFontSize } from '../utils/text';
import { measureElement } from './text-measure';

describe('text measure', () => {
    const options = { fontSize: 16, fontFamily: 'Arial' };

    const measureWholeString = (text: string) => {
        const ctx = document.createElement('canvas').getContext('2d') as CanvasRenderingContext2D;
        ctx.font = `${options.fontSize}px ${options.fontFamily}`;
        return ctx.measureText(text).width;
    };

    it('should measure text using the whole string width so kerning is not accumulated per character', () => {
        const text = 'AVATAR'.repeat(40);
        const element = buildText(text);
        const expectedWidth = measureWholeString(text);

        const size = measureElement(null, element, options);

        expect(size.width).toBeCloseTo(expectedWidth, 5);
    });

    it('should keep measuring width accurately after repeatedly pasting the same text', () => {
        let text = 'AVATAR ';
        for (let i = 0; i < 4; i++) {
            text += text;
        }
        const element = buildText(text);

        const size = measureElement(null, element, options);

        expect(size.width).toBeCloseTo(measureWholeString(text), 5);
    });

    it('should wrap text when it exceeds the container max width', () => {
        const text = 'AVATAR'.repeat(20);
        const element = buildText(text);

        const size = measureElement(null, element, options, 100);

        expect(size.width).toBeLessThanOrEqual(100);
        expect(size.height).toBeGreaterThan(getLineHeightByFontSize(options.fontSize));
    });
});
