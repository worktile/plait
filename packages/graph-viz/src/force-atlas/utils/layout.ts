import { PlaitBoard, Point, Transforms, getSelectedElements, updateViewBox, updateViewportOffset } from '@plait/core';
import Graph from 'graphology';
import circular from 'graphology-layout/circular';
import forceAtlas2 from 'graphology-layout-forceatlas2';
import { ForceAtlasEdgeElement, ForceAtlasElement, ForceAtlasNodeElement } from '../../interfaces';
import {
    DEFAULT_INCREMENTAL_FADE_DURATION,
    DEFAULT_NODE_SIZE,
    INCREMENTAL_NODE_RADIUS,
    LAYOUT_IDEAL_EDGE_LENGTH_LARGE,
    LAYOUT_IDEAL_EDGE_LENGTH_SMALL,
    LAYOUT_NODE_MIN_GAP_X,
    LAYOUT_NODE_MIN_GAP_Y
} from '../constants';
import { fitForceAtlasViewport, moveForceAtlasNodeToCenter, stopForceAtlasViewportAnimate } from './viewport';

const OVERLAP_RELAX_ITERATIONS = 80;
const INCREMENTAL_RELAX_ITERATIONS = 40;
const INCREMENTAL_MAX_RADIUS = 300;
const SMALL_GRAPH_NODE_COUNT = 15;
const LARGE_GRAPH_NODE_COUNT = 100;
const GOLDEN_ANGLE = 2.399963229728653;
const EPSILON = 1e-3;

const BOARD_TO_ENTERING_IDS = new WeakMap<PlaitBoard, Set<string>>();

export function markForceAtlasEnteringElements(board: PlaitBoard, ids: string[]): void {
    if (ids.length === 0) {
        BOARD_TO_ENTERING_IDS.delete(board);
        return;
    }
    BOARD_TO_ENTERING_IDS.set(board, new Set(ids));
}

export function consumeForceAtlasEnteringElement(board: PlaitBoard, id: string): boolean {
    const ids = BOARD_TO_ENTERING_IDS.get(board);
    if (!ids || !ids.has(id)) {
        return false;
    }
    ids.delete(id);
    return true;
}

export function clearForceAtlasEnteringElements(board: PlaitBoard): void {
    BOARD_TO_ENTERING_IDS.delete(board);
}

export function playFadeInAnimation(element: Element | null | undefined, targetOpacity = 1): void {
    if (!element || typeof element.animate !== 'function') {
        return;
    }
    element.animate([{ opacity: 0 }, { opacity: targetOpacity }], {
        duration: DEFAULT_INCREMENTAL_FADE_DURATION,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
    });
}

export function relayoutForceAtlas(board: PlaitBoard, options: { animate?: boolean } = {}): void {
    const graphIndex = board.children.findIndex((item) => ForceAtlasElement.isForceAtlas(item));
    if (graphIndex < 0) {
        return;
    }
    const graph = board.children[graphIndex] as ForceAtlasElement;
    const children = graph.children || [];
    const nodes: ForceAtlasNodeElement[] = [];
    const edges: ForceAtlasEdgeElement[] = [];
    const nodeIndexMap = new Map<string, number>();
    children.forEach((child, index) => {
        if (ForceAtlasElement.isForceAtlasNodeElement(child)) {
            nodes.push({ ...child, points: undefined });
            nodeIndexMap.set(child.id, index);
        } else if (ForceAtlasElement.isForceAtlasEdgeElement(child)) {
            edges.push(child);
        }
    });
    if (nodes.length === 0) {
        return;
    }

    stopForceAtlasViewportAnimate(board);
    runFullForceAtlasLayout(nodes, edges);

    const pointById = new Map<string, Point>();
    nodes.forEach((node) => {
        const childIndex = nodeIndexMap.get(node.id);
        if (typeof childIndex === 'number' && node.points?.length) {
            pointById.set(node.id, node.points[0]);
            Transforms.setNode(board, { points: [node.points[0]] }, [graphIndex, childIndex]);
        }
    });

    const activeId = getSelectedElements(board)[0]?.id;
    const targetPoint = activeId ? pointById.get(activeId) : undefined;
    const shouldAnimate = options.animate ?? true;
    Promise.resolve().then(() => {
        if (!PlaitBoard.isAlive(board)) {
            return;
        }
        updateViewBox(board);
        updateViewportOffset(board);
        if (targetPoint) {
            moveForceAtlasNodeToCenter(board, targetPoint, { animate: shouldAnimate });
        } else {
            fitForceAtlasViewport(board, { animate: shouldAnimate });
        }
    });
}

export function layoutForceAtlasNodes(nodes: ForceAtlasNodeElement[], edges: ForceAtlasEdgeElement[]): void {
    nodes.forEach((node) => {
        if (typeof node.size === 'undefined') {
            node.size = DEFAULT_NODE_SIZE;
        }
    });

    if (nodes.length === 0) {
        return;
    }

    const existingNodes = nodes.filter((node) => Array.isArray(node.points) && node.points.length > 0);
    const newNodes = nodes.filter((node) => !Array.isArray(node.points) || node.points.length === 0);

    if (newNodes.length === 0) {
        return;
    }

    if (existingNodes.length === 0) {
        runFullForceAtlasLayout(nodes, edges);
        return;
    }

    layoutIncrementalNodes(existingNodes, newNodes, edges);
}

function getIdealEdgeLength(nodeCount: number): number {
    if (nodeCount <= SMALL_GRAPH_NODE_COUNT) {
        return LAYOUT_IDEAL_EDGE_LENGTH_SMALL;
    }
    if (nodeCount >= LARGE_GRAPH_NODE_COUNT) {
        return LAYOUT_IDEAL_EDGE_LENGTH_LARGE;
    }
    const ratio =
        (Math.log(nodeCount) - Math.log(SMALL_GRAPH_NODE_COUNT)) / (Math.log(LARGE_GRAPH_NODE_COUNT) - Math.log(SMALL_GRAPH_NODE_COUNT));
    return LAYOUT_IDEAL_EDGE_LENGTH_SMALL + (LAYOUT_IDEAL_EDGE_LENGTH_LARGE - LAYOUT_IDEAL_EDGE_LENGTH_SMALL) * ratio;
}

function runFullForceAtlasLayout(nodes: ForceAtlasNodeElement[], edges: ForceAtlasEdgeElement[]): void {
    const nodeCount = nodes.length;
    const idealEdgeLength = getIdealEdgeLength(nodeCount);
    if (nodeCount === 1) {
        nodes[0].points = [[0, 0]];
        return;
    }
    if (nodeCount === 2) {
        nodes[0].points = [[-idealEdgeLength / 2, 0]];
        nodes[1].points = [[idealEdgeLength / 2, 0]];
        return;
    }

    const graph = new Graph<ForceAtlasNodeElement>();
    nodes.forEach((node) => {
        if (!graph.hasNode(node.id)) {
            graph.addNode(node.id, node);
        }
    });

    // Deduplicate bidirectional edges and ignore self-loops so layout attraction stays balanced.
    const seenUndirected = new Set<string>();
    const uniqueEdges: Array<[string, string]> = [];
    edges.forEach((edge) => {
        if (edge.source === edge.target || !graph.hasNode(edge.source) || !graph.hasNode(edge.target)) {
            return;
        }
        const key = edge.source < edge.target ? `${edge.source}|${edge.target}` : `${edge.target}|${edge.source}`;
        if (!seenUndirected.has(key)) {
            seenUndirected.add(key);
            graph.addDirectedEdge(edge.source, edge.target);
            uniqueEdges.push([edge.source, edge.target]);
        }
    });

    circular.assign(graph, { scale: 100 });
    const settings = forceAtlas2.inferSettings(graph);
    settings.scalingRatio = 200;
    settings.gravity = nodeCount > 30 ? 0.1 : 0.05;
    settings.barnesHutOptimize = nodeCount > 50;
    settings.adjustSizes = false;

    const positions = forceAtlas2(graph, { iterations: nodeCount > 100 ? 300 : 500, settings });
    nodes.forEach((node) => {
        const pos = positions[node.id];
        node.points = [pos ? [pos.x, pos.y] : [0, 0]];
    });

    normalizeLayoutScale(nodes, uniqueEdges, idealEdgeLength);
    relaxNodeOverlaps(nodes, LAYOUT_NODE_MIN_GAP_X, LAYOUT_NODE_MIN_GAP_Y);
}

function normalizeLayoutScale(nodes: ForceAtlasNodeElement[], uniqueEdges: Array<[string, string]>, targetLength: number): void {
    const posById = new Map<string, Point>();
    nodes.forEach((node) => {
        if (node.points?.length) {
            posById.set(node.id, node.points[0]);
        }
    });

    let characteristicLength = 0;
    if (uniqueEdges.length > 0) {
        const edgeLengths: number[] = [];
        uniqueEdges.forEach(([source, target]) => {
            const p1 = posById.get(source);
            const p2 = posById.get(target);
            if (p1 && p2) {
                const dist = Math.hypot(p1[0] - p2[0], p1[1] - p2[1]);
                if (dist > EPSILON) {
                    edgeLengths.push(dist);
                }
            }
        });
        characteristicLength = getMedian(edgeLengths);
    }

    if (characteristicLength <= EPSILON) {
        const nearestDistances: number[] = [];
        for (let i = 0; i < nodes.length; i++) {
            const p1 = nodes[i].points![0];
            let nearest = Infinity;
            for (let j = 0; j < nodes.length; j++) {
                if (i === j) {
                    continue;
                }
                const p2 = nodes[j].points![0];
                const dist = Math.hypot(p1[0] - p2[0], p1[1] - p2[1]);
                if (dist < nearest) {
                    nearest = dist;
                }
            }
            if (Number.isFinite(nearest) && nearest > EPSILON) {
                nearestDistances.push(nearest);
            }
        }
        characteristicLength = getMedian(nearestDistances);
    }

    if (characteristicLength <= EPSILON) {
        return;
    }

    const scale = targetLength / characteristicLength;
    const [cx, cy] = getNodesCentroid(nodes);
    nodes.forEach((node) => {
        const [x, y] = node.points![0];
        node.points = [[(x - cx) * scale, (y - cy) * scale]];
    });
}

// Label-aware anisotropic overlap removal so circular icons + horizontal labels stay readable at any graph size.
function relaxNodeOverlaps(nodes: ForceAtlasNodeElement[], minGapX: number, minGapY: number): void {
    const count = nodes.length;
    const dx = new Float64Array(count);
    const dy = new Float64Array(count);

    for (let iter = 0; iter < OVERLAP_RELAX_ITERATIONS; iter++) {
        dx.fill(0);
        dy.fill(0);
        for (let i = 0; i < count; i++) {
            const pi = nodes[i].points![0];
            for (let j = i + 1; j < count; j++) {
                const pj = nodes[j].points![0];
                const vx = pi[0] - pj[0];
                const vy = pi[1] - pj[1];
                const ellDist = Math.hypot(vx / minGapX, vy / minGapY);
                if (ellDist < 1) {
                    let pushX: number;
                    let pushY: number;
                    if (ellDist < 1e-4) {
                        const angle = (i * 31 + j * 17) * GOLDEN_ANGLE;
                        pushX = Math.cos(angle) * minGapX * 0.5;
                        pushY = Math.sin(angle) * minGapY * 0.5;
                    } else {
                        const factor = Math.min(1 / ellDist - 1, 2) * 0.25;
                        pushX = vx * factor;
                        pushY = vy * factor;
                    }
                    dx[i] += pushX;
                    dy[i] += pushY;
                    dx[j] -= pushX;
                    dy[j] -= pushY;
                }
            }
        }

        let maxMove = 0;
        for (let i = 0; i < count; i++) {
            const move = Math.hypot(dx[i], dy[i]);
            if (move > maxMove) {
                maxMove = move;
            }
            const [x, y] = nodes[i].points![0];
            nodes[i].points = [[x + dx[i], y + dy[i]]];
        }
        if (maxMove < 0.5) {
            break;
        }
    }
}

function getMedian(values: number[]): number {
    if (values.length === 0) {
        return 0;
    }
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function layoutIncrementalNodes(
    existingNodes: ForceAtlasNodeElement[],
    newNodes: ForceAtlasNodeElement[],
    edges: ForceAtlasEdgeElement[]
): void {
    const existingMap = new Map<string, ForceAtlasNodeElement>();
    existingNodes.forEach((node) => existingMap.set(node.id, node));

    const fallbackAnchor = getNodesCentroid(existingNodes);
    const anchorInfoMap = new Map<string, { anchor: Point; anchorIds: string[] }>();
    const groupByAnchorKey = new Map<string, ForceAtlasNodeElement[]>();

    newNodes.forEach((node) => {
        const connectedExisting: ForceAtlasNodeElement[] = [];
        const seen = new Set<string>();
        edges.forEach((edge) => {
            const neighborId = edge.source === node.id ? edge.target : edge.target === node.id ? edge.source : null;
            if (neighborId && existingMap.has(neighborId) && !seen.has(neighborId)) {
                seen.add(neighborId);
                connectedExisting.push(existingMap.get(neighborId)!);
            }
        });

        const anchor = connectedExisting.length > 0 ? getNodesCentroid(connectedExisting) : fallbackAnchor;
        const anchorIds = connectedExisting.map((item) => item.id).sort();
        const groupKey = anchorIds.length > 0 ? anchorIds.join('|') : '__centroid__';
        anchorInfoMap.set(node.id, { anchor, anchorIds });

        const group = groupByAnchorKey.get(groupKey) || [];
        group.push(node);
        groupByAnchorKey.set(groupKey, group);
    });

    groupByAnchorKey.forEach((group) => {
        const { anchor, anchorIds } = anchorInfoMap.get(group[0].id)!;
        const occupiedAngles = getOccupiedAngles(anchor, anchorIds, existingNodes, edges);
        const angles = pickSpreadAngles(group.length, occupiedAngles);
        group.forEach((node, index) => {
            const angle = angles[index];
            node.points = [[anchor[0] + Math.cos(angle) * INCREMENTAL_NODE_RADIUS, anchor[1] + Math.sin(angle) * INCREMENTAL_NODE_RADIUS]];
        });
    });

    // Locally relax only newly added nodes so existing/dragged node positions remain fixed.
    const allNodes = [...existingNodes, ...newNodes];
    for (let iter = 0; iter < INCREMENTAL_RELAX_ITERATIONS; iter++) {
        let moved = false;
        newNodes.forEach((node) => {
            const pos = node.points![0];
            let dx = 0;
            let dy = 0;

            allNodes.forEach((other) => {
                if (other.id === node.id || !other.points?.length) {
                    return;
                }
                const otherPos = other.points[0];
                const vx = pos[0] - otherPos[0];
                const vy = pos[1] - otherPos[1];
                const ellDist = Math.hypot(vx / LAYOUT_NODE_MIN_GAP_X, vy / LAYOUT_NODE_MIN_GAP_Y);
                if (ellDist < 1) {
                    if (ellDist < 1e-4) {
                        const fallbackAngle = (node.id.charCodeAt(0) % 12) * GOLDEN_ANGLE;
                        dx += Math.cos(fallbackAngle) * LAYOUT_NODE_MIN_GAP_X * 0.5;
                        dy += Math.sin(fallbackAngle) * LAYOUT_NODE_MIN_GAP_Y * 0.5;
                    } else {
                        const factor = Math.min(1 / ellDist - 1, 2) * 0.5;
                        dx += vx * factor;
                        dy += vy * factor;
                    }
                }
            });

            const { anchor } = anchorInfoMap.get(node.id)!;
            const ax = pos[0] + dx - anchor[0];
            const ay = pos[1] + dy - anchor[1];
            const anchorDist = Math.hypot(ax, ay);
            if (anchorDist > INCREMENTAL_MAX_RADIUS) {
                const pull = (anchorDist - INCREMENTAL_MAX_RADIUS) * 0.25;
                dx -= (ax / anchorDist) * pull;
                dy -= (ay / anchorDist) * pull;
            }

            if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
                node.points = [[pos[0] + dx, pos[1] + dy]];
                moved = true;
            }
        });
        if (!moved) {
            break;
        }
    }
}

function getNodesCentroid(nodes: ForceAtlasNodeElement[]): Point {
    if (nodes.length === 0) {
        return [0, 0];
    }
    let sumX = 0;
    let sumY = 0;
    nodes.forEach((node) => {
        const pt = node.points?.[0] || [0, 0];
        sumX += pt[0];
        sumY += pt[1];
    });
    return [sumX / nodes.length, sumY / nodes.length];
}

function getOccupiedAngles(
    anchor: Point,
    anchorIds: string[],
    existingNodes: ForceAtlasNodeElement[],
    edges: ForceAtlasEdgeElement[]
): number[] {
    const anchorIdSet = new Set(anchorIds);
    const neighborIds = new Set<string>();
    edges.forEach((edge) => {
        if (anchorIdSet.has(edge.source) && !anchorIdSet.has(edge.target)) {
            neighborIds.add(edge.target);
        } else if (anchorIdSet.has(edge.target) && !anchorIdSet.has(edge.source)) {
            neighborIds.add(edge.source);
        }
    });

    const angles: number[] = [];
    existingNodes.forEach((node) => {
        if (anchorIdSet.has(node.id) || !node.points?.length) {
            return;
        }
        if (neighborIds.size > 0 && !neighborIds.has(node.id)) {
            return;
        }
        const [x, y] = node.points[0];
        if (Math.hypot(x - anchor[0], y - anchor[1]) > 1) {
            let angle = Math.atan2(y - anchor[1], x - anchor[0]);
            if (angle < 0) {
                angle += Math.PI * 2;
            }
            angles.push(angle);
        }
    });
    return angles.sort((a, b) => a - b);
}

function pickSpreadAngles(count: number, occupiedAngles: number[]): number[] {
    const twoPi = Math.PI * 2;
    if (occupiedAngles.length === 0) {
        return Array.from({ length: count }, (_, i) => (twoPi * i) / count);
    }

    let bestStart = occupiedAngles[0];
    let maxGap = 0;
    for (let i = 0; i < occupiedAngles.length; i++) {
        const current = occupiedAngles[i];
        const next = i === occupiedAngles.length - 1 ? occupiedAngles[0] + twoPi : occupiedAngles[i + 1];
        const gap = next - current;
        if (gap > maxGap) {
            maxGap = gap;
            bestStart = current;
        }
    }

    const step = maxGap / (count + 1);
    return Array.from({ length: count }, (_, i) => bestStart + step * (i + 1));
}
