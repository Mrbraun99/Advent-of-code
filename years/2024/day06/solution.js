//@solved
export function part1(lines) {
    const { grid } = Input.parse(lines, [
        { "key": "grid", "repeat": Input.UNTIL_EOF, "format": line => line.split("") }
    ]);

    const size_x = FnLib.Array2D.getSizeX(grid);
    const size_y = FnLib.Array2D.getSizeY(grid);

    let guard;
    loop: for (let y = 0; y < size_y; y++) {
        for (let x = 0; x < size_x; x++) {
            if (grid[y][x] == "^") {
                guard = { "pos": { x: x, y: y }, "facing": { x: 0, y: -1 } };
                grid[y][x] = "X";
                break loop;
            }
        }
    }

    let visited_squares = 1;
    while (true) {
        if (guard.pos.x + guard.facing.x >= size_x || guard.pos.x + guard.facing.x < 0 || guard.pos.y + guard.facing.y >= size_y || guard.pos.y + guard.facing.y < 0) {
            break;
        }

        if (grid[guard.pos.y + guard.facing.y][guard.pos.x + guard.facing.x] == "#") {
            guard.facing = { x: -guard.facing.y, y: guard.facing.x };
            continue;
        }

        guard.pos.x += guard.facing.x;
        guard.pos.y += guard.facing.y;

        if (grid[guard.pos.y][guard.pos.x] != "X") {
            grid[guard.pos.y][guard.pos.x] = "X";
            visited_squares++;
        }
    }

    return visited_squares;
}

//@solved
export function part2(lines) {
    const { grid } = Input.parse(lines, [
        { "key": "grid", "repeat": Input.UNTIL_EOF, "format": line => line.split("") }
    ]);

    const size_x = FnLib.Array2D.getSizeX(grid);
    const size_y = FnLib.Array2D.getSizeY(grid);

    const FACING = {
        "U": { x: 0, y: -1, bit: 1, rotate: "R" },
        "D": { x: 0, y: 1, bit: 2, rotate: "L" },
        "L": { x: -1, y: 0, bit: 4, rotate: "U" },
        "R": { x: 1, y: 0, bit: 8, rotate: "D" }
    };

    let guard;
    for (let y = 0; y < size_y; y++) {
        for (let x = 0; x < size_x; x++) {
            switch (grid[y][x]) {
                case "^":
                    {
                        guard = { "pos": { x: x, y: y }, "facing": FACING.U };
                        grid[y][x] = FACING.U.bit;
                        break;
                    }
                case ".":
                    {
                        grid[y][x] = 0;
                        break;
                    }
            }
        }
    }

    function testLoop(guard, grid) {
        while (true) {
            const next_x = guard.pos.x + guard.facing.x;
            const next_y = guard.pos.y + guard.facing.y;

            if (next_x >= size_x || next_x < 0 || next_y >= size_y || next_y < 0) {
                return false;
            }

            if (grid[next_y][next_x] == "#") {
                guard.facing = FACING[guard.facing.rotate];

                if ((grid[guard.pos.y][guard.pos.x] & guard.facing.bit) != 0) {
                    return true;
                }

                grid[guard.pos.y][guard.pos.x] |= guard.facing.bit;
                continue;
            }

            guard.pos.x = next_x;
            guard.pos.y = next_y;

            if ((grid[guard.pos.y][guard.pos.x] & guard.facing.bit) != 0) {
                return true;
            }

            grid[guard.pos.y][guard.pos.x] |= guard.facing.bit;
        }
    }

    let loops = 0;
    while (true) {
        const next_x = guard.pos.x + guard.facing.x;
        const next_y = guard.pos.y + guard.facing.y;

        if (next_x >= size_x || next_x < 0 || next_y >= size_y || next_y < 0) {
            break;
        }

        if (grid[next_y][next_x] == "#") {
            guard.facing = FACING[guard.facing.rotate];
            grid[guard.pos.y][guard.pos.x] |= guard.facing.bit;
            continue;
        }

        if (grid[next_y][next_x] == 0) {
            const alt_grid = FnLib.Array2D.create({ x: size_x, y: size_y }, (x, y) => grid[y][x]);
            alt_grid[next_y][next_x] = "#";
            const alt_guard = { "pos": { ...guard.pos }, "facing": guard.facing };

            loops += testLoop(alt_guard, alt_grid) ? 1 : 0;
        }

        guard.pos.x = next_x;
        guard.pos.y = next_y;

        grid[guard.pos.y][guard.pos.x] |= guard.facing.bit;
    }

    return loops;
}