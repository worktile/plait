import { PlaitBoard, Point, createG } from '@plait/core';
import { Generator } from '@plait/common';
import { ForceAtlasEdgeElement } from '../../interfaces';
import { EdgeDirection, EdgeGeneratorData } from '../types';
import { drawEdge, drawParticle, getEdgePathData } from '../utils/draw';
import { playEdgeParticleAnimate } from '../utils/edge';

export class ForceAtlasEdgeGenerator extends Generator<ForceAtlasEdgeElement, EdgeGeneratorData> {
    static key = 'force-atlas-edge';
    particleAnimation?: { stop: () => void; start: () => void };
    private pathElement?: SVGPathElement;
    private currentData?: EdgeGeneratorData;

    constructor(board: PlaitBoard) {
        super(board);
    }

    canDraw(element: ForceAtlasEdgeElement): boolean {
        return true;
    }

    getCurrentData(): EdgeGeneratorData | undefined {
        return this.currentData;
    }

    draw(element: ForceAtlasEdgeElement, data: EdgeGeneratorData) {
        this.particleAnimation?.stop();
        this.particleAnimation = undefined;
        this.currentData = data;
        const edgeG = createG();
        const pathOptions = {
            startRadius: data.startRadius,
            endRadius: data.endRadius,
            selfLoopAngle: data.selfLoopAngle
        };
        const edgeElement = drawEdge(
            data.startPoint,
            data.endPoint,
            data.direction,
            data.isSourceActive && data.isTargetActive,
            data.isTargetSelf,
            pathOptions
        );
        this.pathElement = edgeElement.path;
        edgeG.append(edgeElement.g);
        if (data.direction !== EdgeDirection.NONE) {
            const particle = drawParticle(this.board, data.startPoint, data.direction);
            edgeElement.g.append(particle);
            this.particleAnimation = playEdgeParticleAnimate(edgeElement.path, particle);
        }
        return edgeG;
    }

    updatePoints(startPoint: Point, endPoint: Point) {
        if (!this.pathElement || !this.currentData) {
            return;
        }
        const pathData = getEdgePathData(
            startPoint,
            endPoint,
            this.currentData.direction,
            this.currentData.isSourceActive && this.currentData.isTargetActive,
            this.currentData.isTargetSelf,
            {
                startRadius: this.currentData.startRadius,
                endRadius: this.currentData.endRadius,
                selfLoopAngle: this.currentData.selfLoopAngle
            }
        );
        this.pathElement.setAttribute('d', pathData);
    }

    destroy(): void {
        super.destroy();
        this.particleAnimation?.stop();
        this.particleAnimation = undefined;
        this.pathElement = undefined;
        this.currentData = undefined;
    }
}
