import { PlaitBoard, PlaitPlugin, drawLine, throttleRAF, drawCircle, toHostPoint, toViewBoxPoint } from '@plait/core';
import { FlowNode } from '../interfaces/node';
import { isEdgeDragging } from '../utils/edge/dragging-edge';
import { destroyAllNodesHandle, drawAllNodesHandle } from '../utils/node/render-all-nodes-handle';
import { addCreateEdgeInfo, createEdgeByHandles, deleteCreateEdgeInfo } from '../utils/edge/create-edge';
import { DEFAULT_PLACEHOLDER_EDGE_STYLES } from '../constants/edge';
import { getHitHandleByNode, HitNodeHandle } from '../utils/handle/node';
import { getHitNode } from '../utils/node/get-hit-node';
import { DEFAULT_HANDLE_STYLES, HANDLE_DIAMETER } from '../constants/handle';
import { getHoverHandleInfo } from '../utils/handle/hover-handle';
import { addPlaceholderEdgeInfo, deletePlaceholderEdgeInfo } from '../utils/edge/placeholder-edge';
import { getEdgeEndpoint, getEdgeRoutePoints } from '../utils/edge/edge';
import { drawPlaceholderEdgeRoute } from '../draw/edge';

export const withEdgeCreate: PlaitPlugin = (board: PlaitBoard) => {
    const { pointerDown, globalPointerMove, globalPointerUp } = board;

    let sourceFlowNodeHandle: HitNodeHandle | null = null;
    let targetFlowNodeHandle: HitNodeHandle | null = null;
    let placeholderEdge: SVGElement;
    let flowNodeElements: FlowNode[] = [];
    let drawNodeHandles = true;
    let hoveredNode: FlowNode | null;

    board.pointerDown = (event) => {
        const point = toViewBoxPoint(board, toHostPoint(board, event.x, event.y));
        if (hoveredNode) {
            sourceFlowNodeHandle = getHitHandleByNode(hoveredNode, point);
            if (sourceFlowNodeHandle) {
                return;
            }
        }
        pointerDown(event);
    };

    board.globalPointerMove = (event: PointerEvent) => {
        if (!board.options.readonly) {
            if (sourceFlowNodeHandle) {
                event.preventDefault();
                const point = toViewBoxPoint(board, toHostPoint(board, event.x, event.y));
                placeholderEdge?.remove();
                throttleRAF(board, 'with-common-edge-create', () => {
                    if (!sourceFlowNodeHandle) {
                        return;
                    }
                    const hoverHandle = getHoverHandleInfo(board);
                    targetFlowNodeHandle =
                        hoverHandle && hoverHandle.handlePoint?.toString() !== sourceFlowNodeHandle.handlePoint.toString()
                            ? hoverHandle
                            : null;
                    if (targetFlowNodeHandle) {
                        const newEdge = createEdgeByHandles(sourceFlowNodeHandle, targetFlowNodeHandle);
                        const routePoints = getEdgeRoutePoints(
                            getEdgeEndpoint(sourceFlowNodeHandle.node, newEdge.source!),
                            getEdgeEndpoint(targetFlowNodeHandle.node, newEdge.target),
                            newEdge.shape
                        );
                        placeholderEdge = drawPlaceholderEdgeRoute(board, routePoints);
                        addCreateEdgeInfo(board, newEdge);
                    } else {
                        placeholderEdge = drawLine(
                            PlaitBoard.getRoughSVG(board),
                            sourceFlowNodeHandle.handlePoint,
                            point,
                            DEFAULT_PLACEHOLDER_EDGE_STYLES
                        );
                        const circleElement = drawCircle(PlaitBoard.getRoughSVG(board), point, HANDLE_DIAMETER, DEFAULT_HANDLE_STYLES);
                        circleElement?.setAttribute('stroke-linecap', 'round');
                        placeholderEdge.append(circleElement);
                        deleteCreateEdgeInfo(board);
                    }
                    addPlaceholderEdgeInfo(board, placeholderEdge);
                    PlaitBoard.getHost(board).append(placeholderEdge);
                    if (drawNodeHandles) {
                        drawNodeHandles = false;
                        flowNodeElements = drawAllNodesHandle(board);
                    }
                });
                return;
            } else {
                if (isEdgeDragging(board)) {
                    return;
                }
                // 鼠标移入 flowNode 展示 handles
                const point = toViewBoxPoint(board, toHostPoint(board, event.x, event.y));
                const newHitNode = getHitNode(board, point);
                if (hoveredNode) {
                    const isHitHoveredNodeHandle = !!getHitHandleByNode(hoveredNode, point);
                    if (newHitNode == hoveredNode || isHitHoveredNodeHandle) {
                        return;
                    }
                }
                hoveredNode = newHitNode;
            }
        }
        globalPointerMove(event);
    };

    board.globalPointerUp = (event: PointerEvent) => {
        globalPointerUp(event);
        if (placeholderEdge) {
            sourceFlowNodeHandle = null;
            targetFlowNodeHandle = null;
            placeholderEdge?.remove();
            deletePlaceholderEdgeInfo(board);
            deleteCreateEdgeInfo(board);
            drawNodeHandles = true;
            destroyAllNodesHandle(board, flowNodeElements);
            flowNodeElements = [];
            hoveredNode = null;
        }
    };

    return board;
};
