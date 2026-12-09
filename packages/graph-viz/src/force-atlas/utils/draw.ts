import { EdgeDirection, NodeStyles } from '../types';
import { PlaitBoard, Point, createForeignObject, createG, createPath, drawCircle, normalizePoint } from '@plait/core';
import getArrow from '../../perfect-arrows/get-arrow';
import {
    ACTIVE_BACKGROUND_NODE_ALPHA,
    DEFAULT_ACTIVE_NODE_SIZE_MULTIPLIER,
    DEFAULT_ACTIVE_WAVE_NODE_SIZE_MULTIPLIER,
    DEFAULT_EDGE_PARTICLE_SIZE,
    DEFAULT_LINE_STYLES,
    DEFAULT_NODE_BACKGROUND_COLOR,
    DEFAULT_NODE_LABEL_HEIGHT,
    DEFAULT_NODE_LABEL_STYLE,
    DEFAULT_NODE_LABEL_WIDTH,
    DEFAULT_NODE_SIZE,
    DEFAULT_NODE_STYLES,
    NODE_CLASS_NAME,
    NODE_LABEL_CLASS_NAME,
    NODE_WAVE_CLASS_NAME
} from '../constants';
import { DEFAULT_STYLES } from '../../constants/default';
import { ForceAtlasNodeElement } from '../../interfaces';

export function drawNode(
    board: PlaitBoard,
    node: ForceAtlasNodeElement,
    point: Point,
    options: { iconG?: SVGGElement; isActive: boolean; opacity?: number }
) {
    const roughSVG = PlaitBoard.getRoughSVG(board);
    const nodeStyles: NodeStyles = {
        ...DEFAULT_NODE_STYLES,
        ...(node.styles || {})
    };
    let { x, y } = normalizePoint(point);
    let diameter = node.size ?? DEFAULT_NODE_SIZE;
    if (options.isActive) {
        diameter = diameter * DEFAULT_ACTIVE_NODE_SIZE_MULTIPLIER;
    }
    const nodeG = drawCircle(roughSVG, [x, y], diameter, nodeStyles);
    nodeG.classList.add(NODE_CLASS_NAME);

    const labelWidth = node.styles?.labelWidth ?? DEFAULT_NODE_LABEL_WIDTH;
    const labelHeight = node.styles?.labelHeight ?? DEFAULT_NODE_LABEL_HEIGHT;
    const textForeignObject = createForeignObject(x - labelWidth / 2, y, labelWidth, labelHeight);
    const textContainer = document.createElement('div');
    textContainer.classList.add(NODE_LABEL_CLASS_NAME);
    textContainer.setAttribute('style', DEFAULT_NODE_LABEL_STYLE);
    const text = document.createElement('span');
    text.innerText = node.label;
    textContainer.append(text);
    textForeignObject.append(textContainer);
    if (options.isActive) {
        const waveDiameter = diameter * DEFAULT_ACTIVE_WAVE_NODE_SIZE_MULTIPLIER;
        const waveCircle = drawCircle(roughSVG, [x, y], waveDiameter, nodeStyles);
        waveCircle.setAttribute('opacity', ACTIVE_BACKGROUND_NODE_ALPHA.toString());
        nodeG.prepend(waveCircle);

        const pulseCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        pulseCircle.setAttribute('class', NODE_WAVE_CLASS_NAME);
        pulseCircle.setAttribute('cx', `${x}`);
        pulseCircle.setAttribute('cy', `${y}`);
        pulseCircle.setAttribute('r', `${diameter / 2}`);
        pulseCircle.setAttribute('fill', nodeStyles.fill ?? DEFAULT_NODE_BACKGROUND_COLOR);
        pulseCircle.setAttribute('opacity', '0');
        pulseCircle.setAttribute('pointer-events', 'none');
        nodeG.prepend(pulseCircle);

        textForeignObject.setAttribute('y', `${y + waveDiameter / 2}`);
    } else {
        textForeignObject.setAttribute('y', `${y + diameter / 2}`);
        nodeG.setAttribute('opacity', (options.opacity ?? 1).toString());
    }
    if (options.iconG) {
        nodeG.append(options.iconG);
    }
    nodeG.append(textForeignObject);
    return nodeG;
}

export interface EdgePathOptions {
    startRadius?: number;
    endRadius?: number;
    selfLoopAngle?: number;
}

export function getEdgePathData(
    startPoint: Point,
    endPoint: Point,
    direction: EdgeDirection,
    isMutual: boolean,
    isTargetSelf?: boolean,
    options?: EdgePathOptions
) {
    const padStart = options?.startRadius ?? DEFAULT_NODE_SIZE / 2;
    const padEnd = options?.endRadius ?? DEFAULT_NODE_SIZE / 2;
    if (!isTargetSelf) {
        const arrow = getArrow(startPoint[0], startPoint[1], endPoint[0], endPoint[1], {
            stretch: 0.4,
            flip: direction === EdgeDirection.NONE ? false : isMutual,
            padEnd,
            padStart
        });
        const [sx, sy, cx, cy, ex, ey] = arrow;
        return `M${sx},${sy} Q${cx},${cy} ${ex},${ey}`;
    }
    const x = startPoint[0];
    const y = startPoint[1];
    const besselX = 36;
    const besselY = 68;
    const angle = 55;
    const angleRad = (angle * Math.PI) / 180;
    const offsetX = padStart * Math.cos(angleRad);
    const offsetY = padStart * Math.sin(angleRad);
    const loopAngle = options?.selfLoopAngle ?? -Math.PI / 2;
    const rotation = loopAngle + Math.PI / 2;
    const cosR = Math.cos(rotation);
    const sinR = Math.sin(rotation);
    const rotate = (lx: number, ly: number): Point => [x + lx * cosR - ly * sinR, y + lx * sinR + ly * cosR];
    const [sx, sy] = rotate(-offsetX, -offsetY);
    const [c1x, c1y] = rotate(-besselX, -besselY);
    const [c2x, c2y] = rotate(besselX, -besselY);
    const [ex, ey] = rotate(offsetX, -offsetY);
    return `M ${sx},${sy} C ${c1x},${c1y}, ${c2x} ${c2y} ${ex},${ey}`;
}

export function drawEdge(
    startPoint: Point,
    endPoint: Point,
    direction: EdgeDirection,
    isMutual: boolean,
    isTargetSelf?: boolean,
    options?: EdgePathOptions
) {
    const g = createG();
    const path = createPath();
    path.setAttribute('d', getEdgePathData(startPoint, endPoint, direction, isMutual, isTargetSelf, options));
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', DEFAULT_LINE_STYLES.color[direction]);
    path.setAttribute('opacity', DEFAULT_LINE_STYLES.opacity[direction].toString());
    g.append(path);
    return {
        g,
        path
    };
}

export function drawParticle(board: PlaitBoard, startPoint: Point, direction: EdgeDirection) {
    const roughSVG = PlaitBoard.getRoughSVG(board);
    const pointG = drawCircle(roughSVG, [0, 0], DEFAULT_EDGE_PARTICLE_SIZE, {
        ...DEFAULT_STYLES,
        strokeWidth: 0,
        fill: DEFAULT_LINE_STYLES.color[direction]
    });
    pointG.setAttribute('transform', `translate(${startPoint[0]}, ${startPoint[1]})`);
    return pointG;
}
