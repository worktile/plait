import { Path, PlaitBoard, Transforms, idCreator } from '@plait/core';
import { FlowEdge, FlowEdgeHandle } from '../../interfaces/edge';
import { FlowBaseData, FlowElementType } from '../../interfaces/element';
import { HitNodeHandle } from '../handle/node';

export function createFlowEdge<T extends FlowBaseData = FlowBaseData>(board: PlaitBoard, data: T, edge: FlowEdge, path?: Path) {
    Transforms.insertNode(
        board,
        {
            data,
            ...edge,
            point: []
        },
        path || [0]
    );
}

const toEdgeHandle = ({ node, position, handleId }: HitNodeHandle): FlowEdgeHandle => ({
    nodeId: node.id,
    position,
    ...(handleId ? { handleId } : {})
});

export const createEdgeByHandles = (source: HitNodeHandle, target: HitNodeHandle): FlowEdge => ({
    id: idCreator(),
    type: FlowElementType.edge,
    source: toEdgeHandle(source),
    target: { ...toEdgeHandle(target), marker: 'arrow' }
});

export const addCreateEdgeInfo = (board: PlaitBoard, edge: FlowEdge) => {
    FLOW_CREATE_EDGE_INFO.set(board, edge);
};

export const deleteCreateEdgeInfo = (board: PlaitBoard) => {
    FLOW_CREATE_EDGE_INFO.delete(board);
};

export const getCreateEdgeInfo = (board: PlaitBoard) => {
    return FLOW_CREATE_EDGE_INFO.get(board);
};

export const FLOW_CREATE_EDGE_INFO: WeakMap<PlaitBoard, FlowEdge> = new WeakMap();
