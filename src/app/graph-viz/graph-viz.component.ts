import { ChangeDetectionStrategy, Component, HostBinding, OnDestroy, OnInit, inject } from '@angular/core';
import {
    PlaitBoard,
    PlaitBoardOptions,
    PlaitTheme,
    Viewport,
    PlaitPlugin,
    getSelectedElements,
    toViewBoxPoint,
    toHostPoint,
    PlaitElement,
    isHandMode,
    isMainPointer
} from '@plait/core';
import {
    ForceAtlasElement,
    getHitForceAtlasNode,
    isForceAtlasNodeDragging,
    moveForceAtlasNodeToCenter,
    stopForceAtlasViewportAnimate,
    withForceAtlas
} from '@plait/graph-viz';
import { AppZoomToolbarComponent } from '../components/zoom-toolbar/zoom-toolbar.component';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Params } from '@angular/router';
import { withCommonPlugin } from '../plugins/with-common';
import { OnChangeData, PlaitBoardComponent } from '@plait/angular-board';
import { withForceAtlasExtend } from './with-force-atlas-extend';
import { getData } from './mock-force-atlas-wiki';

@Component({
    changeDetection: ChangeDetectionStrategy.Eager,
    selector: 'app-basic-graph-viz',
    templateUrl: './graph-viz.component.html',
    imports: [PlaitBoardComponent, FormsModule, AppZoomToolbarComponent]
})
export class BasicGraphVizComponent implements OnInit, OnDestroy {
    private activeRoute = inject(ActivatedRoute);

    @HostBinding('class') hostClass = 'app-graph-viz';

    plugins: PlaitPlugin[] = [withCommonPlugin, withForceAtlas, withForceAtlasExtend];

    value: ForceAtlasElement[] = [];

    options: PlaitBoardOptions = {
        readonly: false,
        hideScrollbar: true,
        disabledScrollOnNonFocus: false
    };

    viewport!: Viewport;

    theme!: PlaitTheme;

    board!: PlaitBoard;

    currentNodeId: null | string = null;

    private removeWheelListener: (() => void) | null = null;

    constructor() {}

    ngOnInit(): void {
        this.activeRoute.queryParams.subscribe((params: Params) => {
            const init = params['init'];
            switch (init) {
                case 'force-atlas':
                    this.fetchForceAtlasData(0);
                    break;
                default:
                    this.value = [];
                    break;
            }
        });
    }

    ngOnDestroy(): void {
        this.removeWheelListener?.();
        this.removeWheelListener = null;
        if (this.board) {
            stopForceAtlasViewportAnimate(this.board);
        }
    }

    fetchForceAtlasData(index: number = 0) {
        setTimeout(() => {
            this.value = getData(index);
            setTimeout(() => {
                if (!this.board || !PlaitBoard.isAlive(this.board)) {
                    return;
                }
                const selectedElement = getSelectedElements(this.board)[0];
                if (selectedElement) {
                    this.moveBoardToCenter(selectedElement, false);
                }
            }, 0);
        }, 300);
    }

    onChange(event: OnChangeData) {
        const selectedElements = getSelectedElements(this.board);
        const selectedElement = selectedElements[0];
        if (selectedElement) {
            this.currentNodeId = selectedElement.id;
        }
    }

    afterBoardInitialized(board: PlaitBoard) {
        this.board = board;
        const { pointerMove, pointerUp } = board;

        let lastClickNodeId: string | null = null;
        let lastClickTime = 0;
        let lastClickScreenPoint: [number, number] | null = null;

        const clearDoubleClickCandidate = () => {
            lastClickNodeId = null;
            lastClickTime = 0;
            lastClickScreenPoint = null;
        };

        const boardContainer = PlaitBoard.getBoardContainer(board);
        boardContainer.addEventListener('wheel', clearDoubleClickCandidate, { passive: true });
        this.removeWheelListener = () => boardContainer.removeEventListener('wheel', clearDoubleClickCandidate);

        board.pointerMove = (e) => {
            pointerMove(e);
            if (isForceAtlasNodeDragging(board) || isHandMode(board)) {
                clearDoubleClickCandidate();
            }
        };

        board.pointerUp = (e) => {
            if (!isMainPointer(e) || isForceAtlasNodeDragging(board) || isHandMode(board)) {
                clearDoubleClickCandidate();
                pointerUp(e);
                return;
            }
            const point = toViewBoxPoint(board, toHostPoint(board, e.x, e.y));
            const targetNodeElement = getHitForceAtlasNode(board, point);
            const now = Date.now();
            const withinInterval = now - lastClickTime < 280;
            const isSameNodeDoubleClick = !!targetNodeElement && lastClickNodeId === targetNodeElement.id && withinInterval;
            const isRapidSameSpot =
                !!lastClickNodeId &&
                !!lastClickScreenPoint &&
                withinInterval &&
                Math.hypot(e.x - lastClickScreenPoint[0], e.y - lastClickScreenPoint[1]) < 8;
            if (isSameNodeDoubleClick || isRapidSameSpot) {
                const doubleClickedId = lastClickNodeId!;
                clearDoubleClickCandidate();
                console.log(`hit target: ${doubleClickedId}`);
                return;
            }
            if (!targetNodeElement) {
                clearDoubleClickCandidate();
                pointerUp(e);
                return;
            }

            lastClickNodeId = targetNodeElement.id;
            lastClickTime = now;
            lastClickScreenPoint = [e.x, e.y];
            pointerUp(e);
            this.moveBoardToCenter(targetNodeElement, true);
        };
    }

    moveBoardToCenter(selectedElement: PlaitElement, animate = true) {
        if (selectedElement && selectedElement.points?.length) {
            moveForceAtlasNodeToCenter(this.board, selectedElement.points[0], { animate });
        }
    }
}
