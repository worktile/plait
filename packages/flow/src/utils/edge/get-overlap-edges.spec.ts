import { Direction } from '@plait/core';
import { FlowEdge } from '../../interfaces/edge';
import { FlowElementType } from '../../interfaces/element';
import { getOverlapEdges } from './get-overlap-edges';

const createEdge = (id: string, source: FlowEdge['source'], target: FlowEdge['target']): FlowEdge => ({
    id,
    type: FlowElementType.edge,
    source,
    target
});

const createBoard = (edges: FlowEdge[]) => ({ children: edges }) as any;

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
        const board = createBoard([edge, reverseEdge]);

        expect(getOverlapEdges(board, edge).map((item) => item.id)).toEqual(['e-default', 'e-default-reverse']);
    });
});
