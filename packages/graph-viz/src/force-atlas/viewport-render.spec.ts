import {
    ListRender,
    PlaitBoard,
    PlaitElement,
    cacheSelectedElements,
    clearBoardElementHost,
    getSelectedElements,
    setupTestingBoard,
    withHandPointer,
    withOptions,
    withSelection
} from '@plait/core';
import { ForceAtlasElement, ForceAtlasNodeElement } from '../interfaces';
import { SECOND_DEPTH_NODE_ALPHA } from './constants';
import { withForceAtlas } from './with-force-atlas';
import { ForceAtlasNodeIconBoard } from './with-node-icon';
import { getHitForceAtlasNode } from './utils/node';
import { previewNodeMove } from './viewport-render';
import { relayoutForceAtlas } from './utils/layout';
import { fitForceAtlasViewport, zoomForceAtlas } from './utils/viewport';

function star(count: number): ForceAtlasElement {
    const nodes = Array.from({ length: count }, (_, i) => ({ id: 'n' + i, label: 'Page ' + i, icon: 'file-fill', isActive: i === 0 }));
    return {
        id: 'graph',
        type: 'force-atlas',
        optimizeLargeGraph: true,
        children: [...nodes, ...nodes.slice(1).map((n) => ({ id: 'edge' + n.id, source: n.id, target: 'n0' }))]
    };
}
const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

describe('force-atlas viewport', () => {
    function setup(count: number, enableOptimization = true) {
        const graph = star(count);
        if (!enableOptimization) delete graph.optimizeLargeGraph;
        const fixture = setupTestingBoard([withOptions, withSelection, withHandPointer, withForceAtlas], [graph], { withRoughSVG: true });
        const { board } = fixture;
        spyOn(PlaitBoard.getBoardContainer(board), 'getBoundingClientRect').and.returnValue(new DOMRect(0, 0, 1024, 650));
        board.viewport = { zoom: 1, origination: [-512, -325] };
        let icons = 0;
        (board as unknown as ForceAtlasNodeIconBoard).renderNodeIcon = () => {
            icons++;
            return {
                destroy: () => {
                    icons--;
                },
                update: () => {}
            };
        };
        const list = new ListRender(board);
        const parentG = PlaitBoard.getElementHost(board);
        const context = { board, parent: board, parentG };
        list.initialize(board.children, context);
        const update = () => list.update(board.children, context);
        const destroy = () => {
            list.destroy();
            fixture.destroy();
        };
        return { graph, board, parentG, icons: () => icons, update, destroy };
    }

    it('preserves the default renderer for graphs that did not opt in', () => {
        const { icons, destroy } = setup(101, false);
        try {
            expect(icons()).toBe(101);
        } finally {
            destroy();
        }
    });

    it('only dims nodes when the selection belongs to the current graph', async () => {
        const { graph, board, parentG, update, destroy } = setup(151);
        const opacity = () => parentG.querySelector('[plait-data-id="n1"] .force-atlas-node')?.getAttribute('opacity');
        try {
            const outside = { id: 'outside' };
            cacheSelectedElements(board, [outside]);
            update();
            await frame();
            expect(opacity()).toBe('1');
            expect(getSelectedElements(board)).toEqual([outside]);

            cacheSelectedElements(board, [graph.children[150]]);
            update();
            await frame();
            expect(opacity()).toBe(String(SECOND_DEPTH_NODE_ALPHA));

            board.children = [star(150)];
            update();
            expect(opacity()).toBe('1');
        } finally {
            destroy();
        }
    });

    it('detaches the scroll listener and releases views after the board host is cleared', () => {
        const { graph, board, icons, destroy } = setup(151);
        const viewport = PlaitBoard.getViewportContainer(board);
        const remove = spyOn(viewport, 'removeEventListener').and.callThrough();
        const layer = PlaitBoard.getElementLowerHost(board);
        clearBoardElementHost(board);
        destroy();
        expect(remove).toHaveBeenCalledWith('scroll', jasmine.any(Function));
        expect(layer.querySelector('path')).toBeNull();
        expect(icons()).toBe(0);
        expect(previewNodeMove(graph, 'n0')).toBeFalse();
    });

    it('restores one link layer and live viewport updates after repeated collapse and expand', async () => {
        const { board, graph, update, icons, destroy } = setup(151);
        try {
            const layer = PlaitBoard.getElementLowerHost(board);
            const last = graph.children[150];
            const [x, y] = last.points![0];
            for (let i = 0; i < 2; i++) {
                update();
                board.isExpanded = () => false;
                update();
                expect(layer.querySelectorAll('path').length).toBe(0);
                expect(icons()).toBe(0);
                board.isExpanded = () => true;
                update();
                await frame();
                expect(layer.querySelectorAll('path').length).toBe(3);
                expect(icons()).toBeGreaterThan(1);
                expect(previewNodeMove(graph, last.id)).toBeTrue();
            }
            board.viewport = { zoom: 1, origination: [x - 512, y - 325] };
            update();
            await frame();
            expect(PlaitElement.hasMounted(last)).toBeTrue();
        } finally {
            destroy();
        }
    });

    it('retains placed nodes on expansion and centers the selected node on explicit relayout', async () => {
        const { board, graph, update, destroy } = setup(151);
        try {
            const node = graph.children[1];
            const previous = node.points![0];
            cacheSelectedElements(board, [node]);
            board.children = [star(180)];
            update();
            await frame();
            expect(board.children[0].children![1].points![0]).toEqual(previous);
            relayoutForceAtlas(board, { animate: false, viewport: 'none' });
            update();
            await frame();
            expect(getSelectedElements(board)[0].id).toBe(node.id);
            expect(board.children[0].children![1].points![0]).toEqual([0, 0]);
        } finally {
            destroy();
        }
    });

    it('keeps the full model and mounts only nearby icons, then fits every page as SVG dots', async () => {
        const { graph, board, parentG, icons, update, destroy } = setup(1101);
        try {
            const last = graph.children[1100] as ForceAtlasNodeElement;
            const [x, y] = last.points![0];
            expect(graph.children.length).toBe(2201);
            expect(icons()).toBeGreaterThan(1);
            expect(icons()).toBeLessThan(100);
            expect(PlaitElement.hasMounted(last)).toBeFalse();
            expect(PlaitBoard.getElementLowerHost(board).querySelectorAll('path').length).toBe(3);
            board.viewport = { zoom: 1, origination: [x - 512, y - 325] };
            update();
            await frame();
            expect(PlaitElement.hasMounted(last)).toBeTrue();
            expect(PlaitBoard.findPath(board, last)).toEqual([0, 1100]);
            expect(getHitForceAtlasNode(board, [x, y])).toBe(last);
            expect(getSelectedElements(board)[0].id).toBe('n0');
            fitForceAtlasViewport(board, { animate: false });
            update();
            await frame();
            expect(parentG.querySelectorAll('.force-atlas-node').length).toBe(1101);
            expect(icons()).toBe(1);
            const fitZoom = board.viewport.zoom;
            zoomForceAtlas(board, fitZoom - 0.1, { animate: false });
            expect(fitZoom).toBeLessThan(0.1);
            expect(board.viewport.zoom).toBe(fitZoom);
            zoomForceAtlas(board, 1, { animate: false });
            expect(board.viewport.zoom).toBe(1);
            expect(last.points![0]).toEqual([x, y]);
            expect(getHitForceAtlasNode(board, [x, y])).toBe(last);
        } finally {
            destroy();
        }
        expect(icons()).toBe(0);
    });

    it('keeps visible pages connected when panning past an unmounted hub', async () => {
        const { graph, board, icons, update, destroy } = setup(1101);
        try {
            const hub = graph.children[0];
            const leaf = graph.children[1100];
            const [x, y] = leaf.points![0];
            const [other, outgoing, incoming] = PlaitBoard.getElementLowerHost(board).querySelectorAll('path');
            const segment = `M${leaf.points![0]}L${hub.points![0]}`;
            board.viewport = { zoom: 1, origination: [x - 512, y - 325] };
            update();
            await frame();
            expect(incoming.getAttribute('d')).toContain(segment);

            cacheSelectedElements(board, []);
            update();
            await frame();
            expect(PlaitElement.hasMounted(hub)).toBeFalse();
            expect(PlaitElement.hasMounted(leaf)).toBeTrue();
            expect(other.getAttribute('d')!.split('M').length - 1).toBe(icons());
            expect(other.getAttribute('d')).toContain(segment);

            cacheSelectedElements(board, [leaf]);
            update();
            await frame();
            expect(PlaitElement.hasMounted(hub)).toBeFalse();
            expect(outgoing.getAttribute('d')).toContain(segment);
            expect(other.getAttribute('d')!.split('M').length - 1).toBe(icons() - 1);

            board.viewport = { zoom: 1, origination: [-512, -325] };
            update();
            await frame();
            expect(PlaitElement.hasMounted(hub)).toBeTrue();
            expect(other.getAttribute('d')!.split('M').length).toBeLessThan(100);
        } finally {
            destroy();
        }
    });

    it('keeps reciprocal directions distinct and clears drag previews', async () => {
        const { graph, board, update, destroy } = setup(301);
        try {
            const last = graph.children[300] as ForceAtlasNodeElement;
            const [x, y] = last.points![0];
            const next = { ...graph, children: [...graph.children, { id: 'back', source: 'n0', target: 'n1' }] };
            board.children = [next];
            update();
            await frame();
            const [other, outgoing, incoming] = PlaitBoard.getElementLowerHost(board).querySelectorAll('path');
            expect(outgoing.getAttribute('d')).toContain('Q');
            expect(incoming.getAttribute('d')).toContain('L');
            cacheSelectedElements(board, [graph.children[1]]);
            update();
            await frame();
            expect(other.getAttribute('d')!.split('M').length).toBeLessThan(100);
            board.viewport = { zoom: 1, origination: [x - 512, y - 325] };
            update();
            await frame();
            expect(PlaitElement.hasMounted(last)).toBeTrue();
            expect(previewNodeMove(next, last.id, [0, 0])).toBeTrue();
            board.viewport = { zoom: 1, origination: [-512, -325] };
            update();
            await frame();
            expect(PlaitElement.hasMounted(last)).toBeTrue();
            previewNodeMove(next, last.id);
            await frame();
            expect(PlaitElement.hasMounted(last)).toBeFalse();
        } finally {
            destroy();
        }
    });

    it('preserves selection and coordinates across the viewport threshold in either direction', async () => {
        const { graph, board, icons, update, destroy } = setup(3);
        try {
            const position = graph.children[0].points;
            for (const count of [150, 3]) {
                board.children = [star(count)];
                update();
                await frame();
                expect(getSelectedElements(board)[0]).toBe(board.children[0].children![0]);
                expect(getSelectedElements(board)[0].points).toEqual(position);
            }
            expect(icons()).toBe(3);
        } finally {
            destroy();
        }
        expect(icons()).toBe(0);
    });
});
