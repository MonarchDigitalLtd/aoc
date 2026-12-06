import {Solution as SolutionInterface} from "../../Solution";

export default class Solution implements SolutionInterface {
    readonly year = 2026;
    readonly day = 3;

    calculatePart1(rawData: string): bigint {
        const grid = this.parseData(rawData)

        let possibleHorizontalSides: Side[] = [];

        // Exhaustively find all possible valid horizontal edges of the box
        for (let x = 0; x < grid.width; x++) {
            const treeCoords: Coord[] = [];
            for (let y = 0; y < grid.height; y++) {
                const coord = new Coord(x, y);

                if (grid.contains(coord, '#')) {
                    treeCoords.push(coord);
                }
            }

            possibleHorizontalSides = possibleHorizontalSides.concat(this.buildPossibleSides(treeCoords));
        }

        // Attempt to pair off all possible horizontal sides
        const boxes: Box[] = [];
        do {
            const currentSide: Side = possibleHorizontalSides.shift();

            possibleHorizontalSides.forEach(side => {
                if (
                    currentSide.distance == side.distance
                    && currentSide.from.y == side.from.y
                    && currentSide.from.x + currentSide.distance == side.from.x
                ) {
                    boxes.push(new Box(
                        currentSide.from.x,
                        currentSide.from.y,
                        currentSide.distance
                    ));
                }
            });

        } while (possibleHorizontalSides.length > 1);

        return BigInt(boxes.length);
    }

    calculatePart2(_rawData: string): bigint {
        return BigInt(-1);
    }

    private parseData(rawData: string): Grid<string> {
        return new Grid(rawData.split("\n").map(row => row.split("")))
    }

    private buildPossibleSides(rowCoords: Coord[]): Side[] {
        const sides: Side[] = [];

        // Clone array so we don't modify what is passed in
        rowCoords = rowCoords.slice();
        do {
            const currentCoord: Coord = rowCoords.shift();
            rowCoords.forEach(coord => sides.push(new Side(currentCoord, coord)));
        } while (rowCoords.length > 1);

        return sides;
    }
}


class Side {
    constructor(
        public readonly from: Coord,
        public readonly to: Coord,
    ) {
    }

    get distance(): number {
        // Either both Xs or both Ys will be the same so one side of this is always 0 and so it works out nicely
        return Math.abs(this.from.x - this.to.x) + Math.abs(this.from.y - this.to.y);
    }
}

class Box {
    constructor(
        public readonly left: number,
        public readonly top: number,
        public readonly size: number
    ) {}
}

class Coord {
    constructor(
        readonly x: number,
        readonly y: number,
    ) {}
}

class Grid<CellType> {
    constructor(
        private data: CellType[][]
    ) {
        if (this.data.length == 0) {
            throw "Invalid data provided, grid contains 0 rows";
        }

        if (this.data[0]?.length == 0) {
            throw "Invalid data provided, grid contains 0 columns";
        }
    }

    get(coord: Coord): CellType {
        const cellData = this.data[coord.y]?.[coord.x];
        if (!cellData) {
            throw `Invalid coordinates ${coord.y}, ${coord.x} provided`;
        }
        return cellData;
    }

    contains(coord: Coord, contents: CellType): boolean {
        const cellData = this.get(coord);
        return cellData == contents;
    }

    get width(): number {
        return this.data[0].length;
    }

    get height(): number {
        return this.data.length;
    }
}