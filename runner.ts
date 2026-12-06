import {readCliArgs} from "./support/readCliArgs";
import {Solution as SolutionInterface} from "./Solution";
import fs from "fs";
import {selectData} from "./support/dataSources";

// Read And validate CLI args
const args = readCliArgs();
if (!args.solution && !args.example) {
    throw "One of \"--solution\" or \"--example\" must be provided";
}
console.log(`year ${args.year}, day ${args.day}, part ${args.part}`);
if (!fs.existsSync(`./${args.year}`)) {
    console.error(`Invalid year - no data could be found for the year ${args.year}.`);
    process.exit(1);
}
if (!fs.existsSync(`./${args.year}/${args.day}`)) {
    console.error(`Invalid year year and day - no data could be found for day ${args.day} of ${args.year}.`);
    process.exit(1);
}

// Construct and execute requested solution
const Solution = require(`./${args.year}/${args.day}/Solution`).default;
const solution: SolutionInterface = new Solution();

const data = selectData(solution, args.part, !args.solution, args.example)

if (typeof data == "string") {
    if (args.part == 1) {
        console.log(`Answer: ${solution.calculatePart1(data)}`);
    } else {
        console.log(`Answer: ${solution.calculatePart2(data)}`);
    }
} else {
    if (args.part == 1) {
        data.forEach(dataItem => {
            console.log(`Answer: ${solution.calculatePart1(dataItem)}`);
        });
    } else {
        data.forEach(dataItem => {
            console.log(`Answer: ${solution.calculatePart2(dataItem)}`);
        });
    }
}

//  console.log(data);
//
//  if (args.solution) {
//
//  } else {
//
//  }
//
//
// if (args.part == 1) {
//
// } else {
//
// }
//
// // const solution = new Solution.Solution();
//
//  console.log(solution);
//
// //     const foo = testThisThing.testThisThing()
// //     console.log(foo)
// // }