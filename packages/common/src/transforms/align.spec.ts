import {
    PlaitBoard,
    PlaitElement,
    PlaitGroupElement,
    Point,
    RectangleClient,
    TestingBoardFixture,
    getRectangleByGroup,
    getSelectedElements,
    setupTestingBoard
} from '@plait/core';
import { AlignTransform } from './align';

const rectangle = (id: string, x: number, y: number, width: number, height: number, angle = 0): PlaitElement => ({
    id,
    type: 'geometry',
    shape: 'rectangle',
    angle,
    points: [
        [x, y],
        [x + width, y + height]
    ]
});

describe('AlignTransform', () => {
    let fixture: TestingBoardFixture;

    function select(children: PlaitElement[]) {
        const withRectangles = (board: PlaitBoard) => {
            board.getRectangle = (element) => {
                if (PlaitGroupElement.isGroup(element)) return getRectangleByGroup(board, element, true);
                return element.points ? RectangleClient.getRectangleByPoints(element.points) : null;
            };
            return board;
        };
        fixture = setupTestingBoard([withRectangles], children, {
            selectedElements: children.filter((element) => !PlaitGroupElement.isGroup(element))
        });
        return fixture.board;
    }

    afterEach(() => fixture.destroy());

    const alignments: [keyof AlignTransform, Point, Point][] = [
        ['alignLeft', [0, 0], [-200, 0]],
        ['alignRight', [230, 0], [0, 0]],
        ['alignHorizontalCenter', [115, 0], [-100, 0]],
        ['alignTop', [0, 0], [0, -210]],
        ['alignBottom', [0, 150], [0, 0]],
        ['alignVerticalCenter', [0, 75], [0, -105]]
    ];

    for (const [command, offsetA, offsetB] of alignments) {
        it(`uses the rotated bounds for ${command}`, () => {
            const elements = [rectangle('a', 170, 150, 120, 40, Math.PI / 2), rectangle('b', 410, 320, 70, 60)];
            const board = select(elements);

            AlignTransform[command](board);

            elements.forEach((element, i) => {
                const offset = i === 0 ? offsetA : offsetB;
                element.points!.forEach(([x, y], j) => {
                    expect(board.children[i].points![j][0]).toBeCloseTo(x + offset[0], 8);
                    expect(board.children[i].points![j][1]).toBeCloseTo(y + offset[1], 8);
                });
                expect(board.children[i].angle).toBe(element.angle);
            });
        });
    }

    it('aligns along the board axis when both rectangles have the same angle', () => {
        const board = select([rectangle('a', 100, 100, 120, 40, Math.PI / 4), rectangle('b', 250, 360, 120, 40, Math.PI / 4)]);

        AlignTransform.alignLeft(board);

        expect(board.children[0].points![0][0]).toBeCloseTo(100, 8);
        expect(board.children[1].points![0][0]).toBeCloseTo(100, 8);
    });

    it('moves a group by the outer edges of its rotated members', () => {
        const board = select([
            { ...rectangle('a', 170, 150, 120, 40, Math.PI / 2), groupId: 'g' },
            { ...rectangle('b', 300, 250, 80, 40, Math.PI / 2), groupId: 'g' },
            { id: 'g', type: 'group' },
            rectangle('anchor', 100, 400, 20, 20)
        ]);

        AlignTransform.alignLeft(board);

        expect(board.children[0].points![0][0]).toBeCloseTo(60, 8);
        expect(board.children[1].points![0][0]).toBeCloseTo(190, 8);
        expect(board.children[3].points![0][0]).toBe(100);
    });

    for (const horizontal of [true, false]) {
        const command = horizontal ? 'distributeHorizontal' : 'distributeVertical';
        const box = (id: string, start: number, row: number, length: number) =>
            horizontal ? rectangle(id, start, row, length, 50) : rectangle(id, row, start, 50, length);

        it(`keeps all three objects in place when one spans both ends of ${command}`, () => {
            const elements = [box('a', 140, 140, 300), box('b', 170, 250, 50), box('c', 350, 360, 50)];
            const board = select(elements);

            AlignTransform[command](board);

            expect(board.children).toEqual(elements);
            expect(board.operations.length).toBe(0);
        });

        const spanning = [box('a', 140, 140, 300), box('outer', 100, 30, 400)];
        for (const excluded of [[], spanning.slice(0, 1), spanning]) {
            it(`applies ${command} with ${excluded.length} spanning objects`, () => {
                const b = box('b', 170, 250, 50);
                const c = box('c', 350, 360, 50);
                const elements = [...excluded, c, box('middle', 230, 305, 50), b];
                const board = select(elements);

                AlignTransform[command](board);

                expect(board.children).toEqual([...excluded, c, box('middle', 260, 305, 50), b]);
                expect(
                    getSelectedElements(board)
                        .map((element) => element.id)
                        .sort()
                ).toEqual(elements.map((element) => element.id).sort());
            });
        }
    }

    it('distributes a remaining group as a single object', () => {
        const a = rectangle('a', 140, 140, 300, 50);
        const b = rectangle('b', 170, 250, 50, 50);
        const c = rectangle('c', 350, 360, 50, 50);
        const group = { id: 'g', type: 'group' };
        const member = (id: string, x: number, width: number) => ({ ...rectangle(id, x, 305, width, 30), groupId: group.id });
        const board = select([a, b, member('m1', 230, 15), member('m2', 255, 25), group, c]);

        AlignTransform.distributeHorizontal(board);

        expect(board.children).toEqual([a, b, member('m1', 260, 15), member('m2', 285, 25), group, c]);
    });

    it('excludes an object that spans both ends only after rotation', () => {
        const elements = [
            rectangle('rotated', 265, 15, 50, 300, Math.PI / 2),
            rectangle('b', 170, 250, 50, 50),
            rectangle('c', 350, 360, 50, 50)
        ];
        const board = select(elements);

        AlignTransform.distributeHorizontal(board);

        expect(board.children).toEqual(elements);
        expect(board.operations.length).toBe(0);
    });
});
