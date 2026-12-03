//@solved
export function part1(lines) {
    const { grid } = Input.parse(lines, [
        { "key": "grid", "repeat": Input.UNTIL_EOF, "format": line => line.split("") }
    ]);

    const size_x = FnLib.Array2D.getSizeX(grid);
    const size_y = FnLib.Array2D.getSizeY(grid);

    const rules = [
        { "condition": (x, y) => y - 3 >= 0, "offsets": [{ x: 0, y: -1, "char": "M" }, { x: 0, y: -2, "char": "A" }, { x: 0, y: -3, "char": "S" }] },
        { "condition": (x, y) => y + 3 < size_y, "offsets": [{ x: 0, y: 1, "char": "M" }, { x: 0, y: 2, "char": "A" }, { x: 0, y: 3, "char": "S" }] },
        { "condition": (x, y) => x - 3 >= 0, "offsets": [{ x: -1, y: 0, "char": "M" }, { x: -2, y: 0, "char": "A" }, { x: -3, y: 0, "char": "S" }] },
        { "condition": (x, y) => x + 3 < size_x, "offsets": [{ x: 1, y: 0, "char": "M" }, { x: 2, y: 0, "char": "A" }, { x: 3, y: 0, "char": "S" }] },
        { "condition": (x, y) => y - 3 >= 0 && x - 3 >= 0, "offsets": [{ x: -1, y: -1, "char": "M" }, { x: -2, y: -2, "char": "A" }, { x: -3, y: -3, "char": "S" }] },
        { "condition": (x, y) => y + 3 < size_y && x + 3 < size_x, "offsets": [{ x: 1, y: 1, "char": "M" }, { x: 2, y: 2, "char": "A" }, { x: 3, y: 3, "char": "S" }] },
        { "condition": (x, y) => y - 3 >= 0 && x + 3 < size_x, "offsets": [{ x: 1, y: -1, "char": "M" }, { x: 2, y: -2, "char": "A" }, { x: 3, y: -3, "char": "S" }] },
        { "condition": (x, y) => y + 3 < size_y && x - 3 >= 0, "offsets": [{ x: -1, y: 1, "char": "M" }, { x: -2, y: 2, "char": "A" }, { x: -3, y: 3, "char": "S" }] }
    ];

    let xmas_count = 0;

    for (let y = 0; y < size_y; y++) {
        for (let x = 0; x < size_x; x++) {
            if (grid[y][x] == "X") {
                for (const rule of rules) {
                    if (rule.condition(x, y) && rule.offsets.every(offset => grid[y + offset.y][x + offset.x] == offset.char)) {
                        xmas_count++;
                    }
                }
            }
        }
    }

    return xmas_count;
}

//@solved
export function part2(lines) {
    const { grid } = Input.parse(lines, [
        { "key": "grid", "repeat": Input.UNTIL_EOF, "format": line => line.split("") }
    ]);

    const size_x = FnLib.Array2D.getSizeX(grid);
    const size_y = FnLib.Array2D.getSizeY(grid);

    let xmas_count = 0;

    for (let y = 1; y < size_y - 1; y++) {
        for (let x = 1; x < size_x - 1; x++) {
            if (grid[y][x] == "A") {
                if (grid[y - 1][x - 1] == "M" && grid[y + 1][x + 1] == "S" && grid[y + 1][x - 1] == "M" && grid[y - 1][x + 1] == "S") {
                    xmas_count++;
                }

                if (grid[y - 1][x - 1] == "M" && grid[y + 1][x + 1] == "S" && grid[y - 1][x + 1] == "M" && grid[y + 1][x - 1] == "S") {
                    xmas_count++;
                }

                if (grid[y - 1][x - 1] == "S" && grid[y + 1][x + 1] == "M" && grid[y + 1][x - 1] == "M" && grid[y - 1][x + 1] == "S") {
                    xmas_count++;
                }

                if (grid[y - 1][x - 1] == "S" && grid[y + 1][x + 1] == "M" && grid[y - 1][x + 1] == "M" && grid[y + 1][x - 1] == "S") {
                    xmas_count++;
                }
            }
        }
    }

    return xmas_count;
}