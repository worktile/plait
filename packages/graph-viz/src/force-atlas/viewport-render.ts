import { CommonElementFlavour } from '@plait/common';
import {
    ListRender,
    NODE_TO_INDEX,
    NODE_TO_PARENT,
    PlaitBoard,
    PlaitChildrenContext,
    PlaitElement,
    Point,
    createG,
    createPath,
    getSelectedElements,
    getViewportOrigination
} from '@plait/core';
import { ForceAtlasElement, ForceAtlasNodeElement } from '../interfaces';
import {
    FORCE_ATLAS_DETAIL_ZOOM,
    DEFAULT_LINE_STYLES,
    DEFAULT_NODE_BACKGROUND_COLOR,
    DEFAULT_NODE_SIZE,
    NODE_CLASS_NAME,
    SECOND_DEPTH_NODE_ALPHA
} from './constants';
import { ForceAtlasNodeGenerator } from './generators/node.generator';
import { EdgeDirection } from './types';
import { getEdgePathData } from './utils/draw';
import { getEdgeDirection } from './utils/edge';
import { getGraphIndex } from './utils/graph-index';
import { onForceAtlasViewportZoomChange } from './utils/viewport';

const BUFFER = 96;
const DETAIL_LIMIT = 160;
const MAX_OFFSCREEN_EDGES_PER_NODE = 8;
const renderers = new WeakMap<ForceAtlasElement, ViewportRender>();

export function previewNodeMove(graph: ForceAtlasElement, id: string, point?: Point) {
    const renderer = renderers.get(graph);
    if (!renderer) return false;
    renderer.preview(id, point);
    return true;
}

class VisibleNode extends CommonElementFlavour {
    private generator?: ForceAtlasNodeGenerator;
    private dot?: SVGCircleElement;
    private drawn?: ForceAtlasNodeElement;
    private opacity?: number;

    draw(node: ForceAtlasNodeElement, detailed: boolean, active: boolean, opacity: number) {
        if (
            this.drawn === node &&
            this.opacity === opacity &&
            detailed === !!this.generator &&
            (!detailed || this.generator?.getLastData()?.isActive === active)
        )
            return;
        const group = this.getElementG();
        if (detailed) {
            this.dot?.remove();
            this.dot = undefined;
            this.generator ??= new ForceAtlasNodeGenerator(this.board);
            this.generator.processDrawing(node, group, { isActive: active, opacity });
        } else {
            this.generator?.destroy();
            this.generator = undefined;
            if (!this.dot) {
                this.dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                this.dot.classList.add(NODE_CLASS_NAME);
                this.dot.setAttribute('cursor', 'pointer');
                group.append(this.dot);
            }
            const [x, y] = node.points![0];
            this.dot.setAttribute('cx', String(x));
            this.dot.setAttribute('cy', String(y));
            this.dot.setAttribute('r', String((node.size ?? DEFAULT_NODE_SIZE) / 2));
            this.dot.setAttribute('fill', node.styles?.fill || DEFAULT_NODE_BACKGROUND_COLOR);
            this.dot.setAttribute('opacity', String(opacity));
        }
        this.drawn = node;
        this.opacity = opacity;
    }

    override destroy() {
        this.generator?.destroy();
        super.destroy();
    }
}

// Keep model indices (including offscreen nodes) independent of SVG child order.
// Only visible nodes and the current selection need Plait element refs.
export class ViewportRender extends ListRender {
    private graph!: ForceAtlasElement;
    private mounted = new Map<string, VisibleNode>();
    private paths = new Map<EdgeDirection, SVGPathElement>();
    private layer = createG();
    private resize = new ResizeObserver(() => this.schedule());
    private unsubscribe?: () => void;
    private frame?: number;
    private selectedId?: string;
    private incoming = new Set<string>();
    private outgoing = new Set<string>();
    private detailed = false;
    private moving?: { id: string; point: Point };
    private readonly schedule = () => {
        if (this.frame !== undefined || !this.initialized) return;
        this.frame = requestAnimationFrame(() => {
            this.frame = undefined;
            if (!PlaitBoard.isAlive(this.host)) return;
            this.render();
        });
    };

    constructor(private host: PlaitBoard) {
        super(host);
        this.layer.setAttribute('pointer-events', 'none');
        for (const direction of [EdgeDirection.NONE, EdgeDirection.OUT, EdgeDirection.IN]) {
            const path = createPath();
            path.setAttribute('stroke', DEFAULT_LINE_STYLES.color[direction]);
            path.setAttribute('fill', 'none');
            path.setAttribute('opacity', String(DEFAULT_LINE_STYLES.opacity[direction]));
            path.setAttribute('vector-effect', 'non-scaling-stroke');
            this.layer.append(path);
            this.paths.set(direction, path);
        }
    }

    override initialize(children: PlaitElement[], context: PlaitChildrenContext) {
        this.initialized = true;
        PlaitBoard.getElementLowerHost(this.host).append(this.layer);
        const viewport = PlaitBoard.getViewportContainer(this.host);
        viewport.addEventListener('scroll', this.schedule, { passive: true });
        const unsubscribeZoom = onForceAtlasViewportZoomChange(this.host, this.schedule);
        this.unsubscribe = () => {
            viewport.removeEventListener('scroll', this.schedule);
            unsubscribeZoom();
        };
        this.resize.observe(PlaitBoard.getBoardContainer(this.host));
        this.setGraph(context.parent as ForceAtlasElement);
    }

    override update(children: PlaitElement[], context: PlaitChildrenContext) {
        if (!this.initialized) {
            this.initialize(children, context);
            return;
        }
        if (this.graph === context.parent) {
            this.schedule();
        } else {
            this.setGraph(context.parent as ForceAtlasElement);
        }
    }

    private setGraph(graph: ForceAtlasElement) {
        renderers.delete(this.graph);
        this.graph = graph;
        renderers.set(graph, this);
        this.moving = undefined;
        graph.children.forEach((child, index) => {
            NODE_TO_INDEX.set(child, index);
            NODE_TO_PARENT.set(child, graph);
        });
        this.render(true);
    }

    preview(id: string, point?: Point) {
        this.moving = point ? { id, point } : undefined;
        this.renderEdges();
        if (!point) this.schedule();
    }

    private getVisibleIds(nodes: ForceAtlasNodeElement[], selectedId?: string) {
        const zoom = this.host.viewport.zoom;
        const [left, top] = getViewportOrigination(this.host) ?? [0, 0];
        const { width, height } = PlaitBoard.getBoardContainer(this.host).getBoundingClientRect();
        const padding = BUFFER / zoom;
        const right = left + width / zoom + padding;
        const bottom = top + height / zoom + padding;
        const visible = new Set<string>();
        for (const node of nodes) {
            if (!node.points?.length) continue;
            const [x, y] = node.points[0];
            if (
                node.id === selectedId ||
                node.id === this.moving?.id ||
                (x >= left - padding && x <= right && y >= top - padding && y <= bottom)
            ) {
                visible.add(node.id);
            }
        }
        return visible;
    }

    private render(graphChanged = false) {
        const { nodes, edges, byId } = getGraphIndex(this.graph);
        const [selected] = getSelectedElements(this.host);
        const selectedId = selected && byId.has(selected.id) ? selected.id : undefined;
        const selectionChanged = selectedId !== this.selectedId;
        if (selectionChanged || graphChanged) {
            this.selectedId = selectedId;
            this.incoming.clear();
            this.outgoing.clear();
            for (const edge of edges) {
                if (edge.source === selectedId) this.outgoing.add(edge.target);
                if (edge.target === selectedId) this.incoming.add(edge.source);
            }
        }
        const visible = this.getVisibleIds(nodes, selectedId);
        let visibilityChanged = visible.size !== this.mounted.size;
        for (const [id, view] of this.mounted) {
            if (!visible.has(id)) {
                visibilityChanged = true;
                view.destroy();
                this.mounted.delete(id);
            }
        }
        const detailed = this.host.viewport.zoom >= FORCE_ATLAS_DETAIL_ZOOM && visible.size <= DETAIL_LIMIT;
        if (!graphChanged && !selectionChanged && !visibilityChanged && detailed === this.detailed) return;
        this.detailed = detailed;
        this.renderNodes(visible);
        this.renderEdges();
    }

    private renderNodes(visible: Set<string>) {
        const { byId } = getGraphIndex(this.graph);
        const selectedId = this.selectedId;
        const parent = PlaitElement.getElementG(this.graph);
        for (const id of visible) {
            const node = byId.get(id)!;
            const active = id === selectedId;
            let view = this.mounted.get(id);
            if (!view || view.context.parent !== this.graph || view.selected !== active) {
                view ??= new VisibleNode();
                view.context = {
                    board: this.host,
                    element: node,
                    parent: this.graph,
                    index: NODE_TO_INDEX.get(node)!,
                    selected: active,
                    hasThemeChanged: false
                };
                if (!view.initialized) {
                    view.initialize();
                    parent.append(view.getContainerG());
                    this.mounted.set(id, view);
                }
            }
            const highlighted = !selectedId || active || this.incoming.has(id) || this.outgoing.has(id);
            view.draw(node, this.detailed || active, active, highlighted ? 1 : SECOND_DEPTH_NODE_ALPHA);
        }
    }

    private renderEdges() {
        const { edges, byId } = getGraphIndex(this.graph);
        const selected = this.selectedId;
        const paths: string[][] = [[], [], []];
        const offscreenCounts = new Map<string, number>();
        const point = (id: string) => (id === this.moving?.id ? this.moving.point : byId.get(id)?.points?.[0]);
        for (const { source, target } of edges) {
            const hasSource = this.mounted.has(source);
            const hasTarget = this.mounted.has(target);
            if (!hasSource && !hasTarget) continue;
            const a = point(source);
            const b = point(target);
            if (!a || !b) continue;
            // SVG clips the link to the viewport. Bound only the extra spokes from a hub to offscreen neighbors.
            if (!hasSource || !hasTarget) {
                const id = hasSource ? source : target;
                const count = offscreenCounts.get(id) ?? 0;
                if (count >= MAX_OFFSCREEN_EDGES_PER_NODE) continue;
                offscreenCounts.set(id, count + 1);
            }
            const dir = getEdgeDirection(source === selected, target === selected);
            // Bend the outgoing link in a reciprocal pair so both colors remain visible.
            const bend = dir === EdgeDirection.OUT && this.incoming.has(target);
            paths[dir].push(source === target || bend ? getEdgePathData(a, b, dir, bend, source === target) : `M${a}L${b}`);
        }
        this.paths.forEach((path, direction) => {
            const d = paths[direction].join('');
            if (path.getAttribute('d') !== d) path.setAttribute('d', d);
        });
    }

    override destroy() {
        if (!this.initialized) return;
        this.initialized = false;
        if (this.frame !== undefined) cancelAnimationFrame(this.frame);
        this.frame = undefined;
        this.resize.disconnect();
        this.unsubscribe?.();
        this.unsubscribe = undefined;
        this.moving = undefined;
        renderers.delete(this.graph);
        this.layer.remove();
        for (const view of this.mounted.values()) view.destroy();
        this.mounted.clear();
    }
}
