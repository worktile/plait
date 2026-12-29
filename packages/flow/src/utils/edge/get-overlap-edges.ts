import { PlaitBoard } from '@plait/core';
import { FlowElementType } from '../../interfaces/element';
import { FlowEdge, FlowEdgeHandle } from '../../interfaces/edge';
import { getFlowElementsByType } from '../node/get-node';

const isSameEdgeHandle = (left?: FlowEdgeHandle, right?: FlowEdgeHandle) => {
    return left?.nodeId === right?.nodeId && left?.position === right?.position && left?.handleId === right?.handleId;
};

export const getOverlapEdges = (board: PlaitBoard, edge: FlowEdge): FlowEdge[] => {
    const edges = getFlowElementsByType(board, FlowElementType.edge) as FlowEdge[];
    const sameEdges: FlowEdge[] = [];
    const overlapEdges: FlowEdge[] = [];
    edges.forEach((item) => {
        if (isSameEdgeHandle(item.source, edge.target) && isSameEdgeHandle(item.target, edge.source) && item?.shape === edge?.shape) {
            overlapEdges.push(item);
        } else if (isSameEdgeHandle(item.target, edge.target) && isSameEdgeHandle(item.source, edge.source) && item?.shape === edge?.shape) {
            sameEdges.push(item);
        }
    });
    return [...sameEdges, ...overlapEdges];
};
