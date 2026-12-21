import {
    PlaitBoard,
    PlaitPluginElementContext,
    OnContextChanged,
    ACTIVE_STROKE_WIDTH,
    RectangleClient,
    setAngleForG,
    degreesToRadians
} from '@plait/core';
import { ActiveGenerator, CommonElementFlavour, TextManageChangeData, createActiveGenerator, hasResizeHandle } from '@plait/common';
import { PlaitTable, PlaitTableBoard, PlaitTableCell, PlaitTableElement } from './interfaces/table';
import { DrawTextInfo, TextGenerator } from './generators/text.generator';
import { TableGenerator } from './generators/table.generator';
import { DrawTransforms } from './transforms';
import { getCellWithPoints, getTextManageByCell, isCellIncludeText } from './utils/table';
import {
    clearSelectedCells,
    getCellsRectangle,
    getSelectedCells,
    getStrokeWidthByElement,
    memorizeLatestText,
    setSelectedCells
} from './utils';
import { getEngine } from './engines';
import { SwimlaneHandleGenerator } from './generators/swimlane-handle.generator';
import { PlaitBaseTable, PlaitDrawElement, TableSymbols } from './interfaces';
import { getCellTextHeight, getHorizontalTextRectangle } from './engines/table/table';
import { ShapeDefaultSpace } from './constants';
import { ArrowLineAutoCompleteGenerator } from './generators/arrow-line-auto-complete.generator';

export class TableComponent<T extends PlaitTable> extends CommonElementFlavour<T, PlaitBoard> implements OnContextChanged<T, PlaitBoard> {
    activeGenerator!: ActiveGenerator<T>;

    tableGenerator!: TableGenerator<T>;

    textGenerator!: TextGenerator<T>;

    lineAutoCompleteGenerator!: ArrowLineAutoCompleteGenerator<PlaitTable>;

    private swimlaneHandles?: SwimlaneHandleGenerator;

    constructor() {
        super();
    }

    initializeGenerator() {
        this.activeGenerator = createActiveGenerator<T>(this.board, {
            getStrokeWidth: () => {
                return ACTIVE_STROKE_WIDTH;
            },
            getStrokeOpacity: () => {
                return 1;
            },
            getRectangle: (value: T) => {
                const cells = getSelectedCells(value);
                if (cells?.length) {
                    return getCellsRectangle(this.board as PlaitTableBoard, this.element, cells);
                }
                return RectangleClient.getRectangleByPoints(value.points!);
            },
            hasResizeHandle: () => {
                const cells = getSelectedCells(this.element);
                if (cells?.length) {
                    return false;
                }
                return hasResizeHandle(this.board, this.element);
            }
        });
        this.tableGenerator = new TableGenerator<T>(this.board);
        this.initializeTextManage();
        this.lineAutoCompleteGenerator = new ArrowLineAutoCompleteGenerator(this.board);
        this.getRef().addGenerator(ArrowLineAutoCompleteGenerator.key, this.lineAutoCompleteGenerator);
        if (PlaitDrawElement.isSwimlane(this.element)) {
            this.swimlaneHandles = new SwimlaneHandleGenerator(this.board);
            this.getRef().addGenerator(SwimlaneHandleGenerator.key, this.swimlaneHandles);
        }
        this.getRef().updateActiveSection = () => {
            this.activeGenerator.processDrawing(this.element, PlaitBoard.getActiveHost(this.board), {
                selected: this.selected
            });
            this.drawHandles();
        };
    }

    initialize(): void {
        super.initialize();
        this.initializeGenerator();
        this.draw();
    }

    draw() {
        this.tableGenerator.processDrawing(this.element, this.getElementG());
        this.textGenerator.draw(this.getElementG());
        this.rotateVerticalText();
        this.drawHandles();
    }

    private drawHandles() {
        const host = PlaitBoard.getActiveHost(this.board);
        const element: PlaitBaseTable = this.element;
        this.lineAutoCompleteGenerator.processDrawing(this.element, host, { selected: this.selected });
        if (PlaitDrawElement.isSwimlane(element)) {
            this.swimlaneHandles?.processDrawing(element, host, { selected: this.selected });
        }
    }

    rotateVerticalText() {
        const table = (this.board as PlaitTableBoard).buildTable(this.element);
        table.cells.forEach((item) => {
            if (PlaitTableElement.isVerticalText(item)) {
                const textManage = getTextManageByCell(this.board, item);
                if (textManage) {
                    const engine = getEngine<PlaitTable>(TableSymbols.table);
                    const rectangle = engine.getTextRectangle!(this.board, this.element, { id: item.id, board: this.board });
                    textManage.g.classList.add('vertical-cell-text');
                    setAngleForG(textManage.g, RectangleClient.getCenterPoint(rectangle), degreesToRadians(-90));
                }
            }
        });
    }

    getDrawShapeTexts(cells: PlaitTableCell[]): DrawTextInfo[] {
        return cells
            .filter((item) => isCellIncludeText(item))
            .map((item) => {
                return {
                    id: item.id,
                    text: item.text!,
                    board: this.board
                };
            });
    }

    initializeTextManage() {
        const texts = this.getDrawShapeTexts(this.element.cells);
        this.textGenerator = new TextGenerator(this.board, this.element, texts, {
            onChange: (value: PlaitTable, data: TextManageChangeData, text: DrawTextInfo) => {
                const path = PlaitBoard.findPath(this.board, value);
                if (data.newText) {
                    DrawTransforms.setTableText(this.board, path, text.id, data.newText, data.height);
                }
                data.operations && memorizeLatestText(value, data.operations);
            },
            getRenderRectangle: (value: PlaitTable, text: DrawTextInfo) => {
                const cell = getCellWithPoints(this.board, value, text.id);
                if (PlaitTableElement.isVerticalText(cell)) {
                    const cellRectangle = RectangleClient.getRectangleByPoints(cell.points);
                    const strokeWidth = getStrokeWidthByElement(cell);
                    const width = cellRectangle.height - ShapeDefaultSpace.rectangleAndText * 2 - strokeWidth * 2;
                    const height = getCellTextHeight(this.board, cell, true);
                    return {
                        width: height,
                        height: width > 0 ? width : 0,
                        x: cellRectangle.x + ShapeDefaultSpace.rectangleAndText + strokeWidth,
                        y: cellRectangle.y + (cellRectangle.height - width) / 2
                    };
                } else {
                    return getHorizontalTextRectangle(this.board, cell);
                }
            }
        });
        this.textGenerator.initialize();
    }

    onContextChanged(value: PlaitPluginElementContext<T, PlaitBoard>, previous: PlaitPluginElementContext<T, PlaitBoard>) {
        if (value.element !== previous.element || value.hasThemeChanged) {
            const previousSelectedCells = getSelectedCells(previous.element);
            if (previousSelectedCells?.length) {
                clearSelectedCells(previous.element);
                const selected = value.element.cells.filter((cell) => previousSelectedCells.some((previous) => previous.id === cell.id));
                if (selected.length) {
                    setSelectedCells(value.element, selected);
                }
            }
            this.tableGenerator.processDrawing(value.element, this.getElementG());
            this.activeGenerator.processDrawing(value.element, PlaitBoard.getActiveHost(this.board), { selected: this.selected });
            const previousTexts = this.getDrawShapeTexts(previous.element.cells);
            const currentTexts = this.getDrawShapeTexts(value.element.cells);
            this.textGenerator.update(value.element, previousTexts, currentTexts, this.getElementG());
            this.rotateVerticalText();
        } else {
            const hasSameSelected = value.selected === previous.selected;
            const currentSelectedCells = getSelectedCells(value.element);
            if (!hasSameSelected || currentSelectedCells?.length || value.selected) {
                this.activeGenerator.processDrawing(value.element, PlaitBoard.getActiveHost(this.board), {
                    selected: this.selected
                });
            }
            if (!this.selected) {
                clearSelectedCells(value.element);
            }
        }
        this.drawHandles();
    }

    destroy(): void {
        super.destroy();
        this.activeGenerator.destroy();
        this.tableGenerator.destroy();
        this.textGenerator.destroy();
        this.lineAutoCompleteGenerator.destroy();
        this.swimlaneHandles?.destroy();
    }
}
