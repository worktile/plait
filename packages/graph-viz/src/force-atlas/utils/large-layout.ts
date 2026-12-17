import { Point } from '@plait/core';
import { ForceAtlasNodeElement } from '../../interfaces';
import { LAYOUT_NODE_MIN_GAP_X, LAYOUT_NODE_MIN_GAP_Y } from '../constants';

// Large neighborhoods often have a single hub. A sunflower layout gives each leaf
// a stable slot without running a synchronous force simulation on the UI thread.
export function layoutLargeNeighborhood(nodes: ForceAtlasNodeElement[], centerId?: string) {
    if (!nodes.length) return;
    const anchor = nodes.find((node) => node.id === centerId) ?? nodes.find((node) => node.isActive) ?? nodes[0];
    if (!anchor.points?.length) {
        anchor.points = [[0, 0]];
    }
    const [cx, cy] = anchor.points[0];
    const occupied = new Map<string, Point[]>();
    const gapX = LAYOUT_NODE_MIN_GAP_X;
    const gapY = LAYOUT_NODE_MIN_GAP_Y;
    const reserve = ([x, y]: Point, check: boolean) => {
        const col = Math.floor(x / gapX);
        const row = Math.floor(y / gapY);
        if (check) {
            for (let i = col - 1; i <= col + 1; i++) {
                for (let j = row - 1; j <= row + 1; j++) {
                    if (occupied.get(i + ':' + j)?.some(([a, b]) => Math.abs(x - a) < gapX && Math.abs(y - b) < gapY)) {
                        return false;
                    }
                }
            }
        }
        const key = col + ':' + row;
        const points = occupied.get(key) ?? [];
        points.push([x, y]);
        occupied.set(key, points);
        return true;
    };
    for (const node of nodes) {
        if (node.points?.length) reserve(node.points[0], false);
    }
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    let slot = 0;
    for (const node of nodes) {
        if (node.points?.length) continue;
        let point: Point;
        do {
            const angle = ++slot * goldenAngle;
            const radius = Math.sqrt(slot + 1) * 0.8;
            point = [cx + Math.cos(angle) * radius * gapX, cy + Math.sin(angle) * radius * gapY];
        } while (!reserve(point, true));
        node.points = [point];
    }
}
