import { ActiveGeneratorExtraData, Generator } from '@plait/common';
import {
    PlaitBoard,
    Point,
    RectangleClient,
    createG,
    createPath,
    createRect,
    createText,
    getI18nValue,
    hasValidAngle,
    isSelectionMoving,
    toActiveRectangleFromViewBoxRectangle
} from '@plait/core';
import { DrawI18nKey } from '../constants';
import { PlaitDrawElement, PlaitSwimlane } from '../interfaces';
import { getSwimlaneBodies } from '../utils/swimlane';
import { isSingleSelectSwimlane } from '../utils/selected';

export interface SwimlaneHandle {
    index: number;
    button: RectangleClient;
    hoverArea: RectangleClient;
    g: SVGGElement;
}

export class SwimlaneHandleGenerator extends Generator<PlaitSwimlane, ActiveGeneratorExtraData> {
    static key = 'swimlane-handle-generator';
    handles: SwimlaneHandle[] = [];

    canDraw(element: PlaitSwimlane, data: ActiveGeneratorExtraData) {
        return (
            data.selected &&
            !PlaitBoard.isReadonly(this.board) &&
            !hasValidAngle(element) &&
            !isSelectionMoving(this.board) &&
            isSingleSelectSwimlane(this.board)
        );
    }

    draw(element: PlaitSwimlane) {
        const g = createG();
        g.classList.add('swimlane-handles');
        const horizontal = PlaitDrawElement.isHorizontalSwimlane(element);
        const table = toActiveRectangleFromViewBoxRectangle(this.board, RectangleClient.getRectangleByPoints(element.points));
        const middle = RectangleClient.getCenterPoint(table)[horizontal ? 1 : 0];
        const bodies = getSwimlaneBodies(this.board, element);
        const positions = bodies.map((cell) => {
            const rect = toActiveRectangleFromViewBoxRectangle(this.board, RectangleClient.getRectangleByPoints(cell.points));
            return horizontal ? rect.y : rect.x;
        });
        positions.push(horizontal ? table.y + table.height : table.x + table.width);
        this.handles = positions.map((position, index) => {
            const isBottom = horizontal && index === positions.length - 1;
            // 分界线与外框中点（连线手柄）或左下角旋转手柄重合时外移避让。
            const offset = Math.abs(position - middle) < 16 || isBottom ? 34 : 21;
            const center: Point = horizontal ? [table.x - offset, position] : [position, table.y - offset];
            const button = RectangleClient.getRectangleByCenterPoint(center, 20, 20);
            const hoverArea = horizontal
                ? { ...button, width: offset + 15, height: isBottom ? 13 : button.height }
                : { ...button, height: offset + 15 };
            const handle = drawInsertButton(center, horizontal);
            g.append(handle);
            return { index, button, hoverArea, g: handle };
        });
        return g;
    }

    show(handle: SwimlaneHandle, horizontal: boolean) {
        const g = handle.g;
        g.classList.add('hovered');
        if (!g.querySelector('text')) {
            const label = horizontal
                ? getI18nValue(this.board, DrawI18nKey.insertRow, '插入行')
                : getI18nValue(this.board, DrawI18nKey.insertColumn, '插入列');
            const text = createText(0, 0, '#fff', label);
            g.append(text);
            const width = Math.ceil(text.getComputedTextLength()) + 16;
            const x = horizontal ? 0 : width / 2 + 16;
            const y = horizontal ? -32 : 0;
            const background = createRect(RectangleClient.getRectangleByCenterPoint([x, y], width, 28), { fill: '#20242b' });
            background.setAttribute('rx', '6');
            text.setAttribute('x', String(x));
            text.setAttribute('y', String(y));
            g.insertBefore(background, text);
        }
    }
}

function drawInsertButton([x, y]: Point, horizontal: boolean) {
    const g = createG();
    g.classList.add('swimlane-insert');
    g.setAttribute('transform', `translate(${x} ${y})`);
    const button = createPath();
    button.setAttribute('d', 'M7 -5 A9 9 0 1 0 7 5 L11 0 Z');
    button.setAttribute('fill', '#356FFF');
    if (!horizontal) {
        button.setAttribute('transform', 'rotate(90)');
    }
    const icon = createPath();
    icon.setAttribute('d', 'M-4 0H4 M0 -4V4');
    icon.setAttribute('stroke', '#fff');
    icon.setAttribute('stroke-width', '1.6');
    icon.setAttribute('stroke-linecap', 'round');
    g.append(button, icon);
    return g;
}
