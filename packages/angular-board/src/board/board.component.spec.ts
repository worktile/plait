import { TestBed } from '@angular/core/testing';
import { PlaitBoard } from '@plait/core';
import { PlaitBoardComponent } from './board.component';

describe('PlaitBoardComponent', () => {
    it('does not reverse wheel zoom below the manual minimum after fitting a large board', () => {
        const fixture = TestBed.createComponent(PlaitBoardComponent);
        fixture.detectChanges();
        const { board } = fixture.componentInstance;
        board.viewport = { zoom: 0.08, origination: [0, 0] };
        const wheel = (deltaY: number) =>
            PlaitBoard.getHost(board).dispatchEvent(new WheelEvent('wheel', { ctrlKey: true, deltaY, bubbles: true, cancelable: true }));
        wheel(100);
        expect(board.viewport.zoom).toBe(0.08);
        wheel(-100);
        expect(board.viewport.zoom).toBeCloseTo(0.18);
        wheel(100);
        expect(board.viewport.zoom).toBe(0.1);
    });

    it('destroys element renderers while the board and its viewport are still available', () => {
        const fixture = TestBed.createComponent(PlaitBoardComponent);
        fixture.detectChanges();
        const { board, listRender } = fixture.componentInstance;
        const viewport = PlaitBoard.getViewportContainer(board);
        const destroy = listRender.destroy.bind(listRender);
        const cleanup = spyOn(listRender, 'destroy').and.callFake(() => {
            expect(PlaitBoard.getViewportContainer(board)).toBe(viewport);
            destroy();
        });
        fixture.destroy();
        expect(cleanup).toHaveBeenCalledTimes(1);
        expect(PlaitBoard.isAlive(board)).toBeFalse();
    });
});
