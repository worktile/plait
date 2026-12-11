import { PlaitBoard, createForeignObject, createG, normalizePoint } from '@plait/core';
import { AnimateOption, Generator, RenderComponentRef } from '@plait/common';
import { ForceAtlasNodeElement } from '../../interfaces';
import { drawNode } from '../utils/draw';
import { NodeGeneratorData } from '../types';
import { ForceAtlasNodeIconBoard, NodeIconProps } from '../with-node-icon';
import {
    ACTIVE_NODE_ICON_CLASS_NAME,
    ACTIVE_NODE_ICON_FONT_SIZE,
    DEFAULT_ACTIVE_NODE_SIZE_MULTIPLIER,
    DEFAULT_ACTIVE_WAVE_MAX_SIZE_MULTIPLIER,
    DEFAULT_NODE_SIZE,
    NODE_ICON_CLASS_NAME,
    NODE_WAVE_CLASS_NAME
} from '../constants';
import { getNodeIcon, playNodeWaveAnimate } from '../utils/node';

export class ForceAtlasNodeGenerator extends Generator<ForceAtlasNodeElement, NodeGeneratorData> {
    static key = 'force-atlas-node';

    private iconRef?: RenderComponentRef<NodeIconProps>;

    private waveAnimation?: AnimateOption;

    private lastData?: NodeGeneratorData;

    constructor(board: PlaitBoard) {
        super(board);
    }

    canDraw(element: ForceAtlasNodeElement): boolean {
        return true;
    }

    getLastData(): NodeGeneratorData | undefined {
        return this.lastData;
    }

    draw(element: ForceAtlasNodeElement, data: NodeGeneratorData) {
        this.cleanupResources();
        this.lastData = { ...data };
        const { ref, iconG } = this.drawIcon(element, data);
        this.iconRef = ref;
        const nodeG = drawNode(this.board, element, element?.points?.[0] || [0, 0], { ...data, iconG });
        if (data.isActive) {
            const waveCircle = nodeG.querySelector(`.${NODE_WAVE_CLASS_NAME}`) as SVGCircleElement | null;
            if (waveCircle) {
                const diameter = (element.size ?? DEFAULT_NODE_SIZE) * DEFAULT_ACTIVE_NODE_SIZE_MULTIPLIER;
                this.waveAnimation = playNodeWaveAnimate(
                    waveCircle,
                    diameter / 2,
                    (diameter * DEFAULT_ACTIVE_WAVE_MAX_SIZE_MULTIPLIER) / 2
                );
            }
        }
        return nodeG;
    }

    drawIcon(element: ForceAtlasNodeElement, data: NodeGeneratorData) {
        const iconG = createG();
        let { x, y } = normalizePoint(element.points?.[0] || [0, 0]);
        const size = element.size ?? DEFAULT_NODE_SIZE;
        const foreignObject = createForeignObject(x - size / 2, y - size / 2, size, size);
        iconG.append(foreignObject);
        const container = document.createElement('div');
        container.classList.add(NODE_ICON_CLASS_NAME);
        if (data.isActive) {
            container.classList.add(ACTIVE_NODE_ICON_CLASS_NAME);
        }
        foreignObject.append(container);
        const nodeIcon = getNodeIcon(element);
        const props: NodeIconProps = {
            iconItem: {
                name: nodeIcon.name,
                fontSize: data.isActive ? ACTIVE_NODE_ICON_FONT_SIZE : nodeIcon.fontSize,
                color: nodeIcon.color
            },
            board: this.board,
            element: element
        };
        const ref = (this.board as unknown as ForceAtlasNodeIconBoard).renderNodeIcon(container, props);
        return { ref, iconG };
    }

    private cleanupResources() {
        this.waveAnimation?.stop();
        this.waveAnimation = undefined;
        this.iconRef?.destroy();
        this.iconRef = undefined;
    }

    destroy(): void {
        this.cleanupResources();
        this.lastData = undefined;
        super.destroy();
    }
}
