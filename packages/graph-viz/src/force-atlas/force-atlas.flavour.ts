import { CommonElementFlavour } from '@plait/common';
import {
    BeforeContextChange,
    OnContextChanged,
    PlaitBoard,
    PlaitElement,
    PlaitPluginElementContext,
    Point,
    cacheSelectedElements,
    getSelectedElements,
    updateViewBox,
    updateViewportOffset
} from '@plait/core';
import { ForceAtlasEdgeElement, ForceAtlasElement, ForceAtlasNodeElement } from '../interfaces';
import { SECOND_DEPTH_NODE_ALPHA } from './constants';
import { EdgeGeneratorData } from './types';
import { clearForceAtlasEnteringElements, layoutForceAtlasNodes, markForceAtlasEnteringElements } from './utils/layout';
import { getEdgeGenerator, getEdgeGeneratorData, getEdges } from './utils/edge';
import { getNodeGenerator, getNodes, isFirstDepthNode } from './utils/node';

export class ForceAtlasFlavour
    extends CommonElementFlavour<ForceAtlasElement, PlaitBoard>
    implements BeforeContextChange<ForceAtlasElement, PlaitBoard>, OnContextChanged<ForceAtlasElement, PlaitBoard>
{
    constructor() {
        super();
    }

    initializeGraph(element: ForceAtlasElement = this.element, isInitial = false) {
        const nodes = getNodes(element);
        const edges = getEdges(element);
        layoutForceAtlasNodes(nodes, edges);

        if (isInitial) {
            const activeNode = nodes.find((node) => node.isActive);
            if (activeNode) {
                cacheSelectedElements(this.board, [activeNode]);
            }
            return;
        }

        // Keep cached selection pointing to the latest node instance when children are replaced incrementally.
        const selectedIds = new Set(getSelectedElements(this.board).map((item) => item.id));
        if (selectedIds.size > 0) {
            const latestSelected = nodes.filter((node) => selectedIds.has(node.id));
            if (latestSelected.length > 0) {
                cacheSelectedElements(this.board, latestSelected);
            }
        }
    }

    initialize(): void {
        super.initialize();
        this.initializeGraph(this.element, true);
    }

    beforeContextChange(value: PlaitPluginElementContext<ForceAtlasElement, PlaitBoard>) {
        if (this.initialized && value.element !== this.element) {
            const previousNodesById = new Map<string, ForceAtlasNodeElement>();
            getNodes(this.element).forEach((node) => previousNodesById.set(node.id, node));
            getNodes(value.element).forEach((node) => {
                const existing = previousNodesById.get(node.id);
                if (!existing) {
                    return;
                }
                if (!node.points?.length && existing.points?.length) {
                    node.points = [[existing.points[0][0], existing.points[0][1]]];
                }
                if (typeof node.size === 'undefined' && typeof existing.size !== 'undefined') {
                    node.size = existing.size;
                }
            });
            const previousIds = new Set((this.element.children || []).map((child) => child.id));
            const enteringIds = (value.element.children || []).filter((child) => !previousIds.has(child.id)).map((child) => child.id);
            markForceAtlasEnteringElements(this.board, enteringIds);
            this.initializeGraph(value.element, false);
        }
    }

    onContextChanged(
        value: PlaitPluginElementContext<ForceAtlasElement, PlaitBoard>,
        previous: PlaitPluginElementContext<ForceAtlasElement, PlaitBoard>
    ) {
        if (value.element !== previous.element) {
            const diff = this.diffTopology(previous.element, value.element);
            if (diff.hasTopologyChange || diff.movedNodeIds.size > 0) {
                if (diff.hasTopologyChange) {
                    this.refreshNodesAppearance(value.element);
                }
                this.refreshAffectedEdges(value.element, diff);
                updateViewBox(this.board);
                updateViewportOffset(this.board);
            }
            clearForceAtlasEnteringElements(this.board);
        }
    }

    private diffTopology(previous: ForceAtlasElement, current: ForceAtlasElement) {
        const prevNodes = new Map<string, ForceAtlasNodeElement>();
        getNodes(previous).forEach((node) => prevNodes.set(node.id, node));
        const currNodes = new Map<string, ForceAtlasNodeElement>();
        getNodes(current).forEach((node) => currNodes.set(node.id, node));

        let hasTopologyChange = prevNodes.size !== currNodes.size;
        const movedNodeIds = new Set<string>();
        const affectedNodeIds = new Set<string>();

        currNodes.forEach((node, id) => {
            const prevNode = prevNodes.get(id);
            if (!prevNode) {
                hasTopologyChange = true;
                affectedNodeIds.add(id);
            } else if (!Point.isEquals(prevNode.points?.[0], node.points?.[0])) {
                movedNodeIds.add(id);
                affectedNodeIds.add(id);
            }
        });
        prevNodes.forEach((_, id) => {
            if (!currNodes.has(id)) {
                hasTopologyChange = true;
                affectedNodeIds.add(id);
            }
        });

        const prevEdges = new Map<string, ForceAtlasEdgeElement>();
        getEdges(previous).forEach((edge) => prevEdges.set(edge.id, edge));
        const currEdges = new Map<string, ForceAtlasEdgeElement>();
        getEdges(current).forEach((edge) => currEdges.set(edge.id, edge));

        const addedEdgeIds = new Set<string>();
        currEdges.forEach((edge, id) => {
            const prevEdge = prevEdges.get(id);
            if (!prevEdge || prevEdge.source !== edge.source || prevEdge.target !== edge.target) {
                hasTopologyChange = true;
                if (!prevEdge) {
                    addedEdgeIds.add(id);
                }
                affectedNodeIds.add(edge.source);
                affectedNodeIds.add(edge.target);
            }
        });
        prevEdges.forEach((edge, id) => {
            const currEdge = currEdges.get(id);
            if (!currEdge || currEdge.source !== edge.source || currEdge.target !== edge.target) {
                hasTopologyChange = true;
                affectedNodeIds.add(edge.source);
                affectedNodeIds.add(edge.target);
            }
        });

        return { hasTopologyChange, movedNodeIds, affectedNodeIds, addedEdgeIds };
    }

    private isEdgeDataEqual(prev: EdgeGeneratorData | undefined, next: EdgeGeneratorData): boolean {
        if (!prev) {
            return false;
        }
        const sameLoopAngle =
            (prev.selfLoopAngle === undefined && next.selfLoopAngle === undefined) ||
            (prev.selfLoopAngle !== undefined &&
                next.selfLoopAngle !== undefined &&
                Math.abs(prev.selfLoopAngle - next.selfLoopAngle) < 1e-4);
        return (
            !!Point.isEquals(prev.startPoint, next.startPoint) &&
            !!Point.isEquals(prev.endPoint, next.endPoint) &&
            prev.direction === next.direction &&
            prev.isSourceActive === next.isSourceActive &&
            prev.isTargetActive === next.isTargetActive &&
            prev.isTargetSelf === next.isTargetSelf &&
            prev.startRadius === next.startRadius &&
            prev.endRadius === next.endRadius &&
            sameLoopAngle
        );
    }

    private refreshAffectedEdges(
        parent: ForceAtlasElement,
        diff: { affectedNodeIds: Set<string>; movedNodeIds: Set<string>; addedEdgeIds: Set<string> }
    ) {
        getEdges(parent).forEach((edge) => {
            if (diff.addedEdgeIds.has(edge.id) || !PlaitElement.hasMounted(edge)) {
                return;
            }
            const isSelfLoop = edge.source === edge.target;
            const isEndpointAffected = diff.affectedNodeIds.has(edge.source) || diff.affectedNodeIds.has(edge.target);
            if (!isEndpointAffected && !(isSelfLoop && diff.movedNodeIds.size > 0)) {
                return;
            }
            const edgeGenerator = getEdgeGenerator(edge);
            if (!edgeGenerator) {
                return;
            }
            const nextData = getEdgeGeneratorData(edge, this.board);
            if (this.isEdgeDataEqual(edgeGenerator.getCurrentData(), nextData)) {
                return;
            }
            edgeGenerator.destroy();
            edgeGenerator.processDrawing(edge, PlaitBoard.getElementLowerHost(this.board), nextData);
        });
    }

    private refreshNodesAppearance(parent: ForceAtlasElement) {
        const selectElements = getSelectedElements(this.board);
        const activeNodeId = selectElements[0]?.id;
        getNodes(parent).forEach((node) => {
            if (!PlaitElement.hasMounted(node)) {
                return;
            }
            const nodeGenerator = getNodeGenerator(node);
            if (!nodeGenerator) {
                return;
            }
            const isActive = activeNodeId === node.id;
            const isFirstDepth = !!activeNodeId && isFirstDepthNode(node.id, activeNodeId, parent);
            const opacity = !activeNodeId || isActive || isFirstDepth ? 1 : SECOND_DEPTH_NODE_ALPHA;
            const lastData = nodeGenerator.getLastData();
            if (lastData && lastData.isActive === isActive && lastData.opacity === opacity) {
                return;
            }
            nodeGenerator.destroy();
            nodeGenerator.processDrawing(node, PlaitElement.getElementG(node), {
                isActive,
                opacity
            });
        });
    }

    updateText(previousElement: ForceAtlasElement, currentElement: ForceAtlasElement) {}

    destroy(): void {
        super.destroy();
    }
}
