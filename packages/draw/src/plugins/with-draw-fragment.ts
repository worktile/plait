import {
    ClipboardData,
    PlaitBoard,
    PlaitElement,
    Point,
    RectangleClient,
    WritableClipboardContext,
    WritableClipboardOperationType,
    WritableClipboardType,
    addOrCreateClipboardContext,
    getSelectedElements
} from '@plait/core';
import { clearSelectedCells } from '../utils/table-selected';
import { getSelectedDrawElements } from '../utils/selected';
import { PlaitDrawElement, PlaitGeometry, PlaitArrowLine, PlaitShapeElement, PlaitSwimlane, PlaitVectorLine } from '../interfaces';
import { buildClipboardData, insertClipboardData } from '../utils/clipboard';
import { DrawTransforms } from '../transforms';
import { getArrowLines } from '../utils/arrow-line/arrow-line-basic';
import { PlaitImage } from '../interfaces/image';
import { acceptImageTypes, buildImage, getElementOfFocusedImage, getElementsText } from '@plait/common';
import { DEFAULT_IMAGE_WIDTH } from '../constants';
import { PlaitTable } from '../interfaces/table';

export const withDrawFragment = (baseBoard: PlaitBoard) => {
    const board = baseBoard as PlaitBoard;
    const { getDeletedFragment, buildFragment, insertFragment } = board;

    board.getDeletedFragment = (data: PlaitElement[]) => {
        const drawElements = getSelectedDrawElements(board);
        if (drawElements.length) {
            const geometryElements = drawElements.filter((value) => PlaitDrawElement.isGeometry(value)) as PlaitGeometry[];
            const arrowLineElements = drawElements.filter((value) => PlaitDrawElement.isArrowLine(value)) as PlaitArrowLine[];
            const vectorLineElements = drawElements.filter((value) => PlaitDrawElement.isVectorLine(value)) as PlaitVectorLine[];
            const imageElements = drawElements.filter((value) => PlaitDrawElement.isImage(value)) as PlaitImage[];
            const tableElements = drawElements.filter((value) => PlaitDrawElement.isTable(value)) as PlaitTable[];
            const swimlaneElements = drawElements.filter((value) => PlaitDrawElement.isSwimlane(value)) as PlaitSwimlane[];

            const boundLineElements = [
                ...getBoundedArrowLineElements(board, geometryElements),
                ...getBoundedArrowLineElements(board, imageElements),
                ...getBoundedArrowLineElements(board, tableElements),
                ...getBoundedArrowLineElements(board, swimlaneElements)
            ].filter((line) => !arrowLineElements.includes(line));
            data.push(
                ...[
                    ...geometryElements,
                    ...arrowLineElements,
                    ...vectorLineElements,
                    ...imageElements,
                    ...tableElements,
                    ...swimlaneElements,
                    ...boundLineElements.filter((line) => !arrowLineElements.includes(line))
                ]
            );
        }
        return getDeletedFragment(data);
    };

    board.buildFragment = (
        clipboardContext: WritableClipboardContext | null,
        rectangle: RectangleClient | null,
        operationType: WritableClipboardOperationType,
        originData?: PlaitElement[]
    ) => {
        const targetDrawElements = getSelectedDrawElements(board, originData);
        let boundLineElements: PlaitArrowLine[] = [];
        if (targetDrawElements.length) {
            if (operationType === WritableClipboardOperationType.cut) {
                // 剪贴板复制的是整张泳道表，剪切时保持原有的整表删除语义。
                if (targetDrawElements.length === 1 && PlaitDrawElement.isSwimlane(targetDrawElements[0])) {
                    clearSelectedCells(targetDrawElements[0]);
                }
                const geometryElements = targetDrawElements.filter((value) => PlaitDrawElement.isGeometry(value)) as PlaitGeometry[];
                const lineElements = targetDrawElements.filter((value) => PlaitDrawElement.isArrowLine(value)) as PlaitArrowLine[];
                boundLineElements = getBoundedArrowLineElements(board, geometryElements).filter((line) => !lineElements.includes(line));
            }
            const selectedElements = [...targetDrawElements, ...boundLineElements];
            const elements = buildClipboardData(board, selectedElements, rectangle ? [rectangle.x, rectangle.y] : [0, 0]);
            const text = getElementsText(selectedElements);
            const addition: WritableClipboardContext = {
                text,
                type: WritableClipboardType.elements,
                elements: elements
            };
            clipboardContext = addOrCreateClipboardContext(clipboardContext, addition);
        }
        return buildFragment(clipboardContext, rectangle, operationType, originData);
    };

    board.insertFragment = (clipboardData: ClipboardData | null, targetPoint: Point, operationType?: WritableClipboardOperationType) => {
        const selectedElements = getSelectedElements(board);
        if (clipboardData?.files?.length) {
            const acceptImageArray = acceptImageTypes.map((type) => 'image/' + type);
            const canInsertionImage =
                !getElementOfFocusedImage(board) && !(selectedElements.length === 1 && board.isImageBindingAllowed(selectedElements[0]));
            if (acceptImageArray.includes(clipboardData.files[0].type) && canInsertionImage) {
                const imageFile = clipboardData.files[0];
                buildImage(board, imageFile, DEFAULT_IMAGE_WIDTH, (imageItem) => {
                    DrawTransforms.insertImage(board, imageItem, targetPoint);
                });
                return;
            }
        }

        if (clipboardData?.elements?.length) {
            const drawElements = clipboardData.elements?.filter((value) => PlaitDrawElement.isDrawElement(value)) as PlaitDrawElement[];
            if (clipboardData.elements && clipboardData.elements.length > 0 && drawElements.length > 0) {
                insertClipboardData(board, drawElements, targetPoint);
            }
        }

        if (clipboardData?.text) {
            if (!clipboardData.elements || clipboardData.elements.length === 0) {
                // (*￣︶￣)
                const insertAsChildren = selectedElements.length === 1 && selectedElements[0].children;
                const insertAsFreeText = !insertAsChildren;
                if (insertAsFreeText) {
                    DrawTransforms.insertText(board, targetPoint, clipboardData.text);
                    return;
                }
            }
        }

        insertFragment(clipboardData, targetPoint, operationType);
    };

    return board;
};

export const getBoundedArrowLineElements = (board: PlaitBoard, plaitShapes: PlaitShapeElement[]) => {
    const lines = getArrowLines(board);
    return lines.filter((line) =>
        plaitShapes.find(
            (shape) => PlaitArrowLine.isBoundElementOfSource(line, shape) || PlaitArrowLine.isBoundElementOfTarget(line, shape)
        )
    );
};
