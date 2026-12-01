//@solved
export function part1(lines) {
    let sum = 0;

    for (const line of lines) {
        for (const [_, a, b] of line.matchAll(/mul\((\d{1,3}),(\d{1,3})\)/g)) {
            sum += parseInt(a) * parseInt(b);
        }
    }

    return sum;
}

//@solved
export function part2(lines) {
    let sum = 0;

    for (const part of lines.join("\n").split("do()").map(l => l.split("don't()")[0])) {
        for (const [_, a, b] of part.matchAll(/mul\((\d{1,3}),(\d{1,3})\)/g)) {
            sum += a * b;
        }
    }

    return sum;
}