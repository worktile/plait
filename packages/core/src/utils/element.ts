import { Ancestor, PlaitBoard, PlaitElement, PlaitGroupElement, Point, RectangleClient } from '../interfaces';
import { getSelectionAngle, getRotatedBoundingRectangle, rotatePointsByElement } from './angle';
import { getAllElementsInGroup } from './group';
import { depthFirstRecursion, getIsRecursionFunc } from './tree';
import { KEY_TO_ELEMENT_MAP } from './weak-maps';

function getRectangleInFrame(board: PlaitBoard, elements: PlaitElement[], recursion: boolean, angle: number): RectangleClient {
    const rectanglesCornerPoints: [Point, Point, Point, Point][] = [];
    const callback = (node: PlaitElement) => {
        // A group's own rectangle is local to its members' selection angle.
        if (PlaitGroupElement.isGroup(node)) {
            getAllElementsInGroup(board, node, true).forEach(callback);
            return;
        }
        const nodeRectangle = board.getRectangle(node);
        if (nodeRectangle) {
            const cornerPoints = RectangleClient.getCornerPoints(nodeRectangle);
            const rotatedCornerPoints = rotatePointsByElement(cornerPoints, node) || cornerPoints;
            rectanglesCornerPoints.push(rotatedCornerPoints);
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
        return angle
            ? getRotatedBoundingRectangle(rectanglesCornerPoints, angle)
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

/** Selection bounds before applying getSelectionAngle around their center. */
export function getRectangleByElements(board: PlaitBoard, elements: PlaitElement[], recursion: boolean): RectangleClient {
    return getRectangleInFrame(board, elements, recursion, getSelectionAngle(elements));
}

/** Axis-aligned board bounds from the elements' rotated corners. */
export function getBoundingRectangleByElements(board: PlaitBoard, elements: PlaitElement[], recursion: boolean): RectangleClient {
    return getRectangleInFrame(board, elements, recursion, 0);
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
