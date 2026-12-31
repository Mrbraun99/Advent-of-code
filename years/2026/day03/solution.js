//@solved
export function part1(lines) {
    const { grid } = Input.parse(lines, [
        { "key": "grid", "repeat": Input.UNTIL_EOF, "format": line => line.split("") }
    ]);

    const size_x = FnLib.Array2D.getSizeX(grid);
    const size_y = FnLib.Array2D.getSizeY(grid);

    let square_count = 0;
    for (let y = 0; y < size_y - 1; y++) {
        for (let x = 0; x < size_x - 1; x++) {
            if (grid[y][x] != "#") continue;

            const max_distance = Math.min(size_y - y, size_x - x);

            for (let d = 1; d < max_distance; d++) {
                if (grid[y + d][x] == "#" && grid[y][x + d] == "#" && grid[y + d][x + d] == "#") {
                    square_count++;
                }
            }
        }
    }

    return square_count;
}

//@solved
export function part2(lines) {
    const { grid } = Input.parse(lines, [
        { "key": "grid", "repeat": Input.UNTIL_EOF, "format": line => line.split("") }
    ]);

    const size_x = FnLib.Array2D.getSizeX(grid);
    const size_y = FnLib.Array2D.getSizeY(grid);

    const trees = [];
    for (let y = 0; y < size_y; y++) {
        for (let x = 0; x < size_x; x++) {
            if (grid[y][x] == "#") {
                trees.push({ x, y });
            }
        }
    }

    let square_count = 0;
    for (let i = 0; i < trees.length - 1; i++) {
        for (let j = i + 1; j < trees.length; j++) {
            const dx = trees[j].x - trees[i].x;
            const dy = trees[j].y - trees[i].y;

            if (dx <= 0) continue;
            if (trees[i].y + dx >= size_y) continue;
            if (trees[j].y + dx >= size_y) continue;


            if (grid[trees[i].y + dx][trees[i].x - dy] == "#" && grid[trees[j].y + dx][trees[j].x - dy] == "#") {
                square_count++;
            }
        }
    }

    return square_count;
}