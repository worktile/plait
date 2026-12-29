import { Direction } from '@plait/core';
import { FlowEdge } from '../../interfaces/edge';
import { FlowElementType } from '../../interfaces/element';
import { FlowNode } from '../../interfaces/node';
import { getOverlapEdges } from './get-overlap-edges';

const handles: FlowNode['handles'] = [
    { handleId: 'topLeft', position: Direction.top, offsetX: -30 },
    { handleId: 'topCenter', position: Direction.top, offsetX: 0 },
    { handleId: 'bottomLeft', position: Direction.bottom, offsetX: -30 },
    { handleId: 'bottomCenter', position: Direction.bottom, offsetX: 0 },
    { handleId: 'left', position: Direction.left },
    { handleId: 'right', position: Direction.right }
];

const createNode = (id: string, nodeHandles?: FlowNode['handles']): FlowNode => ({
    id,
    type: FlowElementType.node,
    points: [[0, 0]],
    width: 120,
    height: 36,
    handles: nodeHandles
});

const createEdge = (id: string, source: FlowEdge['source'], target: FlowEdge['target']): FlowEdge => ({
    id,
    type: FlowElementType.edge,
    source,
    target
});

const createBoard = (edges: FlowEdge[], nodes: FlowNode[] = [createNode('A', handles), createNode('B', handles)]) =>
    ({ children: [...nodes, ...edges] }) as any;

describe('getOverlapEdges', () => {
    it('should not group same-direction edges that use different handles', () => {
        const leftEdge = createEdge(
            'e-left',
            { nodeId: 'A', position: Direction.bottom, handleId: 'bottomLeft' },
            { nodeId: 'B', position: Direction.bottom, handleId: 'bottomLeft', marker: 'arrow' }
        );
        const centerEdge = createEdge(
            'e-center',
            { nodeId: 'A', position: Direction.bottom, handleId: 'bottomCenter' },
            { nodeId: 'B', position: Direction.bottom, handleId: 'bottomCenter', marker: 'arrow' }
        );
        const board = createBoard([leftEdge, centerEdge]);

        expect(getOverlapEdges(board, leftEdge).map((edge) => edge.id)).toEqual(['e-left']);
        expect(getOverlapEdges(board, centerEdge).map((edge) => edge.id)).toEqual(['e-center']);
    });

    it('should not group reverse edges that use different handles', () => {
        const leftEdge = createEdge(
            'e-left',
            { nodeId: 'A', position: Direction.bottom, handleId: 'bottomLeft' },
            { nodeId: 'B', position: Direction.bottom, handleId: 'bottomLeft', marker: 'arrow' }
        );
        const reverseCenterEdge = createEdge(
            'e-center-reverse',
            { nodeId: 'B', position: Direction.bottom, handleId: 'bottomCenter' },
            { nodeId: 'A', position: Direction.bottom, handleId: 'bottomCenter', marker: 'arrow' }
        );
        const board = createBoard([leftEdge, reverseCenterEdge]);

        expect(getOverlapEdges(board, leftEdge).map((edge) => edge.id)).toEqual(['e-left']);
        expect(getOverlapEdges(board, reverseCenterEdge).map((edge) => edge.id)).toEqual(['e-center-reverse']);
    });

    it('should group reverse edges that use the same handles', () => {
        const leftEdge = createEdge(
            'e-left',
            { nodeId: 'A', position: Direction.bottom, handleId: 'bottomLeft' },
            { nodeId: 'B', position: Direction.bottom, handleId: 'bottomLeft', marker: 'arrow' }
        );
        const reverseLeftEdge = createEdge(
            'e-left-reverse',
            { nodeId: 'B', position: Direction.bottom, handleId: 'bottomLeft' },
            { nodeId: 'A', position: Direction.bottom, handleId: 'bottomLeft', marker: 'arrow' }
        );
        const board = createBoard([leftEdge, reverseLeftEdge]);

        expect(getOverlapEdges(board, leftEdge).map((edge) => edge.id)).toEqual(['e-left', 'e-left-reverse']);
        expect(getOverlapEdges(board, reverseLeftEdge).map((edge) => edge.id)).toEqual(['e-left-reverse', 'e-left']);
    });

    it('should keep grouping default four-side edges without handle ids', () => {
        const edge = createEdge(
            'e-default',
            { nodeId: 'A', position: Direction.right },
            { nodeId: 'B', position: Direction.left, marker: 'arrow' }
        );
        const reverseEdge = createEdge(
            'e-default-reverse',
            { nodeId: 'B', position: Direction.left },
            { nodeId: 'A', position: Direction.right, marker: 'arrow' }
        );
        const board = createBoard([edge, reverseEdge], [createNode('A'), createNode('B')]);

        expect(getOverlapEdges(board, edge).map((item) => item.id)).toEqual(['e-default', 'e-default-reverse']);
    });

    it('should group legacy edges without handle ids with center handles on the same side', () => {
        const legacyEdge = createEdge(
            'e-legacy',
            { nodeId: 'A', position: Direction.top },
            { nodeId: 'B', position: Direction.top, marker: 'arrow' }
        );
        const centerEdge = createEdge(
            'e-center',
            { nodeId: 'A', position: Direction.top, handleId: 'topCenter' },
            { nodeId: 'B', position: Direction.top, handleId: 'topCenter', marker: 'arrow' }
        );
        const board = createBoard([legacyEdge, centerEdge]);

        expect(getOverlapEdges(board, legacyEdge).map((edge) => edge.id)).toEqual(['e-legacy', 'e-center']);
        expect(getOverlapEdges(board, centerEdge).map((edge) => edge.id)).toEqual(['e-legacy', 'e-center']);
    });

    it('should not group legacy edges without handle ids with offset handles on the same side', () => {
        const legacyEdge = createEdge(
            'e-legacy',
            { nodeId: 'A', position: Direction.top },
            { nodeId: 'B', position: Direction.top, marker: 'arrow' }
        );
        const leftEdge = createEdge(
            'e-left',
            { nodeId: 'A', position: Direction.top, handleId: 'topLeft' },
            { nodeId: 'B', position: Direction.top, handleId: 'topLeft', marker: 'arrow' }
        );
        const board = createBoard([legacyEdge, leftEdge]);

        expect(getOverlapEdges(board, legacyEdge).map((edge) => edge.id)).toEqual(['e-legacy']);
        expect(getOverlapEdges(board, leftEdge).map((edge) => edge.id)).toEqual(['e-left']);
    });
});
