import { PlaitBoard, PlaitElement, PlaitNode, getSelectedElements } from '@plait/core';
import { ForceAtlasEdgeElement, ForceAtlasElement, ForceAtlasNodeElement } from '../../interfaces';
import { EdgeDirection, EdgeGeneratorData } from '../types';
import { AnimateOption, PlaitCommonElementRef, animate, linear } from '@plait/common';
import { ForceAtlasEdgeGenerator } from '../generators/edge.generator';
import { getIsNodeActive, getNodeById } from './node';
import { DEFAULT_ACTIVE_NODE_SIZE_MULTIPLIER, DEFAULT_NODE_SIZE } from '../constants';

export function getEdges(forceAtlasElement: ForceAtlasElement, andCallBack?: (edge: ForceAtlasEdgeElement) => boolean) {
    return forceAtlasElement.children?.filter(
        (f) => ForceAtlasElement.isForceAtlasEdgeElement(f) && (andCallBack?.(f) ?? true)
    ) as ForceAtlasEdgeElement[];
}

export function getEdgeById(id: string, forceAtlasElement: ForceAtlasElement) {
    const edge = getEdges(forceAtlasElement, (e) => e.id === id)?.[0];
    if (!edge) {
        throw new Error('can not find edge.');
    }
    return edge;
}

export function getEdgesInSourceOrTarget(id: string, forceAtlasElement: ForceAtlasElement) {
    const edges = getEdges(forceAtlasElement, (edge) => edge.source === id || edge.target === id);
    return edges;
}

export function getEdgeGenerator(edge: ForceAtlasEdgeElement) {
    const edgeRef = PlaitElement.getElementRef<PlaitCommonElementRef>(edge);
    return edgeRef?.getGenerator<ForceAtlasEdgeGenerator>(ForceAtlasEdgeGenerator.key);
}

export function getEdgeDirection(isSourceActive: boolean, isTargetActive: boolean) {
    if (isSourceActive) {
        return EdgeDirection.OUT;
    } else if (isTargetActive) {
        return EdgeDirection.IN;
    }
    return EdgeDirection.NONE;
}

function getNodeVisualRadius(node: ForceAtlasNodeElement, isActive: boolean): number {
    const baseSize = node.size ?? DEFAULT_NODE_SIZE;
    const diameter = isActive ? baseSize * DEFAULT_ACTIVE_NODE_SIZE_MULTIPLIER : baseSize;
    return diameter / 2;
}

function getBestSelfLoopAngle(node: ForceAtlasNodeElement, forceAtlasElement: ForceAtlasElement): number {
    const origin = node.points?.[0];
    if (!origin) {
        return -Math.PI / 2;
    }
    const twoPi = Math.PI * 2;
    const angles: number[] = [];
    getEdgesInSourceOrTarget(node.id, forceAtlasElement).forEach((edge) => {
        if (edge.source === edge.target) {
            return;
        }
        const neighborId = edge.source === node.id ? edge.target : edge.source;
        const neighbor = forceAtlasElement.children?.find(
            (item) => ForceAtlasElement.isForceAtlasNodeElement(item) && item.id === neighborId
        ) as ForceAtlasNodeElement | undefined;
        if (!neighbor?.points?.length) {
            return;
        }
        const [nx, ny] = neighbor.points[0];
        if (Math.hypot(nx - origin[0], ny - origin[1]) > 1) {
            let angle = Math.atan2(ny - origin[1], nx - origin[0]);
            if (angle < 0) {
                angle += twoPi;
            }
            angles.push(angle);
        }
    });
    if (angles.length === 0) {
        return -Math.PI / 2;
    }
    if (angles.length === 1) {
        return angles[0] + Math.PI;
    }
    angles.sort((a, b) => a - b);
    let bestMid = -Math.PI / 2;
    let maxGap = 0;
    for (let i = 0; i < angles.length; i++) {
        const cur = angles[i];
        const next = i === angles.length - 1 ? angles[0] + twoPi : angles[i + 1];
        const gap = next - cur;
        if (gap > maxGap) {
            maxGap = gap;
            bestMid = cur + gap / 2;
        }
    }
    return bestMid;
}

export function getEdgeGeneratorData(edge: ForceAtlasEdgeElement, board: PlaitBoard): EdgeGeneratorData {
    const forceAtlasElement = PlaitNode.parent(board, PlaitBoard.findPath(board, edge)) as ForceAtlasElement;
    const sourceNode = getNodeById(edge.source, forceAtlasElement);
    const targetNode = getNodeById(edge.target, forceAtlasElement);
    if (!sourceNode?.points || !targetNode?.points) {
        throw new Error("Source or target node doesn't have points");
    }
    const startPoint = sourceNode.points[0];
    const endPoint = targetNode.points[0];
    const selectElements = getSelectedElements(board) as ForceAtlasNodeElement[];
    const isSourceActive = getIsNodeActive(sourceNode.id, selectElements);
    const isTargetActive = getIsNodeActive(targetNode.id, selectElements);
    const direction = getEdgeDirection(isSourceActive, isTargetActive);
    const isTargetSelf = sourceNode.id === targetNode.id;
    const startRadius = getNodeVisualRadius(sourceNode, isSourceActive);
    const endRadius = getNodeVisualRadius(targetNode, isTargetActive);

    return {
        startPoint,
        endPoint,
        direction,
        isSourceActive,
        isTargetActive,
        isTargetSelf,
        startRadius,
        endRadius,
        ...(isTargetSelf ? { selfLoopAngle: getBestSelfLoopAngle(sourceNode, forceAtlasElement) } : {})
    };
}

export function playEdgeParticleAnimate(path: SVGPathElement, pointG: SVGGElement): AnimateOption {
    let stopped = false;
    let currentAnim: AnimateOption | null = null;

    const runCycle = () => {
        currentAnim = animate(
            (t: number) => {
                if (stopped) {
                    return;
                }
                const pathLength = path.getTotalLength();
                if (pathLength <= 0) {
                    return;
                }
                const point = path.getPointAtLength(t * pathLength);
                pointG.setAttribute('transform', `translate(${point.x}, ${point.y})`);
            },
            1000,
            linear,
            () => {
                if (!stopped) {
                    runCycle();
                }
            }
        );
    };

    runCycle();
    return {
        stop: () => {
            stopped = true;
            currentAnim?.stop();
            currentAnim = null;
        },
        start: () => {
            if (!stopped && currentAnim) {
                return;
            }
            stopped = false;
            runCycle();
        }
    };
}
