import { Ancestor, PlaitBoard, PlaitElement, PlaitGroupElement, Point, RectangleClient } from '../interfaces';
import { getSelectionAngle, hasSameAngle, getRotatedBoundingRectangle, rotatePoints } from './angle';
import { getAllElementsInGroup } from './group';
import { depthFirstRecursion, getIsRecursionFunc } from './tree';
import { KEY_TO_ELEMENT_MAP } from './weak-maps';

function getRectangleInFrame(board: PlaitBoard, elements: PlaitElement[], recursion: boolean, frame: number | 'board'): RectangleClient {
    const rectanglesCornerPoints: [Point, Point, Point, Point][] = [];
    const callback = (node: PlaitElement) => {
        // A group can report local bounds when all its members share a rotation.
        if (frame === 'board' && PlaitGroupElement.isGroup(node)) {
            getAllElementsInGroup(board, node, true).forEach(callback);
            return;
        }
        const nodeRectangle = board.getRectangle(node);
        if (nodeRectangle) {
            const cornerPoints = RectangleClient.getCornerPoints(nodeRectangle);
            // Use the same pivot as the renderer, including curves whose bounds extend beyond their control points.
            rectanglesCornerPoints.push(
                node.angle ? rotatePoints(cornerPoints, RectangleClient.getCenterPoint(nodeRectangle), node.angle) : cornerPoints
            );
        } else {
            console.error(`can not get rectangle of element:`, node);
        }
    };
    elements.forEach((element) => {
        if (recursion) {
            depthFirstRecursion(
                element,
                (node) => callback(node),
                (node) => board.isRecursion(node)
            );
        } else {
            callback(element);
        }
    });
    if (rectanglesCornerPoints.length > 0) {
        return frame !== 'board' && frame
            ? getRotatedBoundingRectangle(rectanglesCornerPoints, frame)
            : RectangleClient.getRectangleByPoints(rectanglesCornerPoints);
    } else {
        return {
            x: 0,
            y: 0,
            width: 0,
            height: 0
        };
    }
}

/** Preserve the shared angle only when every element has the same rotation. */
export function getRectangleByElements(board: PlaitBoard, elements: PlaitElement[], recursion: boolean): RectangleClient {
    return getRectangleInFrame(board, elements, recursion, hasSameAngle(elements) ? elements[0].angle! : 0);
}

/** A selection can share a local frame even when its members differ by a quarter turn. */
export function getSelectionRectangle(board: PlaitBoard, elements: PlaitElement[]): RectangleClient {
    return getRectangleInFrame(board, elements, false, getSelectionAngle(elements));
}

/** Axis-aligned board bounds from the elements' rotated corners. */
export function getBoundingRectangleByElements(board: PlaitBoard, elements: PlaitElement[], recursion: boolean): RectangleClient {
    return getRectangleInFrame(board, elements, recursion, 'board');
}

export function getBoardRectangle(board: PlaitBoard): RectangleClient {
    return getBoundingRectangleByElements(board, board.children, true);
}

export function getElementById<T extends PlaitElement = PlaitElement>(
    board: PlaitBoard,
    id: string,
    dataSource?: PlaitElement[]
): T | undefined {
    const cachedElement = !dataSource && getElementMap(board).get(id);
    if (cachedElement) {
        return cachedElement as T;
    }
    if (!dataSource) {
        dataSource = findElements(board, { match: (element) => true, recursion: (element) => true });
    }
    let element = dataSource.find((element) => element.id === id) as T;
    return element;
}

export function getElementMap(board: PlaitBoard) {
    const elementMap = KEY_TO_ELEMENT_MAP.get(board);
    if (!elementMap) {
        throw new Error('can not resolve element map');
    }
    return elementMap;
}

export function findElements<T extends PlaitElement = PlaitElement>(
    board: PlaitBoard,
    options: {
        match: (element: PlaitElement) => boolean;
        recursion: (element: PlaitElement) => boolean;
        isReverse?: boolean;
    }
): T[] {
    let elements: T[] = [];
    const isReverse = options.isReverse ?? true;
    depthFirstRecursion<Ancestor>(
        board,
        (node) => {
            if (!PlaitBoard.isBoard(node) && options.match(node)) {
                elements.push(node as T);
            }
        },
        (value: Ancestor) => {
            if (PlaitBoard.isBoard(value)) {
                return true;
            } else {
                return getIsRecursionFunc(board)(value) && options.recursion(value);
            }
        },
        isReverse
    );
    return elements;
}
