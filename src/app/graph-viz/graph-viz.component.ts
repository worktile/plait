import { ChangeDetectionStrategy, Component, HostBinding, OnDestroy, OnInit, inject } from '@angular/core';
import { PlaitBoard, PlaitBoardOptions, PlaitElement, PlaitPlugin, PlaitTheme, Viewport, getSelectedElements } from '@plait/core';
import {
    ForceAtlasElement,
    moveForceAtlasNodeToCenter,
    onForceAtlasNodeInteraction,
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

    private unsubscribeNodeInteraction: (() => void) | null = null;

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
        this.unsubscribeNodeInteraction?.();
        this.unsubscribeNodeInteraction = null;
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
        this.unsubscribeNodeInteraction?.();
        this.unsubscribeNodeInteraction = onForceAtlasNodeInteraction(board, {
            onNodeClick: (node) => {
                this.moveBoardToCenter(node, true);
            },
            onNodeDoubleClick: (node) => {
                console.log(`hit target: ${node.id}`);
            }
        });
    }

    moveBoardToCenter(selectedElement: PlaitElement, animate = true) {
        if (selectedElement && selectedElement.points?.length) {
            moveForceAtlasNodeToCenter(this.board, selectedElement.points[0], { animate });
        }
    }
}
