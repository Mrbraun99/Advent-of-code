//@solved
export function part1(lines) {
    const { buttons } = Input.parse(lines, [
        {
            "key": "buttons", "format": line => line.split(" ").map(Input.match([
                ["[{from:int}->{to:int}]", ({ from, to }) => {
                    return (input) => parseInt(input.toString().replaceAll(from, to));
                }],
                ["[*{value:int}]", ({ value }) => {
                    return (input) => input * value;
                }],
                ["[/{value:int}]", ({ value }) => {
                    return (input) => Math.floor(input / value);
                }],
                ["[{value:int}]", ({ value }) => {
                    return (input) => parseInt(input.toString() + value.toString());
                }],
                ["[oct]", () => {
                    return (input) => parseInt(input.toString(8));
                }],
                ["[bksp]", () => {
                    return (input) => Math.trunc(input / 10);
                }],
            ]))
        }
    ]);

    const results = new Set();

    function solve(value, depth) {
        if (depth == 3) {
            results.add(value);
            return;
        }

        for (const fn of buttons) {
            solve(fn(value), depth + 1);
        }
    }

    solve(0, 0);

    return FnLib.Array1D.sum([...results]);
}

//@solved
export function part2(lines) {
    const { buttons } = Input.parse(lines, [
        {
            "key": "buttons", "format": line => line.split(" ").map(Input.match([
                ["[{from:int}->{to:int}]", ({ from, to }) => {
                    return (input) => parseInt(input.toString().replaceAll(from, to));
                }],
                ["[*{value:int}]", ({ value }) => {
                    return (input) => input * value;
                }],
                ["[/{value:int}]", ({ value }) => {
                    return (input) => Math.floor(input / value);
                }],
                ["[{value:int}]", ({ value }) => {
                    return (input) => parseInt(input.toString() + value.toString());
                }],
                ["[oct]", () => {
                    return (input) => parseInt(input.toString(8));
                }],
                ["[bksp]", () => {
                    return (input) => Math.trunc(input / 10);
                }],
            ]))
        }
    ]);

    const results = new Set();

    function solve(value) {
        if (value.toString().length >= 5 || results.has(value)) {
            return;
        }

        results.add(value);

        for (const fn of buttons) {
            solve(fn(value));
        }
    }

    solve(0);

    return FnLib.Array1D.sum([...results]);
}