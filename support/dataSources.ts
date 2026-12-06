import * as fs from 'fs';
import {Solution as SolutionInterface} from "../Solution";

export type RawAnswers = {
    "part1Examples": number[],
    "part2Examples": number[],
    "part1": number,
    "part2": number,
};

export type Answers = {
    "part1Examples": bigint[],
    "part2Examples": bigint[],
    "part1": bigint,
    "part2": bigint,
};

export type RawData = {
    "part1Examples": string[],
    "part2Examples": string[],
    "real": string
};

export function readAnswers(year: number, day: number): Answers {
    const rawAnswers: RawAnswers = JSON.parse(fs.readFileSync(`./${year}/${day}/answers.json`, 'utf8'));
    return {
        "part1Examples": rawAnswers.part1Examples.map(answer => BigInt(answer)),
        "part2Examples": rawAnswers.part2Examples.map(answer => BigInt(answer)),
        "part1": BigInt(rawAnswers.part1),
        "part2": BigInt(rawAnswers.part2),
    };
}

export function readData(year: number, day: number): RawData {
    return  JSON.parse(fs.readFileSync(`./${year}/${day}/data.json`, 'utf8'));
}

export function selectData(
    solution: SolutionInterface,
    part: number,
    isExample: boolean,
    example: number | null
): string|string[] {
    // Read all data and answers to run against requested solution
    const data = readData(solution.year, solution.day);

    if (!isExample) {
        return [data.real];
    } else {
        // Runs single example as specified
        if (example != null && !isNaN(example)) {
            if (part == 1) {
                const returnData = data.part1Examples[example - 1];
                if (!returnData) {
                    throw `Example ${example} does not exist for day ${solution.day} of ${solution.year}, Part ${part}`
                }
                return returnData;
            } else {
                const returnData = data.part2Examples[example - 1];
                if (!returnData) {
                    throw `Example ${example} does not exist for day ${solution.day} of ${solution.year}, Part ${part}`
                }
                return returnData;
            }
        } else {
            if (part == 1) {
                return data.part1Examples;
            } else {
                return data.part2Examples;
            }
        }
    }
}