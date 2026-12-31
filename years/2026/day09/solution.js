//@solved
export function part1(lines) {
    const { grid } = Input.parse(lines, [
        { "key": "grid", "repeat": Input.UNTIL_EOF, "format": line => line.split("") }
    ]);

    const size_x = FnLib.Array2D.getSizeX(grid);
    const size_y = FnLib.Array2D.getSizeY(grid);

    const possible = { "R": ["-", "F", "L"], "L": ["-", "7", "J"], "D": ["|", "7", "F"], "U": ["|", "L", "J"] };

    while (true) {
        let changed = false;

        for (let y = 0; y < size_y; y++) {
            for (let x = 0; x < size_x; x++) {
                if (grid[y][x] != ".") {
                    continue;
                }

                const neighbours = { "R": null, "L": null, "U": null, "D": null };

                if (x + 1 < size_x && [".", "-", "J", "7"].includes(grid[y][x + 1])) {
                    neighbours.R = grid[y][x + 1];
                }

                if (x - 1 >= 0 && [".", "-", "F", "L"].includes(grid[y][x - 1])) {
                    neighbours.L = grid[y][x - 1];
                }

                if (y + 1 < size_y && [".", "|", "J", "L"].includes(grid[y + 1][x])) {
                    neighbours.D = grid[y + 1][x];
                }

                if (y - 1 >= 0 && [".", "|", "F", "7"].includes(grid[y - 1][x])) {
                    neighbours.U = grid[y - 1][x];
                }

                const trace_directions = ["U", "D", "L", "R"].filter(direction => neighbours[direction] != null && neighbours[direction] != ".");
                const damaged_trace_directions = ["U", "D", "L", "R"].filter(direction => neighbours[direction] == ".");

                const connection_directions = trace_directions.length == 2 ? trace_directions : [...trace_directions, ...damaged_trace_directions];

                if (connection_directions.length == 2) {
                    let traces = ["-", "|", "F", "7", "J", "L"];

                    for (const direction of connection_directions) {
                        traces = traces.filter(trace => possible[direction].includes(trace));
                    }

                    grid[y][x] = traces[0];
                    changed = true;
                }
            }
        }

        if (!changed) {
            break;
        }
    }

    const base_prices = { "|": 2, "-": 3, "F": 5, "7": 7, "L": 11, "J": 13 };

    let cost = 0;
    for (let y = 0; y < size_y; y++) {
        for (let x = 0; x < size_x; x++) {
            if ([".", "#"].includes(grid[y][x])) {
                continue;
            }

            cost += base_prices[grid[y][x]] * (1 + y + (1000 * x));
        }
    }

    return cost;
}

//@solved
export function part2(lines) {
    const { grid } = Input.parse(lines, [
        { "key": "grid", "repeat": Input.UNTIL_EOF, "format": line => line.split("") }
    ]);

    const size_x = FnLib.Array2D.getSizeX(grid);
    const size_y = FnLib.Array2D.getSizeY(grid);

    const opposite = { R: "L", L: "R", U: "D", D: "U" };
    const offset = { "R": { x: 1, y: 0 }, "L": { x: -1, y: 0 }, "U": { x: 0, y: -1 }, "D": { x: 0, y: 1 } };
    const possible = { "R": ["-", "F", "L"], "L": ["-", "7", "J"], "D": ["|", "7", "F"], "U": ["|", "L", "J"] };

    function getTraceEnd(src, incoming_direction) {
        const connections = {
            "-": ["L", "R"],
            "|": ["U", "D"],
            "F": ["R", "D"],
            "7": ["L", "D"],
            "J": ["L", "U"],
            "L": ["R", "U"]
        };

        let x = src.x;
        let y = src.y;

        while (true) {
            const trace = grid[y][x];
            const next_direction = connections[trace].find(dir => dir != incoming_direction);

            x += offset[next_direction].x;
            y += offset[next_direction].y;

            incoming_direction = opposite[next_direction];

            if (grid[y][x] == ".") {
                return { x: x, y: y };
            }
        }
    }

    while (true) {
        let changed = false;

        for (let y = 0; y < size_y; y++) {
            for (let x = 0; x < size_x; x++) {
                if (grid[y][x] != ".") {
                    continue;
                }

                const neighbours = { "R": null, "L": null, "U": null, "D": null };

                if (x + 1 < size_x && [".", "-", "J", "7"].includes(grid[y][x + 1])) {
                    neighbours.R = grid[y][x + 1];
                }

                if (x - 1 >= 0 && [".", "-", "F", "L"].includes(grid[y][x - 1])) {
                    neighbours.L = grid[y][x - 1];
                }

                if (y + 1 < size_y && [".", "|", "J", "L"].includes(grid[y + 1][x])) {
                    neighbours.D = grid[y + 1][x];
                }

                if (y - 1 >= 0 && [".", "|", "F", "7"].includes(grid[y - 1][x])) {
                    neighbours.U = grid[y - 1][x];
                }

                const trace_directions = ["U", "D", "L", "R"].filter(direction => neighbours[direction] != null && neighbours[direction] != ".");
                const damaged_trace_directions = ["U", "D", "L", "R"].filter(direction => neighbours[direction] == ".");

                if (trace_directions.length == 1 && damaged_trace_directions.length == 2) {
                    const direction = trace_directions[0];
                    const pos = getTraceEnd({ x: x + offset[direction].x, y: y + offset[direction].y }, opposite[direction]);

                    const index = damaged_trace_directions.findIndex(dir => x + offset[dir].x == pos.x && y + offset[dir].y == pos.y);

                    if (index != -1) {
                        damaged_trace_directions.splice(index, 1);
                    }
                }

                const connection_directions = trace_directions.length == 2 ? trace_directions : [...trace_directions, ...damaged_trace_directions];

                if (connection_directions.length == 2) {
                    let traces = ["-", "|", "F", "7", "J", "L"];

                    for (const direction of connection_directions) {
                        traces = traces.filter(trace => possible[direction].includes(trace));
                    }

                    grid[y][x] = traces[0];
                    changed = true;
                }
            }
        }

        if (!changed) {
            break;
        }
    }

    const base_prices = { "|": 2, "-": 3, "F": 5, "7": 7, "L": 11, "J": 13 };

    let cost = 0;
    for (let y = 0; y < size_y; y++) {
        for (let x = 0; x < size_x; x++) {
            if (grid[y][x] == "#") {
                continue;
            }

            cost += base_prices[grid[y][x]] * (1 + y + (1000 * x));
        }
    }

    return cost;
}