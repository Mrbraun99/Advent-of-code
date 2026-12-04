//@solved
export function part1(lines) {
    const { grid } = Input.parse(lines, [
        { "key": "grid", "repeat": Input.UNTIL_EOF, "format": line => line.split("").map(value => parseInt(value)) }
    ]);

    const size_x = FnLib.Array2D.getSizeX(grid);
    const size_y = FnLib.Array2D.getSizeY(grid);

    let trail_head_count = 0;
    let trail_heads;

    function FindTrailHead(x, y) {
        if (grid[y][x] == 9) {
            trail_heads.add(x + "-" + y);
            return;
        }

        if (y + 1 < size_y && grid[y + 1][x] == grid[y][x] + 1) {
            FindTrailHead(x, y + 1);
        }

        if (y - 1 >= 0 && grid[y - 1][x] == grid[y][x] + 1) {
            FindTrailHead(x, y - 1);
        }

        if (x + 1 < size_x && grid[y][x + 1] == grid[y][x] + 1) {
            FindTrailHead(x + 1, y);
        }

        if (x - 1 >= 0 && grid[y][x - 1] == grid[y][x] + 1) {
            FindTrailHead(x - 1, y);
        }
    }

    for (let y = 0; y < size_y; y++) {
        for (let x = 0; x < size_x; x++) {
            if (grid[y][x] == 0) {
                trail_heads = new Set();
                FindTrailHead(x, y);
                trail_head_count += trail_heads.size;
            }
        }
    }

    return trail_head_count;
}

//@solved
export function part2(lines) {
    const { grid } = Input.parse(lines, [
        { "key": "grid", "repeat": Input.UNTIL_EOF, "format": line => line.split("").map(value => parseInt(value)) }
    ]);

    const size_x = FnLib.Array2D.getSizeX(grid);
    const size_y = FnLib.Array2D.getSizeY(grid);

    let trail_head_count = 0;

    function FindTrailHead(x, y) {
        if (grid[y][x] == 9) {
            trail_head_count++;
            return;
        }

        if (y + 1 < size_y && grid[y + 1][x] == grid[y][x] + 1) {
            FindTrailHead(x, y + 1);
        }

        if (y - 1 >= 0 && grid[y - 1][x] == grid[y][x] + 1) {
            FindTrailHead(x, y - 1);
        }

        if (x + 1 < size_x && grid[y][x + 1] == grid[y][x] + 1) {
            FindTrailHead(x + 1, y);
        }

        if (x - 1 >= 0 && grid[y][x - 1] == grid[y][x] + 1) {
            FindTrailHead(x - 1, y);
        }
    }

    for (let y = 0; y < size_y; y++) {
        for (let x = 0; x < size_x; x++) {
            if (grid[y][x] == 0) {
                FindTrailHead(x, y);
            }
        }
    }

    return trail_head_count;
}