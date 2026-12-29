import { PlaitBoard } from '@plait/core';
import { FlowElementType } from '../../interfaces/element';
import { FlowEdge, FlowEdgeHandle } from '../../interfaces/edge';
import { FlowNode } from '../../interfaces/node';
import { getFlowElementsByType, getFlowNodeById } from '../node/get-node';

const getResolvedHandleOffset = (board: PlaitBoard, edgeHandle?: FlowEdgeHandle) => {
    if (!edgeHandle) {
        return { offsetX: 0, offsetY: 0 };
    }
    const node = getFlowNodeById(board, edgeHandle.nodeId) as FlowNode | undefined;
    const handle = edgeHandle.handleId ? node?.handles?.find((item) => item.handleId === edgeHandle.handleId) : undefined;
    return {
        offsetX: handle?.offsetX || 0,
        offsetY: handle?.offsetY || 0
    };
};

const isSameEdgeHandle = (board: PlaitBoard, left?: FlowEdgeHandle, right?: FlowEdgeHandle) => {
    if (left?.nodeId !== right?.nodeId || left?.position !== right?.position) {
        return false;
    }
    const leftOffset = getResolvedHandleOffset(board, left);
    const rightOffset = getResolvedHandleOffset(board, right);
    return leftOffset.offsetX === rightOffset.offsetX && leftOffset.offsetY === rightOffset.offsetY;
};

export const getOverlapEdges = (board: PlaitBoard, edge: FlowEdge): FlowEdge[] => {
    const edges = getFlowElementsByType(board, FlowElementType.edge) as FlowEdge[];
    const sameEdges: FlowEdge[] = [];
    const overlapEdges: FlowEdge[] = [];
    edges.forEach((item) => {
        if (isSameEdgeHandle(board, item.source, edge.target) && isSameEdgeHandle(board, item.target, edge.source) && item?.shape === edge?.shape) {
            overlapEdges.push(item);
        } else if (isSameEdgeHandle(board, item.target, edge.target) && isSameEdgeHandle(board, item.source, edge.source) && item?.shape === edge?.shape) {
            sameEdges.push(item);
        }
    });
    return [...sameEdges, ...overlapEdges];
};
