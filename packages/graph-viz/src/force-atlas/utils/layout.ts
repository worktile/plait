import { PlaitBoard, Point, Transforms, getSelectedElements, updateViewBox, updateViewportOffset } from '@plait/core';
import Graph from 'graphology';
import circular from 'graphology-layout/circular';
import forceAtlas2 from 'graphology-layout-forceatlas2';
import { ForceAtlasEdgeElement, ForceAtlasElement, ForceAtlasNodeElement } from '../../interfaces';
import {
    DEFAULT_INCREMENTAL_FADE_DURATION,
    DEFAULT_NODE_SIZE,
    INCREMENTAL_NODE_RADIUS,
    LARGE_GRAPH_NODE_COUNT,
    LAYOUT_IDEAL_EDGE_LENGTH_LARGE,
    LAYOUT_IDEAL_EDGE_LENGTH_SMALL,
    LAYOUT_NODE_MIN_GAP_X,
    LAYOUT_NODE_MIN_GAP_Y
} from '../constants';
import { layoutLargeNeighborhood } from './large-layout';
import { ViewportAnimationOptions, fitForceAtlasViewport, moveForceAtlasNodeToCenter, stopForceAtlasViewportAnimate } from './viewport';

const OVERLAP_RELAX_ITERATIONS = 80;
const INCREMENTAL_RELAX_ITERATIONS = 40;
const INCREMENTAL_MAX_RADIUS = 300;
const SMALL_GRAPH_NODE_COUNT = 15;
const GOLDEN_ANGLE = 2.399963229728653;
const EPSILON = 1e-3;
const NEAREST_SAMPLE_LIMIT = 200;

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

export type ForceAtlasRelayoutViewportMode = 'center' | 'fit' | 'none';

export interface RelayoutForceAtlasOptions extends ViewportAnimationOptions {
    graphId?: string;
    element?: ForceAtlasElement;
    viewport?: ForceAtlasRelayoutViewportMode;
}

function resolveTargetGraphIndex(board: PlaitBoard, options: RelayoutForceAtlasOptions): number {
    if (options.element) {
        const directIndex = board.children.indexOf(options.element);
        if (directIndex >= 0 && ForceAtlasElement.isForceAtlas(board.children[directIndex])) {
            return directIndex;
        }
        return board.children.findIndex((item) => ForceAtlasElement.isForceAtlas(item) && item.id === options.element!.id);
    }
    if (options.graphId) {
        return board.children.findIndex((item) => ForceAtlasElement.isForceAtlas(item) && item.id === options.graphId);
    }
    return board.children.findIndex((item) => ForceAtlasElement.isForceAtlas(item));
}

export function relayoutForceAtlas(board: PlaitBoard, options: RelayoutForceAtlasOptions = {}): void {
    const graphIndex = resolveTargetGraphIndex(board, options);
    if (graphIndex < 0) {
        return;
    }
    const graph = board.children[graphIndex] as ForceAtlasElement;
    const targetGraphId = graph.id;
    const children = graph.children || [];
    const nodes: ForceAtlasNodeElement[] = [];
    const edges: ForceAtlasEdgeElement[] = [];
    const nextChildren = children.slice();
    children.forEach((child, index) => {
        if (ForceAtlasElement.isForceAtlasNodeElement(child)) {
            const node = { ...child, points: undefined };
            nodes.push(node);
            nextChildren[index] = node;
        } else if (ForceAtlasElement.isForceAtlasEdgeElement(child)) {
            edges.push(child);
        }
    });
    if (nodes.length === 0) {
        return;
    }

    stopForceAtlasViewportAnimate(board);
    const activeId = getSelectedElements(board)[0]?.id;
    layoutForceAtlasNodes(nodes, edges, { optimizeLargeGraph: graph.optimizeLargeGraph, centerId: activeId });

    // Commit all positions in one operation to avoid copying the children array once per node.
    Transforms.setNode(board, { children: nextChildren }, [graphIndex]);
    const targetPoint = nodes.find((node) => node.id === activeId)?.points?.[0];
    const shouldAnimate = options.animate ?? true;
    const duration = options.duration;
    const viewportMode = options.viewport ?? 'center';
    Promise.resolve().then(() => {
        if (!PlaitBoard.isAlive(board)) {
            return;
        }
        updateViewBox(board);
        updateViewportOffset(board);
        if (viewportMode === 'none') {
            return;
        }
        const latestGraph = board.children.find((item) => ForceAtlasElement.isForceAtlas(item) && item.id === targetGraphId) as
            | ForceAtlasElement
            | undefined;
        const fitElements = latestGraph ? [latestGraph] : undefined;
        if (viewportMode === 'fit') {
            fitForceAtlasViewport(board, { animate: shouldAnimate, duration, elements: fitElements });
            return;
        }
        if (targetPoint) {
            moveForceAtlasNodeToCenter(board, targetPoint, { animate: shouldAnimate, duration });
        } else {
            fitForceAtlasViewport(board, { animate: shouldAnimate, duration, elements: fitElements });
        }
    });
}

export function layoutForceAtlasNodes(
    nodes: ForceAtlasNodeElement[],
    edges: ForceAtlasEdgeElement[],
    options: { optimizeLargeGraph?: boolean; centerId?: string } = {}
): void {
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

    if (options.optimizeLargeGraph && nodes.length > LARGE_GRAPH_NODE_COUNT) {
        layoutLargeNeighborhood(nodes, options.centerId);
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

    const iterations = nodeCount > 300 ? 120 : nodeCount > 100 ? 200 : 500;
    const positions = forceAtlas2(graph, { iterations, settings });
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
        const sampleCount = Math.min(nodes.length, NEAREST_SAMPLE_LIMIT);
        for (let i = 0; i < sampleCount; i++) {
            const p1 = nodes[i].points![0];
            let nearest = Infinity;
            for (let j = 0; j < sampleCount; j++) {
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

function insertSpatialGrid(grid: Map<string, number[]>, cellX: number, cellY: number, index: number): void {
    const key = `${cellX},${cellY}`;
    let bucket = grid.get(key);
    if (!bucket) {
        bucket = [];
        grid.set(key, bucket);
    }
    bucket.push(index);
}

// Label-aware anisotropic overlap removal so circular icons + horizontal labels stay readable at any graph size.
function relaxNodeOverlaps(nodes: ForceAtlasNodeElement[], minGapX: number, minGapY: number): void {
    const count = nodes.length;
    const xs = new Float64Array(count);
    const ys = new Float64Array(count);
    for (let i = 0; i < count; i++) {
        xs[i] = nodes[i].points![0][0];
        ys[i] = nodes[i].points![0][1];
    }
    const invGapX = 1 / minGapX;
    const invGapY = 1 / minGapY;
    const dx = new Float64Array(count);
    const dy = new Float64Array(count);
    const grid = new Map<string, number[]>();

    for (let iter = 0; iter < OVERLAP_RELAX_ITERATIONS; iter++) {
        dx.fill(0);
        dy.fill(0);
        grid.clear();
        for (let i = 0; i < count; i++) {
            insertSpatialGrid(grid, Math.floor(xs[i] * invGapX), Math.floor(ys[i] * invGapY), i);
        }
        for (let i = 0; i < count; i++) {
            const cellX = Math.floor(xs[i] * invGapX);
            const cellY = Math.floor(ys[i] * invGapY);
            for (let ox = -1; ox <= 1; ox++) {
                for (let oy = -1; oy <= 1; oy++) {
                    const bucket = grid.get(`${cellX + ox},${cellY + oy}`);
                    if (!bucket) {
                        continue;
                    }
                    for (let k = 0; k < bucket.length; k++) {
                        const j = bucket[k];
                        if (j <= i) {
                            continue;
                        }
                        const vx = xs[i] - xs[j];
                        if (vx >= minGapX || vx <= -minGapX) {
                            continue;
                        }
                        const vy = ys[i] - ys[j];
                        if (vy >= minGapY || vy <= -minGapY) {
                            continue;
                        }
                        const nx = vx * invGapX;
                        const ny = vy * invGapY;
                        const distSq = nx * nx + ny * ny;
                        if (distSq < 1) {
                            let pushX: number;
                            let pushY: number;
                            if (distSq < 1e-8) {
                                const angle = (i * 31 + j * 17) * GOLDEN_ANGLE;
                                pushX = Math.cos(angle) * minGapX * 0.5;
                                pushY = Math.sin(angle) * minGapY * 0.5;
                            } else {
                                const factor = Math.min(1 / Math.sqrt(distSq) - 1, 2) * 0.25;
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
            }
        }

        let maxMove = 0;
        for (let i = 0; i < count; i++) {
            const move = Math.hypot(dx[i], dy[i]);
            if (move > maxMove) {
                maxMove = move;
            }
            xs[i] += dx[i];
            ys[i] += dy[i];
        }
        if (maxMove < 0.5) {
            break;
        }
    }

    for (let i = 0; i < count; i++) {
        nodes[i].points = [[xs[i], ys[i]]];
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
    const invGapX = 1 / LAYOUT_NODE_MIN_GAP_X;
    const invGapY = 1 / LAYOUT_NODE_MIN_GAP_Y;
    const grid = new Map<string, number[]>();
    for (let iter = 0; iter < INCREMENTAL_RELAX_ITERATIONS; iter++) {
        let moved = false;
        grid.clear();
        for (let i = 0; i < allNodes.length; i++) {
            const pt = allNodes[i].points?.[0];
            if (pt) {
                insertSpatialGrid(grid, Math.floor(pt[0] * invGapX), Math.floor(pt[1] * invGapY), i);
            }
        }
        newNodes.forEach((node) => {
            const pos = node.points![0];
            let dx = 0;
            let dy = 0;
            const cellX = Math.floor(pos[0] * invGapX);
            const cellY = Math.floor(pos[1] * invGapY);

            for (let ox = -1; ox <= 1; ox++) {
                for (let oy = -1; oy <= 1; oy++) {
                    const bucket = grid.get(`${cellX + ox},${cellY + oy}`);
                    if (!bucket) {
                        continue;
                    }
                    for (let k = 0; k < bucket.length; k++) {
                        const other = allNodes[bucket[k]];
                        if (other.id === node.id || !other.points?.length) {
                            continue;
                        }
                        const otherPos = other.points[0];
                        const vx = pos[0] - otherPos[0];
                        if (vx >= LAYOUT_NODE_MIN_GAP_X || vx <= -LAYOUT_NODE_MIN_GAP_X) {
                            continue;
                        }
                        const vy = pos[1] - otherPos[1];
                        if (vy >= LAYOUT_NODE_MIN_GAP_Y || vy <= -LAYOUT_NODE_MIN_GAP_Y) {
                            continue;
                        }
                        const nx = vx * invGapX;
                        const ny = vy * invGapY;
                        const distSq = nx * nx + ny * ny;
                        if (distSq < 1) {
                            if (distSq < 1e-8) {
                                const fallbackAngle = (node.id.charCodeAt(0) % 12) * GOLDEN_ANGLE;
                                dx += Math.cos(fallbackAngle) * LAYOUT_NODE_MIN_GAP_X * 0.5;
                                dy += Math.sin(fallbackAngle) * LAYOUT_NODE_MIN_GAP_Y * 0.5;
                            } else {
                                const factor = Math.min(1 / Math.sqrt(distSq) - 1, 2) * 0.5;
                                dx += vx * factor;
                                dy += vy * factor;
                            }
                        }
                    }
                }
            }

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
