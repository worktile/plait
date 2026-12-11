import { PlaitBoard, PlaitElement } from '../interfaces';
import { setupTestingBoard, TestingBoardFixture } from '../testing';
import { BoardTransforms } from './board';

describe('board transforms', () => {
    let fixture: TestingBoardFixture;
    let board: PlaitBoard;

    const children: PlaitElement[] = [
        {
            id: 'node-1',
            points: [
                [300, 200],
                [340, 240]
            ]
        },
        {
            id: 'node-2',
            points: [
                [700, 400],
                [740, 440]
            ]
        }
    ];

    beforeEach(() => {
        fixture = setupTestingBoard([], children);
        board = fixture.board;
        board.getRectangle = (element) => {
            if (element.points?.length === 2) {
                return {
                    x: element.points[0][0],
                    y: element.points[0][1],
                    width: element.points[1][0] - element.points[0][0],
                    height: element.points[1][1] - element.points[0][1]
                };
            }
            return { x: 0, y: 0, width: 0, height: 0 };
        };
        const container = PlaitBoard.getBoardContainer(board);
        spyOn(container, 'getBoundingClientRect').and.returnValue({
            x: 0,
            y: 0,
            left: 0,
            top: 0,
            right: 800,
            bottom: 600,
            width: 800,
            height: 600,
            toJSON: () => ({})
        } as DOMRect);
    });

    afterEach(() => {
        fixture.destroy();
    });

    it('should center the target point regardless of content bounding box center', () => {
        BoardTransforms.moveToCenter(board, [720, 420]);
        expect(board.viewport.origination).toEqual([320, 120]);
    });

    it('should respect current zoom level when centering target point', () => {
        board.viewport = { ...board.viewport, zoom: 2 };
        BoardTransforms.moveToCenter(board, [500, 300]);
        expect(board.viewport.origination).toEqual([300, 150]);
    });
});
