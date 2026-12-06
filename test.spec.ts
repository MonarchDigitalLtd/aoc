
import {describe, expect, test} from '@jest/globals';
import {Solution as SolutionInterface} from "./Solution";
import {readAnswers, readData} from "./support/dataSources";


describe('Run daily solutions', () => {
    const years = [
        {
            year: 2026,
            days: [1, 2, 3],
        },
    ];

    function runTests(solution: SolutionInterface, year: number) {
        const answers = readAnswers(year, solution.day);
        const data = readData(year, solution.day);

        describe(`${year}`, () => {
                describe(`Day ${solution.day} Part 1 Examples`, () => {
                data.part1Examples.forEach((exampleData, index) => {
                    test(`Example ${index + 1}`, () => {
                        expect(solution.calculatePart1(exampleData)).toEqual(answers.part1Examples[index]);
                    });
                });
            });

            test(`Day ${solution.day} Part 1`, () => {
                expect(solution.calculatePart1(data.real)).toEqual(answers.part1);
            });

            describe(`Day ${solution.day} Part 2 Examples`, () => {
                data.part2Examples.forEach((exampleData, index) => {
                    test(`Example ${index + 1}`, () => {
                        expect(solution.calculatePart2(exampleData)).toEqual(answers.part2Examples[index]);
                    });
                });
            });

            test(`Day ${solution.day} Part 2`, () => {
                expect(solution.calculatePart2(data.real)).toEqual(answers.part2);
            });
        });
    }

    years.forEach(year =>  {
        year.days.forEach(day => {
            const Solution = require(`./2026/${day}/Solution`).default;
            const solution: SolutionInterface = new Solution;
            runTests(solution, year.year);
        });
    });
});