
export interface Solution {
    readonly year: number;
    readonly day: number;
    calculatePart1(rawData: string): bigint;
    calculatePart2(rawData: string): bigint;
}