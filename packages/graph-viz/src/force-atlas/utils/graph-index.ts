import { LARGE_GRAPH_NODE_COUNT, LARGE_GRAPH_EDGE_COUNT } from '../constants';
import { ForceAtlasElement, ForceAtlasNodeElement } from '../../interfaces';
import { getEdges } from './edge';
import { getNodes } from './node';

function indexGraph(graph: ForceAtlasElement) {
    const nodes = getNodes(graph);
    const edges = getEdges(graph);
    const byId = new Map<string, ForceAtlasNodeElement>();
    nodes.forEach((node) => byId.set(node.id, node));
    const virtual = graph.optimizeLargeGraph === true && (nodes.length > LARGE_GRAPH_NODE_COUNT || edges.length > LARGE_GRAPH_EDGE_COUNT);
    return { nodes, edges, byId, virtual };
}

const indexes = new WeakMap<ForceAtlasElement, ReturnType<typeof indexGraph>>();

export function getGraphIndex(graph: ForceAtlasElement) {
    let result = indexes.get(graph);
    if (!result) {
        result = indexGraph(graph);
        indexes.set(graph, result);
    }
    return result;
}
