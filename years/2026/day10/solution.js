//@solved
export function part1(lines) {
    const { mazes } = Input.parse(lines, [
        { "section": "mazes" },
        { "key": "grid", "repeat": Input.UNTIL_EMPTY, "format": line => line.split("") },
        { "section": null }
    ]);

    const directions = [
        { x: 1, y: 0 },
        { x: -1, y: 0 },
        { x: 0, y: 1 },
        { x: 0, y: -1 },
    ];

    const costs = [];

    for (const maze of mazes) {
        const src_points = FnLib.Array2D.findIndexes(maze.grid, (value) => value == "@");
        const dst_points = FnLib.Array2D.findIndexes(maze.grid, (value) => value == "S");

        const size_x = FnLib.Array2D.getSizeX(maze.grid);
        const size_y = FnLib.Array2D.getSizeY(maze.grid);

        src_loop: for (const src of src_points) {
            maze.grid[src.y][src.x] = 0;
            const queue = [src];

            while (queue.length > 0) {
                const cell = queue.shift();

                for (const direction of directions) {
                    const x = cell.x + direction.x;
                    const y = cell.y + direction.y;

                    if (x < 0 || x >= size_x || y < 0 || y >= size_y) continue;

                    const cell_value = maze.grid[y][x];
                    if (cell_value == "." || cell_value == "S") {
                        maze.grid[y][x] = maze.grid[cell.y][cell.x] + 1;

                        if (cell_value == "S") {
                            continue src_loop;
                        }

                        queue.push({ x: x, y: y });
                    }
                }
            }
        }

        costs.push(FnLib.Array1D.sum(dst_points.map(point => maze.grid[point.y][point.x])));
    }

    return costs.reduce((acc, value) => acc * value, 1);
}

//@solved
export function part2(lines) {
    const { mazes } = Input.parse(lines, [
        { "section": "mazes" },
        { "key": "grid", "repeat": Input.UNTIL_EMPTY, "format": line => line.split("") },
        { "section": null }
    ]);

    const directions = [
        { x: 1, y: 0 },
        { x: -1, y: 0 },
        { x: 0, y: 1 },
        { x: 0, y: -1 },
    ];

    const costs = [];

    maze_loop: for (const maze of mazes) {
        const size_x = FnLib.Array2D.getSizeX(maze.grid);
        const size_y = FnLib.Array2D.getSizeY(maze.grid);

        const src_points = FnLib.Array2D.findIndexes(maze.grid, (value) => value == "@");
        const dst_points = FnLib.Array2D.findIndexes(maze.grid, (value) => value == "S");

        for (const dst of dst_points) {
            const queue = [dst];

            while (queue.length > 0) {
                const cell = queue.shift();

                for (const direction of directions) {
                    const x = cell.x + direction.x;
                    const y = cell.y + direction.y;

                    if (x < 0 || x >= size_x || y < 0 || y >= size_y) continue;

                    if (maze.grid[y][x] == "." || maze.grid[y][x] == "@") {
                        maze.grid[y][x] = maze.grid[cell.y][cell.x] == "S" ? 1 : maze.grid[cell.y][cell.x] + 1;
                        queue.push({ x: x, y: y });
                    }
                }
            }
        }

        function heuristic(positions) {
            const values = positions.map(pos => maze.grid[pos.y][pos.x]).filter(value => value != "S");
            return values.length == 0 ? 0 : FnLib.Array1D.max(values);
        }

        function keyOf(positions) {
            return positions.map(r => r.x + "," + r.y).join("|");
        }

        const queue = new MinHeap("f");
        const h0 = heuristic(src_points);
        queue.insert({ robots: src_points, g: 0, h: h0, f: h0 });

        const best_g = new Map();
        best_g.set(keyOf(src_points), 0);

        while (!queue.isEmpty()) {
            const node = queue.pop();

            for (const direction of directions) {
                const next_robots = [];

                for (const robot of node.robots) {
                    const x = robot.x + direction.x;
                    const y = robot.y + direction.y;

                    if (x < 0 || x >= size_x || y < 0 || y >= size_y) continue;

                    if (maze.grid[y][x] != "#") {
                        next_robots.push({ x: x, y: y });
                    } else {
                        next_robots.push({ x: robot.x, y: robot.y });
                    }
                }

                if (next_robots.every(r => maze.grid[r.y][r.x] == "S")) {
                    costs.push(node.g + 1);
                    continue maze_loop;
                }

                const next_g = node.g + 1;
                const key = keyOf(next_robots);
                if (next_g >= (best_g.get(key) ?? Infinity)) continue;
                best_g.set(key, next_g);

                const h = heuristic(next_robots);
                queue.insert({ robots: next_robots, g: next_g, h: h, f: next_g + h });
            }
        }
    }

    return costs.reduce((acc, value) => acc * value, 1);
}