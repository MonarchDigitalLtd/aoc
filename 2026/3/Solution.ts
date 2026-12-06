import {Solution as SolutionInterface} from "../../Solution";

export default class Solution implements SolutionInterface {
    readonly year = 2026;
    readonly day = 3;

    calculatePart1(_rawData: string): bigint {
        return BigInt(-1);
    }

    calculatePart2(_rawData: string): bigint {
        return BigInt(-1);
    }
}

// @ts-ignore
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

    get width(): number {
        // @ts-ignore The constructor checks ensure that there is always at least 1 row
        return this.data[0].length;
    }

    get height(): number {
        return this.data.length;
    }
}