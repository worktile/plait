import { CommonElementFlavour } from '@plait/common';
import {
    OnContextChanged,
    PlaitBoard,
    PlaitElement,
    PlaitNode,
    PlaitPluginElementContext,
    Point,
    cacheSelectedElements,
    getSelectedElements
} from '@plait/core';
import { ForceAtlasElement, ForceAtlasNodeElement } from '../interfaces';
import { ForceAtlasNodeGenerator } from './generators/node.generator';
import { getEdgeGenerator, getEdgeGeneratorData, getEdgesInSourceOrTarget } from './utils/edge';
import { consumeForceAtlasEnteringElement, playFadeInAnimation } from './utils/layout';
import { getNodeGenerator, getNodes, isFirstDepthNode } from './utils/node';
import { SECOND_DEPTH_NODE_ALPHA } from './constants';

export class ForceAtlasNodeFlavour
    extends CommonElementFlavour<ForceAtlasNodeElement, PlaitBoard>
    implements OnContextChanged<ForceAtlasNodeElement, PlaitBoard>
{
    nodeGenerator!: ForceAtlasNodeGenerator;

    constructor() {
        super();
    }

    initializeGenerator() {
        this.nodeGenerator = new ForceAtlasNodeGenerator(this.board);
        this.getRef().addGenerator(ForceAtlasNodeGenerator.key, this.nodeGenerator);
    }

    initialize(): void {
        super.initialize();
        this.initializeGenerator();
        const parent = PlaitNode.parent(this.board, PlaitBoard.findPath(this.board, this.element)) as ForceAtlasElement;
        const selectElements = getSelectedElements(this.board);
        const activeNodeId = selectElements[0]?.id;
        const isActive = activeNodeId === this.element.id;
        const isFirstDepth = !!activeNodeId && isFirstDepthNode(this.element.id, activeNodeId, parent);
        this.nodeGenerator.processDrawing(this.element, this.getElementG(), {
            isActive,
            opacity: !activeNodeId || isActive || isFirstDepth ? 1 : SECOND_DEPTH_NODE_ALPHA
        });
        if (consumeForceAtlasEnteringElement(this.board, this.element.id)) {
            playFadeInAnimation(this.getElementG(), 1);
        }
    }

    onContextChanged(
        value: PlaitPluginElementContext<ForceAtlasNodeElement, PlaitBoard>,
        previous: PlaitPluginElementContext<ForceAtlasNodeElement, PlaitBoard>
    ) {
        if (value === previous) {
            return;
        }
        const parent = value.parent as unknown as ForceAtlasElement;
        const isSelectionChanged = value.selected !== previous.selected;
        const isElementChanged = value.element !== previous.element;

        if (isSelectionChanged) {
            if (value.selected) {
                cacheSelectedElements(this.board, [value.element]);
            }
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

            this.redrawAssociatedEdges(value.element.id, parent);
        }

        if (isElementChanged && this.hasNodeVisualChanged(value.element, previous.element)) {
            const selectElements = getSelectedElements(this.board);
            const activeNodeId = selectElements[0]?.id;
            const isActive = activeNodeId === value.element.id;
            const isFirstDepth = !!activeNodeId && isFirstDepthNode(value.element.id, activeNodeId, parent);
            const opacity = !activeNodeId || isActive || isFirstDepth ? 1 : SECOND_DEPTH_NODE_ALPHA;
            this.nodeGenerator.destroy();
            this.nodeGenerator.processDrawing(value.element, this.getElementG(), {
                isActive,
                opacity
            });
            if (!isSelectionChanged) {
                this.redrawAssociatedEdges(value.element.id, parent);
            }
        }
    }

    private isShallowEqualObject(a?: object, b?: object): boolean {
        if (a === b) {
            return true;
        }
        if (!a || !b) {
            return false;
        }
        const aRecord = a as Record<string, unknown>;
        const bRecord = b as Record<string, unknown>;
        const aKeys = Object.keys(aRecord);
        const bKeys = Object.keys(bRecord);
        if (aKeys.length !== bKeys.length) {
            return false;
        }
        return aKeys.every((key) => aRecord[key] === bRecord[key]);
    }

    private isIconEqual(a?: ForceAtlasNodeElement['icon'], b?: ForceAtlasNodeElement['icon']): boolean {
        if (a === b) {
            return true;
        }
        if (typeof a === 'object' && typeof b === 'object' && a !== null && b !== null) {
            return this.isShallowEqualObject(a, b);
        }
        return false;
    }

    private hasNodeVisualChanged(current: ForceAtlasNodeElement, previous: ForceAtlasNodeElement): boolean {
        return (
            !Point.isEquals(current.points?.[0], previous.points?.[0]) ||
            current.label !== previous.label ||
            !this.isIconEqual(current.icon, previous.icon) ||
            current.size !== previous.size ||
            !this.isShallowEqualObject(current.styles, previous.styles)
        );
    }

    private redrawAssociatedEdges(nodeId: string, parent: ForceAtlasElement) {
        const associatedEdges = getEdgesInSourceOrTarget(nodeId, parent);
        associatedEdges.forEach((edge) => {
            if (!PlaitElement.hasMounted(edge)) {
                return;
            }
            const edgeGenerator = getEdgeGenerator(edge);
            if (!edgeGenerator) {
                return;
            }
            edgeGenerator.destroy();
            edgeGenerator.processDrawing(edge, PlaitBoard.getElementLowerHost(this.board), getEdgeGeneratorData(edge, this.board));
        });
    }

    updateText(previousElement: ForceAtlasNodeElement, currentElement: ForceAtlasNodeElement) {}

    destroy(): void {
        this.nodeGenerator?.destroy();
        super.destroy();
    }
}
