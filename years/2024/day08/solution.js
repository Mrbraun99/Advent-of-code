//@solved
export function part1(lines) {
    const { grid } = Input.parse(lines, [
        { "key": "grid", "repeat": Input.UNTIL_EOF, "format": line => line.split("") }
    ]);

    const size_x = FnLib.Array2D.getSizeX(grid);
    const size_y = FnLib.Array2D.getSizeY(grid);

    const antinodes = FnLib.Array2D.create({ x: size_x, y: size_y }, null);
    const signals = {};

    for (let y = 0; y < size_y; y++) {
        for (let x = 0; x < size_x; x++) {
            if (grid[y][x] == ".") {
                continue;
            }

            if (signals[grid[y][x]] == null) {
                signals[grid[y][x]] = [];
            }

            signals[grid[y][x]].push({ x: x, y: y });
        }
    }

    for (const signal of Object.values(signals)) {
        for (let i = 0; i < signal.length - 1; i++) {
            for (let j = i + 1; j < signal.length; j++) {
                const dx = signal[j].x - signal[i].x;
                const dy = signal[j].y - signal[i].y;

                const x1 = signal[i].x - dx;
                const y1 = signal[i].y - dy;

                if (x1 >= 0 && x1 < size_x && y1 >= 0 && y1 < size_y) {
                    antinodes[y1][x1] = "#";
                }

                const x2 = signal[j].x + dx;
                const y2 = signal[j].y + dy;

                if (x2 >= 0 && x2 < size_x && y2 >= 0 && y2 < size_y) {
                    antinodes[y2][x2] = "#";
                }
            }
        }
    }

    let antinode_count = 0;

    for (let y = 0; y < size_y; y++) {
        for (let x = 0; x < size_x; x++) {
            if (antinodes[y][x] == "#") {
                antinode_count++;
            }
        }
    }

    return antinode_count;
}

//@solved
export function part2(lines) {
    const { grid } = Input.parse(lines, [
        { "key": "grid", "repeat": Input.UNTIL_EOF, "format": line => line.split("") }
    ]);

    const size_x = FnLib.Array2D.getSizeX(grid);
    const size_y = FnLib.Array2D.getSizeY(grid);

    const antinodes = FnLib.Array2D.create({ x: size_x, y: size_y }, null);
    const signals = {};

    for (let y = 0; y < size_y; y++) {
        for (let x = 0; x < size_x; x++) {
            if (grid[y][x] == ".") {
                continue;
            }

            if (signals[grid[y][x]] == null) {
                signals[grid[y][x]] = [];
            }

            signals[grid[y][x]].push({ x: x, y: y });
        }
    }

    for (const signal of Object.values(signals)) {
        for (let i = 0; i < signal.length - 1; i++) {
            for (let j = i + 1; j < signal.length; j++) {
                const dx = signal[j].x - signal[i].x;
                const dy = signal[j].y - signal[i].y;
                let multiplier;

                multiplier = 0;
                while (true) {
                    const x1 = signal[i].x - (multiplier * dx);
                    const y1 = signal[i].y - (multiplier * dy);

                    if (x1 >= 0 && x1 < size_x && y1 >= 0 && y1 < size_y) {
                        antinodes[y1][x1] = "#";
                        multiplier++;
                    } else {
                        break;
                    }
                }

                multiplier = 0;
                while (true) {
                    const x2 = signal[j].x + (multiplier * dx);
                    const y2 = signal[j].y + (multiplier * dy);

                    if (x2 >= 0 && x2 < size_x && y2 >= 0 && y2 < size_y) {
                        antinodes[y2][x2] = "#";
                        multiplier++;
                    } else {
                        break;
                    }
                }
            }
        }
    }

    let antinode_count = 0;

    for (let y = 0; y < size_y; y++) {
        for (let x = 0; x < size_x; x++) {
            if (antinodes[y][x] == "#") {
                antinode_count++;
            }
        }
    }

    return antinode_count;
}