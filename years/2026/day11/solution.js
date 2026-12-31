//@solved
export function part1(lines) {
    let acc = 2026;

    for (const line of lines) {
        Input.match([
            ["acc = acc + {value:int} if acc < {c_value:int}", ({ value, c_value }) => { if (acc < c_value) acc += value }],
            ["acc = acc + {value:int} if acc > {c_value:int}", ({ value, c_value }) => { if (acc > c_value) acc += value }],
            ["acc = {value:int} - acc if acc < {c_value:int}", ({ value, c_value }) => { if (acc < c_value) acc = value - acc }],
            ["acc = {value:int} - acc if acc > {c_value:int}", ({ value, c_value }) => { if (acc > c_value) acc = value - acc }],
            ["acc = acc + {value:int}", ({ value }) => { acc += value }],
            ["acc = {value:int} - acc", ({ value }) => { acc = value - acc }],
        ], line);
    }

    return acc;
}

//@solved
export function part2(lines) {
    class Range {
        constructor(min, max) {
            this.min = min;
            this.max = max;
        }

        size() {
            return this.max - this.min + 1;
        }
    }

    function normalize(ranges) {
        if (ranges.length == 0) {
            return [];
        }

        ranges.sort((a, b) => a.min - b.min);

        const result = [ranges[0]];

        for (let i = 1; i < ranges.length; i++) {
            const current = ranges[i];
            const last = result[result.length - 1];

            if (current.min <= last.max + 1) {
                last.max = Math.max(last.max, current.max);
            } else {
                result.push(current);
            }
        }

        return result;
    }

    let result = [new Range(2026, 2026)];

    function process(f1, f2, f3) {
        const ranges = [];

        for (const range of result) {
            ranges.push(f1(range));
            ranges.push(f3(f2(range)));
        }

        return normalize(ranges.filter(range => range != null));
    }

    for (const line of [...lines].reverse()) {
        Input.match([
            ["acc = acc + {value:int} if acc < {c_value:int}", ({ value, c_value }) => {
                result = process(
                    range => range.max >= c_value ? new Range(Math.max(range.min, c_value), range.max) : null,
                    range => range.min - value < c_value ? new Range(range.min, Math.min(range.max, c_value - 1 + value)) : null,
                    range => range != null ? new Range(range.min - value, range.max - value) : null
                );
            }],
            ["acc = acc + {value:int} if acc > {c_value:int}", ({ value, c_value }) => {
                result = process(
                    range => range.min <= c_value ? new Range(range.min, Math.min(range.max, c_value)) : null,
                    range => range.max - value > c_value ? new Range(Math.max(range.min, c_value + 1 + value), range.max) : null,
                    range => range != null ? new Range(range.min - value, range.max - value) : null
                );
            }],
            ["acc = {value:int} - acc if acc < {c_value:int}", ({ value, c_value }) => {
                result = process(
                    range => range.max >= c_value ? new Range(Math.max(range.min, c_value), range.max) : null,
                    range => value - range.max < c_value ? new Range(Math.max(range.min, value - c_value + 1), range.max) : null,
                    range => range != null ? new Range(value - range.max, value - range.min) : null
                );
            }],
            ["acc = {value:int} - acc if acc > {c_value:int}", ({ value, c_value }) => {
                result = process(
                    range => range.min <= c_value ? new Range(range.min, Math.min(range.max, c_value)) : null,
                    range => value - range.min > c_value ? new Range(range.min, Math.min(range.max, value - c_value - 1)) : null,
                    range => range != null ? new Range(value - range.max, value - range.min) : null
                );
            }],
            ["acc = acc + {value:int}", ({ value }) => {
                result = process(
                    () => null,
                    range => range,
                    range => new Range(range.min - value, range.max - value)
                );
            }],
            ["acc = {value:int} - acc", ({ value }) => {
                result = process(
                    () => null,
                    range => range,
                    range => new Range(value - range.max, value - range.min)
                );
            }],
        ], line);
    }

    return FnLib.Array1D.sum(result, range => range.size());
}