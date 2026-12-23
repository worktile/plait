import { Direction, PlaitBoard, createG, drawLinearPath, getBoundingRectangleByElements } from '@plait/core';
import { MindNode } from '../../../interfaces/node';
import { getRectangleByNode } from '../../position/node';
import { HorizontalPlacement, PointPlacement, VerticalPlacement } from '../../../interfaces/types';
import { getLayoutDirection, getPointByPlacement, transformPlacement } from '../../point-placement';
import { getAbstractBranchColor, getAbstractBranchWidth, getBranchShapeByMindElement } from '../../node-style/branch';
import { BranchShape } from '../../../interfaces/element';
import { getStrokeStyleByElement } from '../../node-style';
import { getStrokeLineDash, getXDistanceBetweenPoint, moveXOfPoint } from '@plait/common';

export function drawAbstractLink(board: PlaitBoard, node: MindNode, isHorizontal: boolean) {
    const linkPadding = 15;
    const branchWidth = getAbstractBranchWidth(board, node.origin);
    const branchColor = getAbstractBranchColor(board, node.origin);
    const strokeStyle = getStrokeStyleByElement(board, node.origin);
    const parent = node.parent;
    const branchShape = getBranchShapeByMindElement(board, node.origin);
    const abstractRectangle = getRectangleByNode(node);
    let includedElements = parent.children.slice(node.origin.start, node.origin.end! + 1).map((node) => {
        return node.origin;
    });
    const includedElementsRectangle = getBoundingRectangleByElements(board, includedElements, true);

    const linkDirection = getLayoutDirection(node, isHorizontal);
    const bezierBeginPlacement = [HorizontalPlacement.right, VerticalPlacement.top] as PointPlacement;
    const bezierEndPlacement = [HorizontalPlacement.right, VerticalPlacement.bottom] as PointPlacement;
    const abstractConnectorPlacement = [HorizontalPlacement.left, VerticalPlacement.middle] as PointPlacement;

    transformPlacement(bezierBeginPlacement, linkDirection);
    transformPlacement(bezierEndPlacement, linkDirection);
    transformPlacement(abstractConnectorPlacement, linkDirection);

    let bezierBeginPoint = getPointByPlacement(includedElementsRectangle, bezierBeginPlacement);
    let bezierEndPoint = getPointByPlacement(includedElementsRectangle, bezierEndPlacement);
    let abstractConnectorPoint = getPointByPlacement(abstractRectangle, abstractConnectorPlacement);
    let curveDistance = getXDistanceBetweenPoint(abstractConnectorPoint, bezierBeginPoint, isHorizontal) - linkPadding * 2;
    bezierBeginPoint = moveXOfPoint(bezierBeginPoint, linkPadding, linkDirection as unknown as Direction);
    let c1 = moveXOfPoint(bezierBeginPoint, curveDistance, linkDirection as unknown as Direction);
    bezierEndPoint = moveXOfPoint(bezierEndPoint, linkPadding, linkDirection as unknown as Direction);
    let c2 = moveXOfPoint(bezierEndPoint, curveDistance, linkDirection as unknown as Direction);
    let bezierConnectorPoint = moveXOfPoint(abstractConnectorPoint, -linkPadding, linkDirection as unknown as Direction);
    const strokeLineDash = getStrokeLineDash(strokeStyle, branchWidth);
    if (branchShape === BranchShape.polyline) {
        const g = createG();
        const polyline = drawLinearPath([bezierBeginPoint, c1, bezierConnectorPoint, c2, bezierEndPoint], {
            stroke: branchColor,
            strokeWidth: branchWidth
        });
        const straightLine = drawLinearPath([abstractConnectorPoint, bezierConnectorPoint], {
            stroke: branchColor,
            strokeWidth: branchWidth,
            strokeLineDash
        });

        g.appendChild(polyline);
        g.appendChild(straightLine);

        return g;
    }

    const link = PlaitBoard.getRoughSVG(board).path(
        `M${bezierBeginPoint[0]},${bezierBeginPoint[1]} Q${c1[0]},${c1[1]} ${bezierConnectorPoint[0]},${bezierConnectorPoint[1]} Q${c2[0]},${c2[1]} ${bezierEndPoint[0]},${bezierEndPoint[1]} M${abstractConnectorPoint[0]},${abstractConnectorPoint[1]} L${bezierConnectorPoint[0]},${bezierConnectorPoint[1]}`,
        {
            stroke: branchColor,
            strokeWidth: branchWidth,
            strokeLineDash
        }
    );
    return link;
}
