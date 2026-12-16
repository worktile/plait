import {
    isHitElement,
    PlaitBoard,
    PlaitElement,
    PlaitNode,
    PlaitOptionsBoard,
    PlaitPluginElementContext,
    PlaitPluginKey,
    PlaitPointerType,
    Point,
    RectangleClient,
    setSelectionOptions,
    toHostPoint,
    toViewBoxPoint,
    WithHandPluginOptions
} from '@plait/core';
import { getGraphIndex } from './utils/graph-index';
import { ForceAtlasFlavour } from './force-atlas.flavour';
import { ForceAtlasNodeFlavour } from './node.flavour';
import { ForceAtlasEdgeFlavour } from './edge.flavour';
import { ForceAtlasElement } from '../interfaces';
import { getNodeRectangle, isHitNode } from './utils/node';
import { withNodeIcon } from './with-node-icon';
import { withForceAtlasMoving } from './with-force-atlas-moving';

export const withForceAtlas = (board: PlaitBoard) => {
    const { drawElement, getRectangle, isRectangleHit, isHit, isInsidePoint } = board;

    board.drawElement = (context: PlaitPluginElementContext) => {
        if (ForceAtlasElement.isForceAtlas(context.element)) {
            return ForceAtlasFlavour;
        } else if (ForceAtlasElement.isForceAtlasNodeElement(context.element)) {
            return ForceAtlasNodeFlavour;
        } else if (ForceAtlasElement.isForceAtlasEdgeElement(context.element)) {
            return ForceAtlasEdgeFlavour;
        }
        return drawElement(context);
    };

    board.getRectangle = (element: PlaitElement) => {
        if (ForceAtlasElement.isForceAtlas(element)) {
            const nodes = getGraphIndex(element as ForceAtlasElement).nodes.filter((node) => node.points?.length);
            if (nodes.length === 0) {
                return { width: 0, height: 0, x: 0, y: 0 };
            }
            return RectangleClient.getBoundingRectangle(nodes.map((node) => getNodeRectangle(node)));
        } else if (ForceAtlasElement.isForceAtlasNodeElement(element)) {
            return getNodeRectangle(element);
        } else if (ForceAtlasElement.isForceAtlasEdgeElement(element)) {
            try {
                const parent = PlaitNode.parent(board, PlaitBoard.findPath(board, element)) as ForceAtlasElement;
                const { byId } = getGraphIndex(parent);
                const sourceNode = byId.get(element.source);
                const targetNode = byId.get(element.target);
                const rects: RectangleClient[] = [];
                if (sourceNode?.points?.length) {
                    rects.push(getNodeRectangle(sourceNode));
                }
                if (targetNode?.points?.length) {
                    rects.push(getNodeRectangle(targetNode));
                }
                if (rects.length > 0) {
                    return RectangleClient.getBoundingRectangle(rects);
                }
            } catch {
                // fallback when edge path is not yet registered
            }
            return { width: 0, height: 0, x: 0, y: 0 };
        }
        return getRectangle(element);
    };

    board.isRectangleHit = (element, range) => {
        if (ForceAtlasElement.isForceAtlasNodeElement(element)) {
            return isHitNode(element, [range.anchor, range.focus]);
        }
        return isRectangleHit(element, range);
    };

    board.isHit = (element, point) => {
        if (ForceAtlasElement.isForceAtlasNodeElement(element)) {
            return isHitNode(element, [point, point]);
        }
        return isHit(element, point);
    };

    board.isInsidePoint = (element: PlaitElement, point: Point) => {
        return isInsidePoint(element, point);
    };

    setSelectionOptions(board, { isMultipleSelection: false, isPreventClearSelection: true });

    (board as PlaitOptionsBoard).setPluginOptions<WithHandPluginOptions>(PlaitPluginKey.withHand, {
        isHandMode: (board, event) => {
            const point = toViewBoxPoint(board, toHostPoint(board, event.x, event.y));
            const isHitTarget = isHitElement(board, point);
            return PlaitBoard.isPointer(board, PlaitPointerType.selection) && !isHitTarget;
        }
    });

    return withNodeIcon(withForceAtlasMoving(board));
};
