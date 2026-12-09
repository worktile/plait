import { CommonElementFlavour } from '@plait/common';
import {
    BeforeContextChange,
    OnContextChanged,
    PlaitBoard,
    PlaitElement,
    PlaitPluginElementContext,
    cacheSelectedElements,
    getSelectedElements,
    updateViewBox,
    updateViewportOffset
} from '@plait/core';
import { ForceAtlasElement } from '../interfaces';
import { SECOND_DEPTH_NODE_ALPHA } from './constants';
import { clearForceAtlasEnteringElements, layoutForceAtlasNodes, markForceAtlasEnteringElements } from './utils/layout';
import { getEdges } from './utils/edge';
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
            const previousLength = previous.element.children?.length ?? 0;
            const currentLength = value.element.children?.length ?? 0;
            if (currentLength !== previousLength) {
                this.refreshNodesAppearance(value.element);
                updateViewBox(this.board);
                updateViewportOffset(this.board);
            }
            clearForceAtlasEnteringElements(this.board);
        }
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
