import {Solution as SolutionInterface} from "../../Solution";

export default class Solution implements SolutionInterface {
    readonly year = 2026;
    readonly day = 1;

    calculatePart1(rawData: string): bigint {
        return this.processData(this.parseData(rawData))
            .slice(0, 3)
            .reduce((sum, num) => sum * num, BigInt(1));
    }

    calculatePart2(rawData: string): bigint {
        const normalized = this.processData(this.parseData(rawData));
        return normalized
            .slice(Math.max(normalized.length - 3, 1))
            .reduce((sum, num) => sum * num, BigInt(1));
    }

    parseData(rawData: string): bigint[] {
        return rawData.split("\n").map((rawNum: string) => BigInt(rawNum));
    }

    private processData(parsedData: bigint[]): bigint[] {
        const nums : {[key: string]: bigint} = {};

        for (const num of parsedData) {
            let currentNum = nums[num.toString()] ?? BigInt(0);

            nums[num.toString()] = currentNum + BigInt(1);
        }

        return Object.keys(nums).sort((a, b) => {
            // @ts-ignore a and b are guaranteed to be present so we can ignore this warning
            return Number(nums[b] - nums[a]);
        }).map(num => BigInt(num));
    }
}