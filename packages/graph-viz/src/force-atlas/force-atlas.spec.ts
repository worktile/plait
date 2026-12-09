import {
    ELEMENT_TO_REF,
    NODE_TO_CONTAINER_G,
    NODE_TO_G,
    ListRender,
    PlaitBoard,
    PlaitElement,
    Point,
    TestingBoardFixture,
    createG,
    getSelectedElements,
    setupTestingBoard,
    withHandPointer,
    withOptions,
    withSelection
} from '@plait/core';
import { PlaitCommonElementRef } from '@plait/common';
import { ForceAtlasEdgeElement, ForceAtlasElement, ForceAtlasNodeElement } from '../interfaces';
import { DEFAULT_NODE_SIZE, LAYOUT_NODE_MIN_GAP_X, LAYOUT_NODE_MIN_GAP_Y, NODE_WAVE_CLASS_NAME } from './constants';
import { ForceAtlasEdgeGenerator } from './generators/edge.generator';
import { ForceAtlasNodeGenerator } from './generators/node.generator';
import { layoutForceAtlasNodes, relayoutForceAtlas } from './utils/layout';
import { fitForceAtlasViewport, zoomForceAtlas } from './utils/viewport';
import { withForceAtlas } from './with-force-atlas';
import { ForceAtlasNodeIconBoard } from './with-node-icon';

describe('force-atlas', () => {
    describe('layoutForceAtlasNodes', () => {
        it('should compute initial positions and default sizes for all nodes', () => {
            const nodes: ForceAtlasNodeElement[] = [
                { id: 'n1', label: 'A', icon: 'file-fill', isActive: true },
                { id: 'n2', label: 'B', icon: 'file-fill' },
                { id: 'n3', label: 'C', icon: 'file-fill' }
            ];
            const edges: ForceAtlasEdgeElement[] = [
                { id: 'e1', source: 'n1', target: 'n2' },
                { id: 'e2', source: 'n2', target: 'n3' }
            ];

            layoutForceAtlasNodes(nodes, edges);

            nodes.forEach((node) => {
                expect(node.size).toBe(DEFAULT_NODE_SIZE);
                expect(node.points?.length).toBe(1);
                expect(Number.isFinite(node.points![0][0])).toBeTrue();
                expect(Number.isFinite(node.points![0][1])).toBeTrue();
            });
        });

        it('should keep comfortable non-overlapping spacing on dense cluster graphs', () => {
            const nodes: ForceAtlasNodeElement[] = [
                { id: 'home', label: '主页', icon: 'file-fill', isActive: true },
                { id: 'c', label: '页面C', icon: 'file-fill' },
                { id: 'a', label: '页面A', icon: 'file-fill' },
                { id: 'b', label: '页面B', icon: 'file-fill' },
                { id: 'back', label: '回流主页', icon: 'file-fill' },
                { id: 'd', label: '页面D', icon: 'file-fill' },
                { id: 'board', label: '画板', icon: 'file-fill' },
                { id: 'self', label: '自引用', icon: 'file-fill' }
            ];
            const edges: ForceAtlasEdgeElement[] = [
                { id: 'e1', source: 'home', target: 'c' },
                { id: 'e2', source: 'c', target: 'a' },
                { id: 'e3', source: 'home', target: 'a' },
                { id: 'e4', source: 'a', target: 'b' },
                { id: 'e5', source: 'home', target: 'b' },
                { id: 'e6', source: 'b', target: 'c' },
                { id: 'e7', source: 'home', target: 'back' },
                { id: 'e8', source: 'back', target: 'home' },
                { id: 'e9', source: 'back', target: 'd' },
                { id: 'e10', source: 'home', target: 'board' },
                { id: 'e11', source: 'home', target: 'home' },
                { id: 'e12', source: 'home', target: 'self' }
            ];

            layoutForceAtlasNodes(nodes, edges);

            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].points![0][0] - nodes[j].points![0][0];
                    const dy = nodes[i].points![0][1] - nodes[j].points![0][1];
                    const ellDist = Math.hypot(dx / LAYOUT_NODE_MIN_GAP_X, dy / LAYOUT_NODE_MIN_GAP_Y);
                    expect(ellDist).toBeGreaterThanOrEqual(0.95);
                }
            }
        });

        it('should preserve existing node positions during incremental layout', () => {
            const nodes: ForceAtlasNodeElement[] = [
                { id: 'n1', label: 'A', icon: 'file-fill', points: [[100, 120]], size: 30 },
                { id: 'n2', label: 'B', icon: 'file-fill', points: [[320, 240]], size: 30 },
                { id: 'n3', label: 'C', icon: 'file-fill' },
                { id: 'n4', label: 'D', icon: 'file-fill' }
            ];
            const edges: ForceAtlasEdgeElement[] = [
                { id: 'e1', source: 'n1', target: 'n2' },
                { id: 'e2', source: 'n2', target: 'n3' },
                { id: 'e3', source: 'n2', target: 'n4' }
            ];

            layoutForceAtlasNodes(nodes, edges);

            expect(nodes[0].points).toEqual([[100, 120]]);
            expect(nodes[1].points).toEqual([[320, 240]]);
            expect(nodes[2].points?.length).toBe(1);
            expect(nodes[3].points?.length).toBe(1);
            const distBetweenNew = Math.hypot(
                nodes[2].points![0][0] - nodes[3].points![0][0],
                nodes[2].points![0][1] - nodes[3].points![0][1]
            );
            expect(distBetweenNew).toBeGreaterThan(30);
        });
    });

    describe('withForceAtlas & dragging', () => {
        let fixture: TestingBoardFixture;
        let board: PlaitBoard;
        let node1: ForceAtlasNodeElement;
        let node2: ForceAtlasNodeElement;
        let edge1: ForceAtlasEdgeElement;
        let graphElement: ForceAtlasElement;

        let edgeGenerator: ForceAtlasEdgeGenerator;

        beforeEach(() => {
            node1 = { id: 'n1', label: 'Node 1', icon: 'file-fill', size: 30, points: [[200, 200]], isActive: true };
            node2 = { id: 'n2', label: 'Node 2', icon: 'file-fill', size: 30, points: [[400, 300]] };
            edge1 = { id: 'e1', source: 'n1', target: 'n2' };
            graphElement = {
                id: 'graph-1',
                type: 'force-atlas',
                children: [node1, node2, edge1]
            };

            fixture = setupTestingBoard([withOptions, withSelection, withHandPointer, withForceAtlas], [graphElement], {
                selectedElements: [node1],
                withRoughSVG: true
            });
            board = fixture.board;

            [graphElement, node1, node2, edge1].forEach((el) => {
                const g = createG();
                NODE_TO_G.set(el, g);
                NODE_TO_CONTAINER_G.set(el, g);
            });
            edgeGenerator = new ForceAtlasEdgeGenerator(board);
            const edgeRef = new PlaitCommonElementRef();
            edgeRef.addGenerator(ForceAtlasEdgeGenerator.key, edgeGenerator);
            ELEMENT_TO_REF.set(edge1, edgeRef);
        });

        afterEach(() => {
            edgeGenerator.destroy();
            [graphElement, node1, node2, edge1].forEach((el) => {
                NODE_TO_G.delete(el);
                NODE_TO_CONTAINER_G.delete(el);
                ELEMENT_TO_REF.delete(el);
            });
            fixture.destroy();
        });

        it('should compute accurate bounding rectangles without pulling origin (0, 0)', () => {
            expect(board.getRectangle(node1)).toEqual({ x: 185, y: 185, width: 30, height: 30 });
            expect(board.getRectangle(graphElement)).toEqual({ x: 185, y: 185, width: 230, height: 130 });
        });

        it('should drag an unselected node to new position while keeping current selection unchanged', () => {
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: 400, clientY: 300 }));
            board.pointerMove(new PointerEvent('pointermove', { pointerId: 1, button: 0, clientX: 460, clientY: 350 }));
            board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: 460, clientY: 350 }));

            const updatedGraph = board.children[0] as ForceAtlasElement;
            const updatedNode2 = updatedGraph.children[1] as ForceAtlasNodeElement;
            expect(updatedNode2.points).toEqual([[460, 350]]);
            expect(getSelectedElements(board).map((el) => el.id)).toEqual(['n1']);
        });

        it('should not clear selection when clicking blank canvas area', () => {
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: 50, clientY: 50 }));
            board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: 50, clientY: 50 }));

            expect(getSelectedElements(board).map((el) => el.id)).toEqual(['n1']);
        });

        it('should render wave element for active node and destroy iconRef on generator destroy', () => {
            const destroySpy = jasmine.createSpy('destroy');
            (board as unknown as ForceAtlasNodeIconBoard).renderNodeIcon = () => ({
                destroy: destroySpy,
                update: () => {}
            });

            const generator = new ForceAtlasNodeGenerator(board);
            const hostG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            generator.processDrawing(node1, hostG, { isActive: true, opacity: 1 });

            expect(hostG.querySelector(`.${NODE_WAVE_CLASS_NAME}`)).not.toBeNull();

            generator.destroy();
            expect(destroySpy).toHaveBeenCalledTimes(1);
        });

        it('should incrementally add nodes and edges via ListRender without crashing when styles are recreated', () => {
            const renderGraph: ForceAtlasElement = {
                id: 'render-graph',
                type: 'force-atlas',
                children: [
                    { id: 'r1', label: 'R1', icon: 'file-fill', styles: { fill: '#6698ff' }, isActive: true },
                    { id: 'r2', label: 'R2', icon: 'file-fill', styles: { fill: '#6698ff' } },
                    { id: 'r1-r2', source: 'r1', target: 'r2' }
                ]
            };
            const renderFixture = setupTestingBoard([withOptions, withSelection, withHandPointer, withForceAtlas], [renderGraph], {
                withRoughSVG: true
            });
            const renderBoard = renderFixture.board;
            (renderBoard as unknown as ForceAtlasNodeIconBoard).renderNodeIcon = () => ({
                destroy: () => {},
                update: () => {}
            });

            const listRender = new ListRender(renderBoard);
            const parentG = PlaitBoard.getElementHost(renderBoard);
            listRender.initialize(renderBoard.children, { board: renderBoard, parent: renderBoard, parentG });

            const initialNodes = renderGraph.children.filter((c) =>
                ForceAtlasElement.isForceAtlasNodeElement(c)
            ) as ForceAtlasNodeElement[];
            const savedPos1: Point = [initialNodes[0].points![0][0], initialNodes[0].points![0][1]];
            const savedPos2: Point = [initialNodes[1].points![0][0], initialNodes[1].points![0][1]];

            // Simulate incremental data fetch rebuilding node/edge objects with fresh styles literals + a new node & edge
            const nextGraph: ForceAtlasElement = {
                id: 'render-graph',
                type: 'force-atlas',
                children: [
                    {
                        id: 'r1',
                        label: 'R1',
                        icon: 'file-fill',
                        styles: { fill: '#6698ff' },
                        points: [savedPos1],
                        size: initialNodes[0].size
                    },
                    {
                        id: 'r2',
                        label: 'R2',
                        icon: 'file-fill',
                        styles: { fill: '#6698ff' },
                        points: [savedPos2],
                        size: initialNodes[1].size
                    },
                    { id: 'r3', label: 'R3', icon: 'file-fill', styles: { fill: '#ff9900' } },
                    { id: 'r1-r2', source: 'r1', target: 'r2' },
                    { id: 'r2-r3', source: 'r2', target: 'r3' }
                ]
            };
            renderBoard.children = [nextGraph];

            expect(() => {
                listRender.update(renderBoard.children, { board: renderBoard, parent: renderBoard, parentG });
            }).not.toThrow();

            const nextNodes = nextGraph.children.filter((c) => ForceAtlasElement.isForceAtlasNodeElement(c)) as ForceAtlasNodeElement[];
            const nextEdges = nextGraph.children.filter((c) => ForceAtlasElement.isForceAtlasEdgeElement(c)) as ForceAtlasEdgeElement[];
            expect(nextNodes.length).toBe(3);
            expect(nextEdges.length).toBe(2);
            expect(nextNodes[0].points).toEqual([savedPos1]);
            expect(nextNodes[1].points).toEqual([savedPos2]);
            expect(nextNodes[2].points?.length).toBe(1);
            expect(PlaitElement.hasMounted(nextNodes[2])).toBeTrue();
            expect(PlaitElement.hasMounted(nextEdges[1])).toBeTrue();

            listRender.destroy();
            renderFixture.destroy();
        });

        it('should relayout all nodes cleanly while keeping current selection', () => {
            // Drag node2 right on top of node1 to simulate messy layout
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: 400, clientY: 300 }));
            board.pointerMove(new PointerEvent('pointermove', { pointerId: 1, button: 0, clientX: 205, clientY: 205 }));
            board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: 205, clientY: 205 }));

            relayoutForceAtlas(board, { animate: false });

            const relaidGraph = board.children[0] as ForceAtlasElement;
            const relaidNodes = relaidGraph.children.filter((c) => ForceAtlasElement.isForceAtlasNodeElement(c)) as ForceAtlasNodeElement[];
            expect(relaidNodes.length).toBe(2);
            const dist = Math.hypot(
                relaidNodes[0].points![0][0] - relaidNodes[1].points![0][0],
                relaidNodes[0].points![0][1] - relaidNodes[1].points![0][1]
            );
            expect(dist).toBeGreaterThanOrEqual(150);
            expect(getSelectedElements(board).map((el) => el.id)).toEqual(['n1']);
        });

        it('should update zoom via zoomForceAtlas and fitForceAtlasViewport without animation', () => {
            spyOn(PlaitBoard.getBoardContainer(board), 'getBoundingClientRect').and.returnValue({
                x: 0,
                y: 0,
                top: 0,
                left: 0,
                right: 800,
                bottom: 600,
                width: 800,
                height: 600,
                toJSON: () => ({})
            } as DOMRect);
            board.viewport = { zoom: 1, origination: [0, 0] };
            zoomForceAtlas(board, 1.3, { animate: false });
            expect(board.viewport.zoom).toBeCloseTo(1.3, 2);
            fitForceAtlasViewport(board, { animate: false });
            expect(board.viewport.zoom).toBeCloseTo(1, 2);
            expect(board.viewport.origination?.[0]).toBeCloseTo(-100, 0);
            expect(board.viewport.origination?.[1]).toBeCloseTo(-50, 0);
        });
    });
});
