const {ArgumentParser} = require('argparse')

export class CliArgs {
    constructor(
        readonly year: number,
        readonly day: number,
        readonly part: number,
        readonly solution: boolean,
        readonly example: number | null,
    ) {
    }
}

export function readCliArgs(): CliArgs {
    const parser = new ArgumentParser({description: 'Runs Advent of code solutions.'})

    parser.add_argument('-y', '--year', {
        help: 'The year to execute a solution for',
        nargs: 1,
        required: true,
        type: 'int',
    });
    parser.add_argument('-d', '--day', {
        choices: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
        help: 'The day to execute a solution for',
        nargs: 1,
        required: true,
        type: 'int',
    });
    parser.add_argument('-p', '--part', {
        choices: [1, 2],
        help: 'The part of the solution to run (part 1 or 2)',
        nargs: 1,
        required: true,
        type: 'int',
    });
    parser.add_argument('-s', '--solution', {
        action: 'store_true',
        help: 'Executes the solution for the specified day and part',
    });
    parser.add_argument('-e', '--example', {
        const: null,
        help: 'The example to execute (if a value is omitted all examples are executed)',
        nargs: '?',
        type: 'int',
    });
    let args = parser.parse_args();

    return new CliArgs(args.year[0], args.day[0], args.part[0], args.solution, args.example);
}