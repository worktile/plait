import { PlaitBoard, PlaitElement } from '../interfaces';
import { setupTestingBoard } from '../testing';
import { getElementById } from '../utils/element';
import { ElementFlavour } from './element/element-flavour';
import { ListRender } from './list-render';

describe('ListRender', () => {
    it('resolves the updated target when a connected line renders before it', () => {
        const line = { id: 'line', targetId: 'target' };
        const target: PlaitElement = { id: 'target', points: [[100, 0]] };
        const fixture = setupTestingBoard([], [line, target]);
        const { board } = fixture;
        let renderedTarget: PlaitElement | undefined;
        class Line extends ElementFlavour {
            onContextChanged() {
                renderedTarget = getElementById(this.board, this.element.targetId);
            }
        }
        board.drawElement = ({ element }) => (element === line ? Line : ElementFlavour);
        const render = new ListRender(board);
        const context = { board, parent: board, parentG: PlaitBoard.getElementHost(board) };
        render.initialize(board.children, context);

        const moved: PlaitElement = { ...target, points: [[280, 0]] };
        board.children = [line, moved];
        render.update(board.children, context);
        expect(renderedTarget).toBe(moved);

        render.destroy();
        fixture.destroy();
    });
});

describe('mountElementG', () => {
    describe('default', () => {
        it('container g should have correct position', () => {});
        it('children element should have a root container g', () => {});
        it(`children element's g should have been before of it's parent element container g`, () => {});
        it(`should add to correct position when insert a element`, () => {});
        it(`should add to correct position when insert a child element`, () => {});
        it(`should add to correct position when insert a element at start position`, () => {});
        it(`should add to correct position when insert a child element at start position`, () => {});
    });
    describe('move', () => {
        it('should move container g to correct when move element', () => {});
        it('should move container g to correct when move element to start position', () => {});
        it('should move container g to correct when move element to start position and element has been updated', () => {});
        it('should move multiple container g to correct when move multiple elements to start position', () => {});
    });
});
