//@solved
export function part1(lines) {
    const { input } = Input.parse(lines, [
        { "key": "input", "repeat": Input.UNTIL_EOF, "format": (line) => line.split("   ").map(value => parseInt(value)) }
    ]);

    const lists = FnLib.Array2D.transpose(input);

    lists[0].sort((a, b) => a - b);
    lists[1].sort((a, b) => a - b);

    let distance = 0;
    for (let i = 0; i < lines.length; i++) {
        distance += Math.abs(lists[0][i] - lists[1][i]);
    }

    return distance;
}

//@solved
export function part2(lines) {
    const { input } = Input.parse(lines, [
        { "key": "input", "repeat": Input.UNTIL_EOF, "format": (line) => line.split("   ").map(value => parseInt(value)) }
    ]);

    const lists = FnLib.Array2D.transpose(input);

    const frequency = {};

    for (const num of lists[1]) {
        if (frequency[num] == null) {
            frequency[num] = 0;
        }

        frequency[num]++;
    }

    let similarity_score = 0;
    for (let i = 0; i < lines.length; i++) {
        similarity_score += lists[0][i] * (frequency[lists[0][i]] ?? 0);
    }

    return similarity_score;
}