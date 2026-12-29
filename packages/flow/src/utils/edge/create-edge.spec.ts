import { Direction } from '@plait/core';
import { FlowElementType } from '../../interfaces/element';
import { FlowNode } from '../../interfaces/node';
import { HitNodeHandle } from '../handle/node';
import { createEdgeByHandles } from './create-edge';
import { buildEdgePathPoints, getEdgeEndpoint, getEdgeRoutePoints } from './edge';

const createNode = (id: string, x: number, handles?: FlowNode['handles']): FlowNode => ({
    id,
    type: FlowElementType.node,
    points: [[x, 0]],
    width: 100,
    height: 40,
    handles
});

const toHitHandle = (node: FlowNode, position: Direction, handleId?: string): HitNodeHandle => ({
    ...(node.handles?.find((item) => item.handleId === handleId) ?? { position }),
    node,
    handlePoint: [0, 0]
});

describe('createEdgeByHandles', () => {
    const sourceNode = createNode('source', 0);
    const customHandleNode = createNode('target', 300, [
        { handleId: 'topLeft', position: Direction.top, offsetX: -30 },
        { handleId: 'left', position: Direction.left }
    ]);

    it('should keep the positions the user connected', () => {
        const edge = createEdgeByHandles(toHitHandle(sourceNode, Direction.bottom), toHitHandle(customHandleNode, Direction.left, 'left'));
        expect(edge.type).toBe(FlowElementType.edge);
        expect(edge.source).toEqual({ nodeId: 'source', position: Direction.bottom });
        expect(edge.target).toEqual({ nodeId: 'target', position: Direction.left, handleId: 'left', marker: 'arrow' });
    });

    it('should keep the offset handles the user connected', () => {
        const sourceHandleNode = createNode('source', 0, [
            { handleId: 'bottomLeft', position: Direction.bottom, offsetX: -30 },
            { handleId: 'bottomCenter', position: Direction.bottom, offsetX: 0 }
        ]);
        const targetHandleNode = createNode('target', 300, [
            { handleId: 'bottomLeft', position: Direction.bottom, offsetX: -30 },
            { handleId: 'bottomCenter', position: Direction.bottom, offsetX: 0 }
        ]);
        const edge = createEdgeByHandles(
            toHitHandle(sourceHandleNode, Direction.bottom, 'bottomLeft'),
            toHitHandle(targetHandleNode, Direction.bottom, 'bottomLeft')
        );
        expect(edge.source).toEqual({ nodeId: 'source', position: Direction.bottom, handleId: 'bottomLeft' });
        expect(edge.target).toEqual({ nodeId: 'target', position: Direction.bottom, handleId: 'bottomLeft', marker: 'arrow' });
    });
});

describe('getEdgeRoutePoints', () => {
    it('should match the points of the rendered edge', () => {
        const sourceNode = createNode('source', 0);
        const targetNode = createNode('target', 300);
        const source = { nodeId: 'source', position: Direction.right };
        const target = { nodeId: 'target', position: Direction.left };
        const board: any = { children: [sourceNode, targetNode] };

        const edge = { id: 'edge', type: FlowElementType.edge, source, target };
        const pathPoints = buildEdgePathPoints(board, edge).map(({ x, y }) => [x, y]);
        const routePoints = getEdgeRoutePoints(getEdgeEndpoint(sourceNode, source), getEdgeEndpoint(targetNode, target));
        expect(routePoints).toEqual(pathPoints as typeof routePoints);
        expect(routePoints[0]).toEqual([100, 20]);
        expect(routePoints[routePoints.length - 1]).toEqual([300, 20]);
    });

    it('should route edges between the same nodes through the handles the user chose', () => {
        const sourceNode = createNode('source', 0);
        const targetNode = createNode('target', 300);
        const topRoute = getEdgeRoutePoints(
            getEdgeEndpoint(sourceNode, { nodeId: 'source', position: Direction.top }),
            getEdgeEndpoint(targetNode, { nodeId: 'target', position: Direction.top })
        );
        const bottomRoute = getEdgeRoutePoints(
            getEdgeEndpoint(sourceNode, { nodeId: 'source', position: Direction.bottom }),
            getEdgeEndpoint(targetNode, { nodeId: 'target', position: Direction.bottom })
        );
        expect(topRoute[0]).toEqual([50, 0]);
        expect(topRoute[topRoute.length - 1]).toEqual([350, 0]);
        expect(bottomRoute[0]).toEqual([50, 40]);
        expect(bottomRoute[bottomRoute.length - 1]).toEqual([350, 40]);
        expect(topRoute).not.toEqual(bottomRoute);
    });

    it('should route offset handles to the handle the user chose', () => {
        const handles = [
            { handleId: 'bottomLeft', position: Direction.bottom, offsetX: -30 },
            { handleId: 'bottomCenter', position: Direction.bottom, offsetX: 0 }
        ];
        const sourceNode = createNode('source', 0, handles);
        const targetNode = createNode('target', 300, handles);
        const leftRoute = getEdgeRoutePoints(
            getEdgeEndpoint(sourceNode, { nodeId: 'source', position: Direction.bottom, handleId: 'bottomLeft' }),
            getEdgeEndpoint(targetNode, { nodeId: 'target', position: Direction.bottom, handleId: 'bottomLeft' })
        );
        const centerRoute = getEdgeRoutePoints(
            getEdgeEndpoint(sourceNode, { nodeId: 'source', position: Direction.bottom, handleId: 'bottomCenter' }),
            getEdgeEndpoint(targetNode, { nodeId: 'target', position: Direction.bottom, handleId: 'bottomCenter' })
        );
        expect(leftRoute[0]).toEqual([20, 40]);
        expect(leftRoute[leftRoute.length - 1]).toEqual([320, 40]);
        expect(centerRoute[0]).toEqual([50, 40]);
        expect(centerRoute[centerRoute.length - 1]).toEqual([350, 40]);
        expect(leftRoute).not.toEqual(centerRoute);
    });
});
