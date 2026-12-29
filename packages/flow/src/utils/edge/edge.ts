import { FlowElementStyles, FlowHandle } from '../../interfaces/element';
import { Direction, PlaitBoard, PlaitElement, Point, RectangleClient, normalizePoint } from '@plait/core';
import { getElbowPoints } from './get-elbow-points';
import { getFakeFlowNodeById, getFlowNodeById } from '../node/get-node';
import { EdgeStableState, FlowEdge, FlowEdgeHandle, FlowEdgeShape } from '../../interfaces/edge';
import { DEFAULT_EDGE_ACTIVE_STYLES, DEFAULT_EDGE_HOVER_STYLES, DEFAULT_EDGE_STYLES } from '../../constants/edge';
import { FlowNode } from '../../interfaces/node';
import { getEdgeDraggingInfo } from './dragging-edge';
import { EdgeState } from '../../interfaces/edge';
import { getCurvePoints } from './get-curve-points';
import { getStraightPoints } from './get-straight-points';
import { getHandleXYPosition } from '../handle/get-handle-position';
import { EdgeElementRef } from '../../core/edge-ref';

interface GetPointsParams {
    sourceRectangle: RectangleClient;
    sourceDirection: Direction;
    sourcePoint: Point;
    targetRectangle: RectangleClient;
    targetDirection: Direction;
    targetPoint: Point;
}

// this is used for straight edges and simple smoothstep edges (LTR, RTL, BTT, TTB)
export function getEdgeCenter({
    sourceX,
    sourceY,
    targetX,
    targetY
}: {
    sourceX: number;
    sourceY: number;
    targetX: number;
    targetY: number;
}): [number, number, number, number] {
    const xOffset = Math.abs(targetX - sourceX) / 2;
    const centerX = targetX < sourceX ? targetX + xOffset : targetX - xOffset;

    const yOffset = Math.abs(targetY - sourceY) / 2;
    const centerY = targetY < sourceY ? targetY + yOffset : targetY - yOffset;

    return [centerX, centerY, xOffset, yOffset];
}

export function getShapePoints(shape: FlowEdgeShape = FlowEdgeShape.elbow, params: GetPointsParams): Point[] {
    switch (shape) {
        case FlowEdgeShape.straight: {
            return getStraightPoints({
                sourcePoint: params.sourcePoint,
                targetPoint: params.targetPoint
            });
        }
        case FlowEdgeShape.curve: {
            return getCurvePoints({
                sourceDirection: params.sourceDirection,
                sourcePoint: params.sourcePoint,
                targetDirection: params.targetDirection,
                targetPoint: params.targetPoint
            });
        }
        default: {
            return getElbowPoints(params);
        }
    }
}

export const buildEdgePathPoints = (board: PlaitBoard, edge: FlowEdge) => {
    let sourceNode: FlowNode, targetNode: FlowNode;
    const dragEdgeInfo = FlowEdge.isFlowEdgeElement(edge) && getEdgeDraggingInfo(edge);

    if (dragEdgeInfo && dragEdgeInfo.handleType === 'source') {
        sourceNode = getFakeFlowNodeById(board, edge.source?.nodeId!, dragEdgeInfo.offsetX, dragEdgeInfo.offsetY);
    } else {
        sourceNode = getFlowNodeById(board, edge.source?.nodeId!);
    }

    if (dragEdgeInfo && dragEdgeInfo.handleType === 'target') {
        targetNode = getFakeFlowNodeById(board, edge.target?.nodeId!, dragEdgeInfo.offsetX, dragEdgeInfo.offsetY);
    } else {
        targetNode = getFlowNodeById(board, edge.target?.nodeId!);
    }

    if (!sourceNode || !targetNode) {
        throw new Error(`unable to find sourceNode or targetNode by edge with id ${edge.nodeId}`);
    }

    const points = getEdgeRoutePoints(getEdgeEndpoint(sourceNode, edge.source!), getEdgeEndpoint(targetNode, edge.target), edge.shape);
    return points.map(([x, y]) => ({ x, y }));
};

export interface FlowEdgeEndpoint {
    node: FlowNode;
    position: Direction;
    handle?: FlowHandle;
}

export const getEdgeEndpoint = (node: FlowNode, edgeHandle: FlowEdgeHandle): FlowEdgeEndpoint => ({
    node,
    position: edgeHandle.position,
    handle: edgeHandle.handleId ? node.handles?.find((item) => item.handleId === edgeHandle.handleId) : undefined
});

export const getEdgeRoutePoints = (source: FlowEdgeEndpoint, target: FlowEdgeEndpoint, shape?: FlowEdgeShape): Point[] => {
    const sourceRectangle = getNodeRectangle(source.node);
    const targetRectangle = getNodeRectangle(target.node);
    const sourcePosition = getHandleXYPosition(source.position, sourceRectangle, source.handle);
    const targetPosition = getHandleXYPosition(target.position, targetRectangle, target.handle);
    return getShapePoints(shape, {
        sourceRectangle,
        sourceDirection: source.position,
        sourcePoint: [sourcePosition.x, sourcePosition.y],
        targetRectangle,
        targetDirection: target.position,
        targetPoint: [targetPosition.x, targetPosition.y]
    });
};

const getNodeRectangle = (node: FlowNode): RectangleClient => {
    const { x, y } = normalizePoint(node.points![0]);
    return { x, y, width: node.width, height: node.height };
};

export const getEdgePoints = (board: PlaitBoard, edge: FlowEdge) => {
    const edgeRef = PlaitElement.getElementRef<EdgeElementRef>(edge);
    return edgeRef.getPoints();
};

export const getEdgeStyle = (edge: FlowEdge, state: EdgeState = EdgeStableState['']) => {
    const edgeStyles: FlowElementStyles = {
        ...DEFAULT_EDGE_STYLES,
        ...(edge.styles || {}),
        stroke:
            state === EdgeStableState.active
                ? edge.styles?.activeStroke || DEFAULT_EDGE_ACTIVE_STYLES.stroke
                : state === EdgeStableState.highlight || state === 'hovering'
                ? edge.styles?.hoverStroke || DEFAULT_EDGE_HOVER_STYLES.stroke
                : edge.styles?.stroke || DEFAULT_EDGE_STYLES.stroke
    };
    return edgeStyles;
};
