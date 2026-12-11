import { PlaitBoard, PlaitElement, Point, RectangleClient, getHitElementsByPoint, normalizePoint } from '@plait/core';
import { ForceAtlasElement, ForceAtlasNodeElement } from '../../interfaces';
import { getEdges, getEdgesInSourceOrTarget } from './edge';
import { AnimateOption, PlaitCommonElementRef, animate, easeOutCubic } from '@plait/common';
import { ForceAtlasNodeGenerator } from '../generators/node.generator';
import { DEFAULT_NODE_ICON_COLOR, DEFAULT_NODE_SIZE, DEFAULT_NODE_WAVE_DURATION, NODE_ICON_FONT_SIZE } from '../constants';

export function getNodes(forceAtlasElement: ForceAtlasElement, andBack?: (edge: ForceAtlasNodeElement) => boolean) {
    return forceAtlasElement.children?.filter(
        (f) => ForceAtlasElement.isForceAtlasNodeElement(f) && (andBack?.(f) ?? true)
    ) as ForceAtlasNodeElement[];
}

export function getNodeById(id: string, forceAtlasElement: ForceAtlasElement) {
    const node = getNodes(forceAtlasElement, (node) => node.id === id)?.[0];
    if (!node) {
        throw new Error('can not find node.');
    }
    return node;
}

export function getIsNodeActive(id: string, selectElements: ForceAtlasNodeElement[]) {
    return selectElements.some((node) => node.id === id);
}

export function getNodeRectangle(node: ForceAtlasNodeElement): RectangleClient {
    if (!node.points?.length) {
        return { x: 0, y: 0, width: 0, height: 0 };
    }
    const { x, y } = normalizePoint(node.points[0]);
    const size = node.size ?? DEFAULT_NODE_SIZE;
    return {
        x: x - size / 2,
        y: y - size / 2,
        width: size,
        height: size
    };
}

export function isHitNode(node: ForceAtlasNodeElement, point: [Point, Point]) {
    if (!node.points?.length) {
        return false;
    }
    const hitFlowNode = RectangleClient.isHit(RectangleClient.getRectangleByPoints(point), getNodeRectangle(node));
    return hitFlowNode;
}

export function getHitForceAtlasNode(board: PlaitBoard, point: Point): ForceAtlasNodeElement | null {
    const hitElements = getHitElementsByPoint(board, point);
    if (hitElements.length > 0 && ForceAtlasElement.isForceAtlasNodeElement(hitElements[0])) {
        return hitElements[0];
    }
    return null;
}

export function getAssociatedNodesById(id: string, forceAtlasElement: ForceAtlasElement) {
    const edges = getEdgesInSourceOrTarget(id, forceAtlasElement);
    const nodes: ForceAtlasNodeElement[] = [];
    edges.forEach((edge) => {
        nodes.push(getNodeById(edge.source, forceAtlasElement));
        nodes.push(getNodeById(edge.target, forceAtlasElement));
    });
    return nodes;
}

export function getNodeGenerator(node: ForceAtlasNodeElement) {
    const edgeRef = PlaitElement.getElementRef<PlaitCommonElementRef>(node);
    return edgeRef?.getGenerator<ForceAtlasNodeGenerator>(ForceAtlasNodeGenerator.key);
}

export function isFirstDepthNode(currentNodeId: string, activeNodeId: string, forceAtlasElement: ForceAtlasElement) {
    const edges = getEdges(forceAtlasElement);
    return edges.some(
        (s) => (s.source === activeNodeId && s.target === currentNodeId) || (s.target === activeNodeId && s.source === currentNodeId)
    );
}

export function getNodeIcon(node: ForceAtlasNodeElement) {
    const iconItem = typeof node.icon === 'object' && node.icon.name ? node.icon : null;
    return {
        name: iconItem ? iconItem.name : (node.icon as string),
        fontSize: (iconItem && iconItem.fontSize) || NODE_ICON_FONT_SIZE,
        color: (iconItem && iconItem.color) || DEFAULT_NODE_ICON_COLOR
    };
}

export function playNodeWaveAnimate(
    waveCircle: SVGCircleElement,
    startRadius: number,
    endRadius: number,
    duration = DEFAULT_NODE_WAVE_DURATION
): AnimateOption {
    let stopped = false;
    let currentAnim: AnimateOption | null = null;

    const runCycle = () => {
        currentAnim = animate(
            (t: number) => {
                if (stopped) {
                    return;
                }
                const radius = startRadius + (endRadius - startRadius) * t;
                const opacity = 0.35 * (1 - t);
                waveCircle.setAttribute('r', `${radius}`);
                waveCircle.setAttribute('opacity', `${opacity}`);
            },
            duration,
            easeOutCubic,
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
