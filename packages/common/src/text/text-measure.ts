import { Node } from 'slate';
import { CustomText, ElementSize, ParagraphElement } from './types';
import { getLineHeightByFontSize } from '../utils/text';
import { ceilToDecimal, PlaitBoard } from '@plait/core';

const BOARD_TO_CANVAS_MAP = new WeakMap<PlaitBoard, HTMLCanvasElement>();

const ELEMENT_TO_SIZE_MAP = new WeakMap<ParagraphElement, ElementSize>();

const getCanvasForBoard = (board: PlaitBoard | null): HTMLCanvasElement => {
    if (board) {
        if (!BOARD_TO_CANVAS_MAP.get(board)) {
            const canvas = document.createElement('canvas');
            BOARD_TO_CANVAS_MAP.set(board, canvas);
            return canvas;
        }
        return BOARD_TO_CANVAS_MAP.get(board) as HTMLCanvasElement;
    }
    return document.createElement('canvas');
};

export const getElementSize = (
    board: PlaitBoard | null,
    element: ParagraphElement,
    options: {
        fontSize: number;
        fontFamily: string;
    },
    containerMaxWidth: number = 10000
) => {
    let size = ELEMENT_TO_SIZE_MAP.get(element);
    if (size) {
        return size;
    }
    size = measureElement(board, element, options, containerMaxWidth);
    ELEMENT_TO_SIZE_MAP.set(element, size);
    return size;
};

export const updateElementSizeCache = (board: PlaitBoard | null, element: ParagraphElement, size: ElementSize) => {
    ELEMENT_TO_SIZE_MAP.set(element, size);
};

export const clearElementSizeCache = (board: PlaitBoard | null, element: ParagraphElement) => {
    ELEMENT_TO_SIZE_MAP.delete(element);
};

export function measureElement(
    board: PlaitBoard | null,
    element: ParagraphElement,
    options: {
        fontSize: number;
        fontFamily: string;
    },
    containerMaxWidth: number = 10000
) {
    containerMaxWidth = ceilToDecimal(containerMaxWidth, 0);
    const canvas = getCanvasForBoard(board);
    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
    const textEntries = Node.texts(element);
    const lines: CustomText[][] = [[]];
    for (const textEntry of textEntries) {
        const [text] = textEntry;
        const textString = Node.string(text);
        const textArray = textString.split('\n');
        textArray.forEach((segmentTextString: string, index: number) => {
            const segmentText = { ...text, text: segmentTextString };
            if (index === 0) {
                const currentLine = lines[lines.length - 1];
                currentLine.push(segmentText);
            } else {
                const newLine: CustomText[] = [];
                newLine.push(segmentText);
                lines.push(newLine);
            }
        });
    }

    let finalWidth = 0;
    let finalHeight = 0;
    lines.forEach((lineTexts: CustomText[], index: number) => {
        let lineWidth = 0;
        let lineHeight = 0;
        let maxLineHeight = getLineHeightByFontSize(options.fontSize);
        lineTexts.forEach((text: CustomText, index: number) => {
            const isLast = index === lineTexts.length - 1;
            if (text['font-size'] && (isLast || text.text !== '')) {
                const lineHeight = getLineHeightByFontSize(parseFloat(text['font-size']));
                if (lineHeight > maxLineHeight) {
                    maxLineHeight = lineHeight;
                }
            }
            const font = getFont(text, { fontFamily: options.fontFamily, fontSize: options.fontSize });
            ctx.font = font;
            const textString = text.text;
            const textWidth = ctx.measureText(textString).width;
            if (lineWidth + textWidth <= containerMaxWidth) {
                lineWidth += textWidth;
            } else {
                // Only measure char by char when the segment has to wrap, so widths of normal text
                // keep kerning/shaping from measuring the whole string.
                for (let i = 0; i < textString.length; i++) {
                    const char = textString[i];
                    const width = ctx.measureText(char).width;
                    if (lineWidth + width > containerMaxWidth) {
                        finalWidth = Math.max(finalWidth, lineWidth);
                        lineWidth = width;
                        lineHeight += maxLineHeight;
                    } else {
                        lineWidth += width;
                    }
                }
            }
        });
        lineHeight += maxLineHeight;
        finalHeight += lineHeight;
        finalWidth = Math.max(finalWidth, lineWidth);
    });
    return { width: finalWidth, height: finalHeight };
}

const getFont = (
    text: CustomText,
    options: {
        fontSize: number;
        fontFamily: string;
    }
) => {
    return `${text.italic ? 'italic ' : ''} ${text.bold ? 'bold ' : ''} ${text['font-size'] || options.fontSize}px ${options.fontFamily} `;
};
