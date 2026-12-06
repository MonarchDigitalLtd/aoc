import {Solution as SolutionInterface} from "../../Solution";

export default class Solution implements SolutionInterface {
    readonly year = 2026;
    readonly day = 3;

    calculatePart1(rawData: string): bigint {
        const grid = this.parseData(rawData)

        const boxes: Box[] = [];
        for (let x = 0; x < grid.width; x++) {
            // First get all tree coordinates in row
            const treeCoords: Coord[] = [];
            for (let y = 0; y < grid.height; y++) {
                const coord = new Coord(x, y);

                if (grid.contains(coord, '#')) {
                    treeCoords.push(coord);
                }
            }

            // Now for each pairing calculate the distance and see if there are trees in the correct positions to make
            // a square
            do {
                const currentCoord: Coord = <Coord>treeCoords.shift();
                treeCoords.forEach(coord => {
                    const distance = coord.y - currentCoord.y;

                    if (
                        grid.contains(new Coord(coord.x + distance, coord.y), '#')
                        && grid.contains(new Coord(currentCoord.x + distance, currentCoord.y), '#')
                    ) {
                        boxes.push(new Box(currentCoord.x, currentCoord.y, distance));
                    }
                });

            } while (treeCoords.length > 1);
        }
        return BigInt(boxes.length);
    }

    calculatePart2(_rawData: string): bigint {
        return BigInt(-1);
    }

    private parseData(rawData: string): Grid<string> {
        return new Grid(rawData.split("\n").map(row => row.split("")))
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
        try {
            const cellData = this.get(coord);
            return cellData == contents;
        } catch (_) {
            return false;
        }
    }

    get width(): number {
        return this.data[0].length;
    }

    get height(): number {
        return this.data.length;
    }
}