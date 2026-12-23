import { PlaitBoard, PlaitElement, Point, RectangleClient } from '../interfaces';
import { WritableClipboardContext, WritableClipboardType, WritableClipboardOperationType, addOrCreateClipboardContext } from '../utils';

export function withRelatedFragment(board: PlaitBoard) {
    const { buildFragment } = board;

    board.buildFragment = (
        clipboardContext: WritableClipboardContext | null,
        rectangle: RectangleClient | null,
        operationType: WritableClipboardOperationType,
        originData?: PlaitElement[]
    ) => {
        const included = new Set([...(originData || []), ...(clipboardContext?.elements || [])].map((element) => element.id));
        const related = board.getRelatedFragment(originData || []).filter((element) => !included.has(element.id));
        if (related.length) {
            // Related elements still use board coordinates. A cut may already contain the translated connector.
            const elements = related.map((element) => {
                if (!rectangle || !element.points) {
                    return element;
                }
                const points = element.points.map<Point>(([x, y]) => [x - rectangle.x, y - rectangle.y]);
                return { ...element, points };
            });
            clipboardContext = addOrCreateClipboardContext(clipboardContext, { text: '', type: WritableClipboardType.elements, elements });
        }
        return buildFragment(clipboardContext, rectangle, operationType, originData);
    };

    return board;
}
