import {
    BoardTransforms,
    ELEMENT_TO_REF,
    NODE_TO_CONTAINER_G,
    NODE_TO_G,
    ListRender,
    PlaitBoard,
    PlaitElement,
    Point,
    TestingBoardFixture,
    createG,
    Transforms,
    getSelectedElements,
    getViewportOrigination,
    setupTestingBoard,
    updateViewBox,
    updateViewportOffset,
    withHandPointer,
    withOptions,
    withSelection
} from '@plait/core';
import { PlaitCommonElementRef } from '@plait/common';
import { ForceAtlasEdgeElement, ForceAtlasElement, ForceAtlasNodeElement } from '../interfaces';
import {
    DEFAULT_NODE_SIZE,
    LAYOUT_NODE_MIN_GAP_X,
    LAYOUT_NODE_MIN_GAP_Y,
    NODE_CLASS_NAME,
    NODE_ICON_CLASS_NAME,
    NODE_WAVE_CLASS_NAME
} from './constants';
import { ForceAtlasEdgeGenerator } from './generators/edge.generator';
import { ForceAtlasNodeGenerator } from './generators/node.generator';
import { ForceAtlasNodeHoverEvent, onForceAtlasNodeHover, onForceAtlasNodeInteraction } from './utils/hover';
import { layoutForceAtlasNodes, relayoutForceAtlas } from './utils/layout';
import { getHitForceAtlasNode, playNodeWaveAnimate } from './utils/node';
import {
    fitForceAtlasViewport,
    getForceAtlasTransientZoom,
    moveForceAtlasNodeToCenter,
    onForceAtlasViewportZoomChange,
    stopForceAtlasViewportAnimate,
    zoomForceAtlas
} from './utils/viewport';
import { getEdgeGenerator } from './utils/edge';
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

        it('should resolve dragged node by graph and node id when graph data is replaced and reordered mid-drag', () => {
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: 400, clientY: 300 }));
            board.pointerMove(new PointerEvent('pointermove', { pointerId: 1, button: 0, clientX: 460, clientY: 350 }));

            const freshNode2: ForceAtlasNodeElement = { id: 'n2', label: 'Node 2', icon: 'file-fill', size: 30, points: [[400, 300]] };
            const freshNode1: ForceAtlasNodeElement = {
                id: 'n1',
                label: 'Node 1',
                icon: 'file-fill',
                size: 30,
                points: [[200, 200]],
                isActive: true
            };
            const freshEdge1: ForceAtlasEdgeElement = { id: 'e1', source: 'n1', target: 'n2' };
            const reorderedGraph: ForceAtlasElement = {
                id: 'graph-1',
                type: 'force-atlas',
                children: [freshNode2, freshNode1, freshEdge1]
            };
            board.children = [reorderedGraph];

            board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: 460, clientY: 350 }));

            const updatedGraph = board.children[0] as ForceAtlasElement;
            const updatedN2 = updatedGraph.children[0] as ForceAtlasNodeElement;
            const updatedN1 = updatedGraph.children[1] as ForceAtlasNodeElement;
            expect(updatedN2.id).toBe('n2');
            expect(updatedN2.points).toEqual([[460, 350]]);
            expect(updatedN1.id).toBe('n1');
            expect(updatedN1.points).toEqual([[200, 200]]);
        });

        it('should cancel drag commit when dragged node is removed mid-drag', () => {
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: 400, clientY: 300 }));
            board.pointerMove(new PointerEvent('pointermove', { pointerId: 1, button: 0, clientX: 460, clientY: 350 }));

            const remainingNode1: ForceAtlasNodeElement = {
                id: 'n1',
                label: 'Node 1',
                icon: 'file-fill',
                size: 30,
                points: [[200, 200]],
                isActive: true
            };
            board.children = [{ id: 'graph-1', type: 'force-atlas', children: [remainingNode1] }];

            expect(() => {
                board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: 460, clientY: 350 }));
                // Also verify cancel after removal does not recurse
                board.pointerDown(new PointerEvent('pointerdown', { pointerId: 2, button: 0, clientX: 200, clientY: 200 }));
                board.pointerMove(new PointerEvent('pointermove', { pointerId: 2, button: 0, clientX: 260, clientY: 250 }));
                board.children = [{ id: 'graph-1', type: 'force-atlas', children: [] }];
                board.pointerCancel(new PointerEvent('pointercancel', { pointerId: 2 }));
            }).not.toThrow();

            const updatedGraph = board.children[0] as ForceAtlasElement;
            expect(updatedGraph.children.length).toBe(0);
        });

        it('should forward clicks on elements owned by other plugins on a mixed board', async () => {
            const otherElement: PlaitElement = { id: 'other-1', type: 'custom-shape', points: [[100, 100]] };
            const mixedFixture = setupTestingBoard(
                [withOptions, withSelection, withHandPointer, withForceAtlas],
                [graphElement, otherElement],
                {
                    selectedElements: [node1],
                    withRoughSVG: true
                }
            );
            const mixedBoard = mixedFixture.board;
            const otherG = createG();
            NODE_TO_G.set(otherElement, otherG);
            NODE_TO_CONTAINER_G.set(otherElement, otherG);

            const prevIsHit = mixedBoard.isHit;
            mixedBoard.isHit = (el, pt) => {
                if (el.id === 'other-1') {
                    return Math.hypot(pt[0] - 100, pt[1] - 100) <= 20;
                }
                return prevIsHit(el, pt);
            };
            const prevGetRectangle = mixedBoard.getRectangle;
            mixedBoard.getRectangle = (el) => {
                if (el.id === 'other-1') {
                    return { x: 80, y: 80, width: 40, height: 40 };
                }
                return prevGetRectangle(el);
            };

            mixedBoard.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: 100, clientY: 100 }));
            mixedBoard.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: 100, clientY: 100 }));
            await Promise.resolve();

            expect(getSelectedElements(mixedBoard).map((el) => el.id)).toEqual(['other-1']);
            NODE_TO_G.delete(otherElement);
            NODE_TO_CONTAINER_G.delete(otherElement);
            mixedFixture.destroy();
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

        it('should relayout only the specified graphId and respect viewport none and fit modes', async () => {
            const secondNode1: ForceAtlasNodeElement = { id: 'g2-n1', label: 'G2-1', icon: 'file-fill', size: 30, points: [[900, 900]] };
            const secondNode2: ForceAtlasNodeElement = { id: 'g2-n2', label: 'G2-2', icon: 'file-fill', size: 30, points: [[905, 905]] };
            const secondGraph: ForceAtlasElement = {
                id: 'graph-2',
                type: 'force-atlas',
                children: [secondNode1, secondNode2, { id: 'g2-e1', source: 'g2-n1', target: 'g2-n2' }]
            };
            board.children = [graphElement, secondGraph];
            const boardContainer = PlaitBoard.getBoardContainer(board);
            const viewportContainer = PlaitBoard.getViewportContainer(board);
            const host = PlaitBoard.getHost(board);
            viewportContainer.appendChild(host);
            boardContainer.appendChild(viewportContainer);
            document.body.appendChild(boardContainer);
            boardContainer.style.width = '400px';
            boardContainer.style.height = '300px';
            viewportContainer.style.width = '400px';
            viewportContainer.style.height = '300px';
            viewportContainer.style.overflow = 'auto';
            board.viewport = { zoom: 1.25, origination: [12, 34] };

            relayoutForceAtlas(board, { graphId: 'graph-2', viewport: 'none', animate: false });
            await Promise.resolve();

            const firstGraphAfter = board.children[0] as ForceAtlasElement;
            const secondGraphAfter = board.children[1] as ForceAtlasElement;
            expect((firstGraphAfter.children[0] as ForceAtlasNodeElement).points).toEqual([[200, 200]]);
            expect((firstGraphAfter.children[1] as ForceAtlasNodeElement).points).toEqual([[400, 300]]);
            const g2Nodes = secondGraphAfter.children.filter((c) =>
                ForceAtlasElement.isForceAtlasNodeElement(c)
            ) as ForceAtlasNodeElement[];
            const g2Dist = Math.hypot(
                g2Nodes[0].points![0][0] - g2Nodes[1].points![0][0],
                g2Nodes[0].points![0][1] - g2Nodes[1].points![0][1]
            );
            expect(g2Dist).toBeGreaterThanOrEqual(150);
            expect(board.viewport.zoom).toBe(1.25);
            expect(board.viewport.origination).toEqual([12, 34]);

            // Explicit fit mode fits the target graph (centered around origin [0, 0] after 2-node layout)
            relayoutForceAtlas(board, { graphId: 'graph-2', viewport: 'fit', animate: false });
            await Promise.resolve();
            expect(board.viewport.zoom).toBeCloseTo(1, 2);
            expect(board.viewport.origination?.[0]).toBeCloseTo(-200, 0);
            expect(board.viewport.origination?.[1]).toBeCloseTo(-150, 0);
            boardContainer.remove();
        });

        it('should clean up playNodeWaveAnimate in constant stack space after many cycles', () => {
            let now = 0;
            let nextRafId = 1;
            const pending = new Map<number, FrameRequestCallback>();
            spyOn(window.performance, 'now').and.callFake(() => now);
            spyOn(window, 'requestAnimationFrame').and.callFake((cb: FrameRequestCallback) => {
                const id = nextRafId++;
                pending.set(id, cb);
                return id;
            });
            spyOn(window, 'cancelAnimationFrame').and.callFake((id: number) => {
                pending.delete(id);
            });

            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            const handle = playNodeWaveAnimate(circle, 15, 30, 100);

            for (let cycle = 0; cycle < 15000; cycle++) {
                const entries = Array.from(pending.entries());
                pending.clear();
                now += 200;
                entries.forEach(([, cb]) => cb(now));
            }

            expect(pending.size).toBe(1);
            expect(() => handle.stop()).not.toThrow();
            expect(pending.size).toBe(0);
        });

        it('should emit node hover and leave events via onForceAtlasNodeHover and ignore while dragging', () => {
            const container = PlaitBoard.getBoardContainer(board);
            const wrapper = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            wrapper.setAttribute('plait-data-id', 'n1');
            const nodeG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            nodeG.classList.add(NODE_CLASS_NAME);
            const iconEl = document.createElement('div');
            iconEl.classList.add(NODE_ICON_CLASS_NAME);
            nodeG.appendChild(iconEl);
            wrapper.appendChild(nodeG);
            container.appendChild(wrapper);

            const events: Array<ForceAtlasNodeHoverEvent | null> = [];
            const unsubscribe = onForceAtlasNodeHover(board, (evt) => events.push(evt));

            iconEl.dispatchEvent(new PointerEvent('pointerover', { bubbles: true }));
            expect(events.length).toBe(1);
            expect(events[0]?.node.id).toBe('n1');
            expect(events[0]?.anchor).toBe(iconEl);

            // Duplicate hover inside same node should not re-emit
            nodeG.dispatchEvent(new PointerEvent('pointerover', { bubbles: true }));
            expect(events.length).toBe(1);

            // Leaving node emits null
            iconEl.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, relatedTarget: container }));
            expect(events.length).toBe(2);
            expect(events[1]).toBeNull();

            // Wheel cancels active hover
            iconEl.dispatchEvent(new PointerEvent('pointerover', { bubbles: true }));
            expect(events.length).toBe(3);
            container.dispatchEvent(new WheelEvent('wheel', { bubbles: true }));
            expect(events.length).toBe(4);
            expect(events[3]).toBeNull();

            // Unsubscribe removes listeners
            unsubscribe();
            iconEl.dispatchEvent(new PointerEvent('pointerover', { bubbles: true }));
            expect(events.length).toBe(4);
            wrapper.remove();
        });

        it('should preview zoom animation frames without emitting set_viewport and commit once on completion or interrupt', () => {
            let now = 0;
            let nextRafId = 1;
            const pending = new Map<number, FrameRequestCallback>();
            spyOn(window.performance, 'now').and.callFake(() => now);
            spyOn(window, 'requestAnimationFrame').and.callFake((cb: FrameRequestCallback) => {
                const id = nextRafId++;
                pending.set(id, cb);
                return id;
            });
            spyOn(window, 'cancelAnimationFrame').and.callFake((id: number) => {
                pending.delete(id);
            });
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
            const setViewportOps: number[] = [];
            const origApply = board.apply;
            board.apply = (op) => {
                if (op.type === 'set_viewport') {
                    setViewportOps.push((op.newProperties as { zoom: number }).zoom);
                }
                origApply(op);
            };
            const zoomChanges: number[] = [];
            const unsubZoom = onForceAtlasViewportZoomChange(board, (z) => zoomChanges.push(z));

            zoomForceAtlas(board, 1.4, { animate: true, duration: 200 });

            // Mid-frame at 100ms: no set_viewport op emitted, transient zoom updated
            now = 100;
            const midEntries = Array.from(pending.entries());
            pending.clear();
            midEntries.forEach(([, cb]) => cb(now));
            expect(setViewportOps.length).toBe(0);
            expect(getForceAtlasTransientZoom(board)).toBeGreaterThan(1);
            expect(getForceAtlasTransientZoom(board)).toBeLessThan(1.4);
            expect(zoomChanges.length).toBe(1);

            // Final frame at 250ms: commits once
            now = 250;
            const endEntries = Array.from(pending.entries());
            pending.clear();
            endEntries.forEach(([, cb]) => cb(now));
            expect(setViewportOps.length).toBe(1);
            expect(setViewportOps[0]).toBeCloseTo(1.4, 2);

            // Interruption mid-animation commits current transient zoom once
            zoomForceAtlas(board, 1.8, { animate: true, duration: 200 });
            now = 350;
            const interruptMid = Array.from(pending.entries());
            pending.clear();
            interruptMid.forEach(([, cb]) => cb(now));
            expect(setViewportOps.length).toBe(1);
            const transientBeforeInterrupt = getForceAtlasTransientZoom(board);
            PlaitBoard.getViewportContainer(board).dispatchEvent(new WheelEvent('wheel', { bubbles: true }));
            expect(setViewportOps.length).toBe(2);
            expect(setViewportOps[1]).toBeCloseTo(transientBeforeInterrupt, 2);
            unsubZoom();
        });

        it('should preserve existing node positions on data-only updates and redraw affected self-loop geometry', () => {
            const s1: ForceAtlasNodeElement = { id: 's1', label: 'S1', icon: 'file-fill', points: [[100, 100]], size: 34, isActive: true };
            const selfLoop: ForceAtlasEdgeElement = { id: 's1-s1', source: 's1', target: 's1' };
            const initialGraph: ForceAtlasElement = {
                id: 'self-loop-graph',
                type: 'force-atlas',
                children: [s1, selfLoop]
            };
            const loopFixture = setupTestingBoard([withOptions, withSelection, withHandPointer, withForceAtlas], [initialGraph], {
                withRoughSVG: true
            });
            const loopBoard = loopFixture.board;
            (loopBoard as unknown as ForceAtlasNodeIconBoard).renderNodeIcon = () => ({
                destroy: () => {},
                update: () => {}
            });

            const listRender = new ListRender(loopBoard);
            const parentG = PlaitBoard.getElementHost(loopBoard);
            listRender.initialize(loopBoard.children, { board: loopBoard, parent: loopBoard, parentG });

            const initialLoopData = getEdgeGenerator(selfLoop)?.getCurrentData();
            const initialPathD = PlaitBoard.getElementLowerHost(loopBoard).querySelector('path')?.getAttribute('d');
            expect(initialLoopData?.selfLoopAngle).toBeCloseTo(-Math.PI / 2, 4);

            // Submit data-only update (without points/size on s1) adding a neighbor directly above s1
            const updatedS1: ForceAtlasNodeElement = { id: 's1', label: 'S1', icon: 'file-fill' };
            const neighborAbove: ForceAtlasNodeElement = { id: 's2', label: 'S2', icon: 'file-fill', points: [[100, -80]] };
            const updatedLoop: ForceAtlasEdgeElement = { id: 's1-s1', source: 's1', target: 's1' };
            const newEdge: ForceAtlasEdgeElement = { id: 's1-s2', source: 's1', target: 's2' };
            const updatedGraph: ForceAtlasElement = {
                id: 'self-loop-graph',
                type: 'force-atlas',
                children: [updatedS1, neighborAbove, updatedLoop, newEdge]
            };
            loopBoard.children = [updatedGraph];
            listRender.update(loopBoard.children, { board: loopBoard, parent: loopBoard, parentG });

            // Coordinates and size of s1 were preserved by Plait
            expect(updatedS1.points).toEqual([[100, 100]]);
            expect(updatedS1.size).toBe(34);

            // Self-loop angle and SVG path were recomputed to face away from the new neighbor
            const updatedLoopData = getEdgeGenerator(updatedLoop)?.getCurrentData();
            const updatedPathD = getEdgeGenerator(updatedLoop)?.g?.querySelector('path')?.getAttribute('d');
            expect(updatedLoopData?.selfLoopAngle).not.toBeCloseTo(initialLoopData!.selfLoopAngle!, 2);
            expect(updatedPathD).toBeTruthy();
            expect(updatedPathD).not.toEqual(initialPathD);

            listRender.destroy();
            loopFixture.destroy();
        });

        it('should bind in-place double-click to first clicked node and clear candidate on wheel or drag', () => {
            const clicked: string[] = [];
            const doubleClicked: string[] = [];
            const unsubscribe = onForceAtlasNodeInteraction(board, {
                onNodeClick: (node) => clicked.push(node.id),
                onNodeDoubleClick: (node) => doubleClicked.push(node.id)
            });

            // 1. Click node1 at (200, 200)
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: 200, clientY: 200 }));
            board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: 200, clientY: 200 }));
            expect(clicked).toEqual(['n1']);
            expect(doubleClicked).toEqual([]);

            // Simulate centering moving node2 under (200, 200) before second click
            Transforms.setNode(board, { points: [[50, 50]] }, [0, 0]);
            Transforms.setNode(board, { points: [[200, 200]] }, [0, 1]);
            const movedGraph = board.children[0] as ForceAtlasElement;
            [movedGraph, movedGraph.children[0], movedGraph.children[1]].forEach((el) => {
                const g = createG();
                NODE_TO_G.set(el, g);
                NODE_TO_CONTAINER_G.set(el, g);
            });
            expect(getHitForceAtlasNode(board, [200, 200])?.id).toBe('n2');
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: 202, clientY: 201 }));
            board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: 202, clientY: 201 }));
            expect(doubleClicked).toEqual(['n1']);

            // 2. Wheel between two rapid clicks clears double-click candidate
            Transforms.setNode(board, { points: [[200, 200]] }, [0, 0]);
            Transforms.setNode(board, { points: [[400, 300]] }, [0, 1]);
            const restoredGraph = board.children[0] as ForceAtlasElement;
            [restoredGraph, restoredGraph.children[0], restoredGraph.children[1]].forEach((el) => {
                const g = createG();
                NODE_TO_G.set(el, g);
                NODE_TO_CONTAINER_G.set(el, g);
            });
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: 200, clientY: 200 }));
            board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: 200, clientY: 200 }));
            PlaitBoard.getBoardContainer(board).dispatchEvent(new WheelEvent('wheel', { bubbles: true }));
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: 200, clientY: 200 }));
            board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: 200, clientY: 200 }));
            expect(doubleClicked).toEqual(['n1']);

            // 3. Dragging clears candidate
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: 400, clientY: 300 }));
            board.pointerMove(new PointerEvent('pointermove', { pointerId: 1, button: 0, clientX: 430, clientY: 320 }));
            board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: 430, clientY: 320 }));
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: 200, clientY: 200 }));
            board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: 200, clientY: 200 }));
            expect(doubleClicked).toEqual(['n1']);

            unsubscribe();
        });

        it('should preserve Ctrl+wheel zoom applied on SVG host when interrupting a viewport animation', () => {
            let now = 0;
            let nextRafId = 1;
            const pending = new Map<number, FrameRequestCallback>();
            spyOn(window.performance, 'now').and.callFake(() => now);
            spyOn(window, 'requestAnimationFrame').and.callFake((cb: FrameRequestCallback) => {
                const id = nextRafId++;
                pending.set(id, cb);
                return id;
            });
            spyOn(window, 'cancelAnimationFrame').and.callFake((id: number) => {
                pending.delete(id);
            });

            const boardContainer = PlaitBoard.getBoardContainer(board);
            const viewportContainer = PlaitBoard.getViewportContainer(board);
            const host = PlaitBoard.getHost(board);
            viewportContainer.appendChild(host);
            boardContainer.appendChild(viewportContainer);
            document.body.appendChild(boardContainer);
            spyOn(boardContainer, 'getBoundingClientRect').and.returnValue({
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

            // Simulate angular-board's bubbling wheel zoom listener on the SVG host
            const handleHostWheel = (event: WheelEvent) => {
                if (event.ctrlKey || event.metaKey) {
                    BoardTransforms.updateZoom(board, board.viewport.zoom + 0.13);
                }
            };
            host.addEventListener('wheel', handleHostWheel);

            board.viewport = { zoom: 1, origination: [0, 0] };
            zoomForceAtlas(board, 2, { animate: true, duration: 200 });

            // Advance animation partway (~1.7x)
            now = 65;
            const midEntries = Array.from(pending.entries());
            pending.clear();
            midEntries.forEach(([, cb]) => cb(now));
            const animatedZoomBeforeWheel = getForceAtlasTransientZoom(board);
            expect(animatedZoomBeforeWheel).toBeGreaterThan(1.5);

            // Dispatch Ctrl+wheel on the SVG host (just like a real browser wheel gesture)
            host.dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, ctrlKey: true, deltaY: -100 }));

            expect(pending.size).toBe(0);
            expect(board.viewport.zoom).toBeCloseTo(animatedZoomBeforeWheel + 0.13, 3);
            expect(getForceAtlasTransientZoom(board)).toBeCloseTo(animatedZoomBeforeWheel + 0.13, 3);

            host.removeEventListener('wheel', handleHostWheel);
            boardContainer.remove();
        });

        it('should sync board.viewport origination and zoom when stopping an active animation explicitly', () => {
            let now = 0;
            let nextRafId = 1;
            const pending = new Map<number, FrameRequestCallback>();
            spyOn(window.performance, 'now').and.callFake(() => now);
            spyOn(window, 'requestAnimationFrame').and.callFake((cb: FrameRequestCallback) => {
                const id = nextRafId++;
                pending.set(id, cb);
                return id;
            });
            spyOn(window, 'cancelAnimationFrame').and.callFake((id: number) => {
                pending.delete(id);
            });
            const boardContainer = PlaitBoard.getBoardContainer(board);
            const viewportContainer = PlaitBoard.getViewportContainer(board);
            const host = PlaitBoard.getHost(board);
            viewportContainer.appendChild(host);
            boardContainer.appendChild(viewportContainer);
            document.body.appendChild(boardContainer);
            boardContainer.style.width = '800px';
            boardContainer.style.height = '600px';
            viewportContainer.style.width = '800px';
            viewportContainer.style.height = '600px';
            viewportContainer.style.overflow = 'auto';

            // 1. Pan/center animation stopped mid-flight syncs board.viewport.origination
            board.viewport = { zoom: 1, origination: [0, 0] };
            moveForceAtlasNodeToCenter(board, [700, 500], { animate: true, duration: 200 });
            const originationBeforeFrame: Point = [board.viewport.origination?.[0] ?? 0, board.viewport.origination?.[1] ?? 0];
            now = 100;
            Array.from(pending.values()).forEach((cb) => cb(now));
            pending.clear();
            const previewOrigination = getViewportOrigination(board)!;
            expect(board.viewport.origination).toEqual(originationBeforeFrame);
            expect(previewOrigination).not.toEqual(originationBeforeFrame);

            stopForceAtlasViewportAnimate(board);
            expect(board.viewport.origination).toEqual(previewOrigination);
            expect(getViewportOrigination(board)).toEqual(previewOrigination);

            // 2. Zoom animation stopped mid-flight syncs both zoom and origination
            zoomForceAtlas(board, 1.8, { animate: true, duration: 200 });
            now = 200;
            Array.from(pending.values()).forEach((cb) => cb(now));
            pending.clear();
            const previewZoom = getForceAtlasTransientZoom(board);
            const previewZoomOrigination = getViewportOrigination(board)!;
            expect(board.viewport.origination).not.toEqual(previewZoomOrigination);

            stopForceAtlasViewportAnimate(board);
            expect(board.viewport.zoom).toBeCloseTo(previewZoom, 4);
            expect(board.viewport.origination).toEqual(previewZoomOrigination);
            expect(getViewportOrigination(board)).toEqual(previewZoomOrigination);
            boardContainer.remove();
        });

        it('should clear double-click candidate and follow normal click path if the first-clicked node was removed', () => {
            const clicked: string[] = [];
            const doubleClicked: string[] = [];
            const unsubscribe = onForceAtlasNodeInteraction(board, {
                onNodeClick: (node) => clicked.push(node.id),
                onNodeDoubleClick: (node) => doubleClicked.push(node.id)
            });

            // Click node1 at (200, 200)
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: 200, clientY: 200 }));
            board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: 200, clientY: 200 }));
            expect(clicked).toEqual(['n1']);

            // Graph update removes node1 and places a different node3 at the same spot
            const node3: ForceAtlasNodeElement = { id: 'n3', label: 'Node 3', icon: 'file-fill', size: 30, points: [[200, 200]] };
            const replacedGraph: ForceAtlasElement = { id: 'graph-1', type: 'force-atlas', children: [node2, node3] };
            [replacedGraph, node2, node3].forEach((el) => {
                const g = createG();
                NODE_TO_G.set(el, g);
                NODE_TO_CONTAINER_G.set(el, g);
            });
            board.children = [replacedGraph];

            // Second rapid click on the same spot should NOT double-click removed n1; it should click n3 normally
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: 200, clientY: 200 }));
            board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: 200, clientY: 200 }));
            expect(doubleClicked).toEqual([]);
            expect(clicked).toEqual(['n1', 'n3']);

            // Also verify empty spot after removal does not fire onNodeDoubleClick
            board.children = [{ id: 'graph-1', type: 'force-atlas', children: [node2] }];
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: 200, clientY: 200 }));
            board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: 200, clientY: 200 }));
            expect(doubleClicked).toEqual([]);
            expect(clicked).toEqual(['n1', 'n3']);

            unsubscribe();
        });

        it('should fire double-click when onNodeClick triggers moveForceAtlasNodeToCenter on centered and off-center nodes', () => {
            let now = 0;
            let nextRafId = 1;
            const pending = new Map<number, FrameRequestCallback>();
            spyOn(window.performance, 'now').and.callFake(() => now);
            spyOn(window, 'requestAnimationFrame').and.callFake((cb: FrameRequestCallback) => {
                const id = nextRafId++;
                pending.set(id, cb);
                return id;
            });
            spyOn(window, 'cancelAnimationFrame').and.callFake((id: number) => {
                pending.delete(id);
            });

            const boardContainer = PlaitBoard.getBoardContainer(board);
            const viewportContainer = PlaitBoard.getViewportContainer(board);
            const host = PlaitBoard.getHost(board);
            viewportContainer.appendChild(host);
            boardContainer.appendChild(viewportContainer);
            document.body.appendChild(boardContainer);
            boardContainer.style.width = '800px';
            boardContainer.style.height = '600px';
            viewportContainer.style.width = '800px';
            viewportContainer.style.height = '600px';
            viewportContainer.style.overflow = 'auto';

            const zoomChanges: number[] = [];
            const doubleClicked: string[] = [];
            const unsubscribeZoom = onForceAtlasViewportZoomChange(board, (zoom) => zoomChanges.push(zoom));
            const unsubscribeInteraction = onForceAtlasNodeInteraction(board, {
                onNodeClick: (node) => {
                    if (node.points?.length) {
                        moveForceAtlasNodeToCenter(board, node.points[0], { animate: true, duration: 200 });
                    }
                },
                onNodeDoubleClick: (node) => doubleClicked.push(node.id)
            });

            // 1. Node already at viewport center (n2 at [400, 300] with origination [0, 0] on 800x600 viewport):
            // sync commit must not clear double-click candidate, and <=6px jitter must not drag node
            board.viewport = { zoom: 1, origination: [0, 0] };
            updateViewBox(board);
            updateViewportOffset(board);
            const getClientPoint = (worldPoint: Point): Point => {
                const hostRect = host.getBoundingClientRect();
                const viewBoxAttr = (host.getAttribute('viewBox') || '0 0 800 600').split(' ').map(Number);
                return [
                    hostRect.left + (worldPoint[0] - viewBoxAttr[0]) * board.viewport.zoom,
                    hostRect.top + (worldPoint[1] - viewBoxAttr[1]) * board.viewport.zoom
                ];
            };
            const centeredOrigin: Point = [node2.points![0][0], node2.points![0][1]];
            const [n2ClientX, n2ClientY] = getClientPoint(centeredOrigin);
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: n2ClientX, clientY: n2ClientY }));
            board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: n2ClientX, clientY: n2ClientY }));
            expect(pending.size).toBe(0);
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: n2ClientX, clientY: n2ClientY }));
            board.pointerMove(new PointerEvent('pointermove', { pointerId: 1, button: 0, clientX: n2ClientX + 4, clientY: n2ClientY + 3 }));
            board.pointerUp(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: n2ClientX + 4, clientY: n2ClientY + 3 }));
            expect(doubleClicked).toEqual(['n2']);
            expect(zoomChanges).toEqual([]);
            expect((board.children[0].children![1] as ForceAtlasNodeElement).points![0]).toEqual(centeredOrigin);

            // 2. Off-center node (n1 at [200, 200] while center is [400, 300]):
            // second click pointerdown must not stall pan animation mid-flight, and double-click must fire
            const [n1ClientX, n1ClientY] = getClientPoint(node1.points![0]);
            board.pointerDown(new PointerEvent('pointerdown', { pointerId: 2, button: 0, clientX: n1ClientX, clientY: n1ClientY }));
            board.pointerUp(new PointerEvent('pointerup', { pointerId: 2, button: 0, clientX: n1ClientX, clientY: n1ClientY }));
            expect(pending.size).toBeGreaterThan(0);

            // Advance pan animation partway
            now = 100;
            const midFrames = Array.from(pending.values());
            pending.clear();
            midFrames.forEach((cb) => cb(now));
            expect(pending.size).toBeGreaterThan(0);

            // Dispatch real pointerdown on viewportContainer + board pointerDown/Up in place
            const down2 = new PointerEvent('pointerdown', {
                bubbles: true,
                pointerId: 2,
                button: 0,
                clientX: n1ClientX,
                clientY: n1ClientY
            });
            viewportContainer.dispatchEvent(down2);
            board.pointerDown(down2);
            const up2 = new PointerEvent('pointerup', {
                bubbles: true,
                pointerId: 2,
                button: 0,
                clientX: n1ClientX,
                clientY: n1ClientY
            });
            window.dispatchEvent(up2);
            board.pointerUp(up2);
            expect(doubleClicked).toEqual(['n2', 'n1']);
            expect(pending.size).toBeGreaterThan(0);

            // Complete pan animation and verify n1 reaches center without stalling mid-flight
            now = 250;
            const endFrames = Array.from(pending.values());
            pending.clear();
            endFrames.forEach((cb) => cb(now));
            expect(board.viewport.origination).toEqual([-200, -100]);
            expect(zoomChanges).toEqual([]);

            // 3. Dragging past threshold during pan animation still interrupts it
            board.viewport = { zoom: 1, origination: [-200, -100] };
            moveForceAtlasNodeToCenter(board, [400, 300], { animate: true, duration: 200 });
            now = 350;
            const dragMidFrames = Array.from(pending.values());
            pending.clear();
            dragMidFrames.forEach((cb) => cb(now));
            expect(pending.size).toBeGreaterThan(0);
            viewportContainer.dispatchEvent(
                new PointerEvent('pointerdown', { bubbles: true, pointerId: 3, button: 0, clientX: 100, clientY: 100 })
            );
            window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 3, button: 0, clientX: 120, clientY: 100 }));
            expect(pending.size).toBe(0);

            unsubscribeInteraction();
            unsubscribeZoom();
            boardContainer.remove();
        });
    });

    describe('spatial-indexed overlap relaxation', () => {
        it('should separate overlapping nodes cleanly on a larger graph', () => {
            const count = 120;
            const nodes: ForceAtlasNodeElement[] = Array.from({ length: count }, (_, i) => ({
                id: `n-${i}`,
                label: `Node ${i}`,
                icon: 'file-fill'
            }));
            const edges: ForceAtlasEdgeElement[] = Array.from({ length: count - 1 }, (_, i) => ({
                id: `e-${i}`,
                source: `n-${Math.floor(i / 3)}`,
                target: `n-${i + 1}`
            }));

            layoutForceAtlasNodes(nodes, edges);

            nodes.forEach((node) => {
                expect(node.points?.length).toBe(1);
                expect(Number.isFinite(node.points![0][0])).toBeTrue();
                expect(Number.isFinite(node.points![0][1])).toBeTrue();
            });
        });
    });
});
