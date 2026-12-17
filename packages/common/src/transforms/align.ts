import {
    MERGING,
    PlaitBoard,
    PlaitElement,
    PlaitGroupElement,
    Point,
    RectangleClient,
    Transforms,
    getAllElementsInGroup,
    getElementsInGroup,
    getHighestSelectedElements,
    getRectangleByAngle
} from '@plait/core';

export const alignTop = (board: PlaitBoard) => {
    function getOffset(outerRectangle: RectangleClient, rectangle: RectangleClient) {
        return [0, outerRectangle.y - rectangle.y] as Point;
    }
    setOffset(board, getOffset);
};

export const alignBottom = (board: PlaitBoard) => {
    function getOffset(outerRectangle: RectangleClient, rectangle: RectangleClient) {
        return [0, outerRectangle.y + outerRectangle.height - (rectangle.y + rectangle.height)] as Point;
    }
    setOffset(board, getOffset);
};

export const alignLeft = (board: PlaitBoard) => {
    function getOffset(outerRectangle: RectangleClient, rectangle: RectangleClient) {
        return [outerRectangle.x - rectangle.x, 0] as Point;
    }
    setOffset(board, getOffset);
};

export const alignHorizontalCenter = (board: PlaitBoard) => {
    function getOffset(outerRectangle: RectangleClient, rectangle: RectangleClient) {
        const outerCenter = outerRectangle.x + outerRectangle.width / 2;
        const elementCenter = rectangle.x + rectangle.width / 2;
        return [outerCenter - elementCenter, 0] as Point;
    }
    setOffset(board, getOffset);
};

export const alignVerticalCenter = (board: PlaitBoard) => {
    function getOffset(outerRectangle: RectangleClient, rectangle: RectangleClient) {
        const outerCenter = outerRectangle.y + outerRectangle.height / 2;
        const elementCenter = rectangle.y + rectangle.height / 2;
        return [0, outerCenter - elementCenter] as Point;
    }
    setOffset(board, getOffset);
};

export const alignRight = (board: PlaitBoard) => {
    function getOffset(outerRectangle: RectangleClient, rectangle: RectangleClient) {
        return [outerRectangle.x + outerRectangle.width - (rectangle.x + rectangle.width), 0] as Point;
    }
    setOffset(board, getOffset);
};

function getSelectedElementBounds(board: PlaitBoard) {
    return getHighestSelectedElements(board).flatMap((element) => {
        const members = PlaitGroupElement.isGroup(element) ? getAllElementsInGroup(board, element, true) : [element];
        const rectangles: RectangleClient[] = [];
        for (const member of members) {
            const rectangle = board.getRectangle(member);
            if (rectangle) {
                rectangles.push(getRectangleByAngle(rectangle, member.angle || 0));
            }
        }
        return rectangles.length ? [{ element, rectangle: RectangleClient.getBoundingRectangle(rectangles) }] : [];
    });
}

function setOffset(board: PlaitBoard, getOffset: (outerRectangle: RectangleClient, rectangle: RectangleClient) => Point) {
    const refs = getSelectedElementBounds(board);
    if (refs.length < 2) return;

    const outerRectangle = RectangleClient.getBoundingRectangle(refs.map((ref) => ref.rectangle));
    refs.forEach(({ element, rectangle }) => {
        translateElement(board, element, getOffset(outerRectangle, rectangle));
    });
    MERGING.set(board, false);
}

function translateElement(board: PlaitBoard, element: PlaitElement, [dx, dy]: Point) {
    if (dx === 0 && dy === 0) return;
    const members = PlaitGroupElement.isGroup(element) ? getElementsInGroup(board, element, true, false) : [element];
    for (const member of members) {
        if (!member.points) continue;
        const points = member.points.map(([x, y]): Point => [x + dx, y + dy]);
        Transforms.setNode(board, { points }, PlaitBoard.findPath(board, member));
        MERGING.set(board, true);
    }
}

export const distributeHorizontal = (board: PlaitBoard) => {
    distribute(board, true);
};

export const distributeVertical = (board: PlaitBoard) => {
    distribute(board, false);
};

const distribute = (board: PlaitBoard, isHorizontal: boolean) => {
    const axis = isHorizontal ? 'x' : 'y';
    const side = isHorizontal ? 'width' : 'height';
    const byStart = getSelectedElementBounds(board).sort((a, b) => a.rectangle[axis] - b.rectangle[axis]);
    const byEnd = [...byStart].sort((a, b) => b.rectangle[axis] + b.rectangle[side] - (a.rectangle[axis] + a.rectangle[side]));

    // An object spanning both ends stays put. Look for distinct anchors among the remaining objects.
    let index = 0;
    while (index < byStart.length && byStart[index] === byEnd[index]) {
        index++;
    }
    if (byStart.length - index < 3) return;

    const first = byStart[index];
    const last = byEnd[index];
    const middle = byStart.slice(index + 1).filter((ref) => ref !== last);
    const firstEnd = first.rectangle[axis] + first.rectangle[side];
    const occupied = middle.reduce((sum, ref) => sum + ref.rectangle[side], 0);
    const gap = (last.rectangle[axis] - firstEnd - occupied) / (middle.length + 1);
    let position = firstEnd + gap;
    for (const { element, rectangle } of middle) {
        const delta = position - rectangle[axis];
        translateElement(board, element, isHorizontal ? [delta, 0] : [0, delta]);
        position += rectangle[side] + gap;
    }
    MERGING.set(board, false);
};

export interface AlignTransform {
    alignTop: (board: PlaitBoard) => void;
    alignHorizontalCenter: (board: PlaitBoard) => void;
    alignBottom: (board: PlaitBoard) => void;
    alignLeft: (board: PlaitBoard) => void;
    alignVerticalCenter: (board: PlaitBoard) => void;
    alignRight: (board: PlaitBoard) => void;
    distributeHorizontal: (board: PlaitBoard) => void;
    distributeVertical: (board: PlaitBoard) => void;
}

export const AlignTransform: AlignTransform = {
    alignTop,
    alignHorizontalCenter,
    alignBottom,
    alignLeft,
    alignVerticalCenter,
    alignRight,
    distributeHorizontal,
    distributeVertical
};
