//@solved
export function part1(lines) {
    const { program } = Input.parse(lines, [
        { "key": "program", "format": line => line.split("") }
    ]);

    const color_indexes = { "r": 0, "o": 1, "y": 2, "g": 3, "b": 4, "v": 5 };
    let current_color = "r";

    let distance = 0;
    for (const color of program) {
        distance += (color == current_color) ? 6 : FnLib.Math.mod(color_indexes[color] - color_indexes[current_color], 6);
        current_color = color;
    }

    return distance;
}

//@solved
export function part2(lines) {
    const { program } = Input.parse(lines, [
        { "key": "program", "format": line => line.split("") }
    ]);

    const frequency = {};

    for (const color of program) {
        if (frequency[color] == null) {
            frequency[color] = 0;
        }

        frequency[color]++;
    }

    const color_indexes = { "r": 0, "o": 1, "y": 2, "g": 3, "b": 4, "v": 5 };
    let current_color = "r";

    let distance = 0;
    for (const color of ["r", "v", "b", "g", "y", "o"]) {
        if ((frequency[color] ?? 0) > 0) {
            distance += (color == current_color) ? 6 : FnLib.Math.mod(color_indexes[color] - color_indexes[current_color], 6);
            distance += 6 * (frequency[color] - 1);
            current_color = color;
        }
    }

    return distance;
}