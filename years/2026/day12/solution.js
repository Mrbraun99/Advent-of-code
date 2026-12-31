//@solved
export function part1(lines) {
    const { rooms } = Input.parse(lines, [
        { "section": "rooms" },
        { "key": "name", "format": Input.template(['Room "{name}":', ({ name }) => name]) },
        { "skip": true },
        { "key": "room_recursive", "repeat": Input.UNTIL_EMPTY, "format": line => line.split("") },
        { "skip": true },
        { "key": "room_mundane", "repeat": Input.UNTIL_EMPTY, "format": line => line.split("") },
        { "section": null }
    ]);

    const N = FnLib.Array2D.getSizeX(rooms[0].room_mundane);
    const MID = Math.floor(N / 2);

    const doors = [{ x: 0, y: MID }, { x: MID, y: N - 1 }, { x: N - 1, y: MID }, { x: MID, y: 0 }];
    const offsets = [{ x: -1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 0 }, { x: 0, y: -1 }];

    function dijkstra(grid, prev_distances, src) {
        const opposite = [2, 3, 0, 1];

        const distances = FnLib.Array2D.create({ x: N, y: N }, () => FnLib.Array1D.create(4, Infinity));
        const heap = new MinHeap("distance");

        distances[src.y][src.x][src.door] = 0;

        heap.insert({ "distance": 0, "x": src.x, "y": src.y, "door": src.door });

        while (!heap.isEmpty()) {
            const node = heap.pop();

            if (node.distance > distances[node.y][node.x][node.door]) continue;

            const sub_matrix = prev_distances.get(grid[node.y][node.x]);

            for (let i = 0; i < 4; i++) {
                const cost = sub_matrix[node.door][i];
                if (cost == Infinity) continue;

                const next_distance = node.distance + cost;

                if (next_distance < distances[node.y][node.x][i]) {
                    distances[node.y][node.x][i] = next_distance;

                    heap.insert({ "distance": next_distance, "x": node.x, "y": node.y, "door": i });
                }
            }

            const offset = offsets[node.door];

            const x = node.x + offset.x;
            const y = node.y + offset.y;

            if (x >= 0 && x < N && y >= 0 && y < N) {
                const next_door = opposite[node.door];
                const next_distance = node.distance + 1;

                if (next_distance < distances[y][x][next_door]) {
                    distances[y][x][next_door] = next_distance;

                    heap.insert({ "distance": next_distance, "x": x, "y": y, "door": next_door });
                }
            }
        }

        return distances;
    }

    let distances = new Map();

    for (const room of rooms) {
        const grid = room.room_mundane;
        const matrix = FnLib.Array2D.create({ x: 4, y: 4 }, Infinity);

        for (let i = 0; i < 4; i++) {
            const src = doors[i];
            if (grid[src.y][src.x] != ".") continue;

            const visited = FnLib.Array2D.create({ x: N, y: N }, Infinity);
            visited[src.y][src.x] = 0;
            const queue = [src];

            while (queue.length > 0) {
                const node = queue.shift();

                for (const offset of offsets) {
                    const x = node.x + offset.x;
                    const y = node.y + offset.y;

                    if (x >= 0 && x < N && y >= 0 && y < N && visited[y][x] == Infinity && grid[y][x] == ".") {
                        visited[y][x] = visited[node.y][node.x] + 1;
                        queue.push({ x: x, y: y });
                    }
                }
            }

            for (let j = 0; j < 4; j++) {
                const dst = doors[j];
                matrix[i][j] = visited[dst.y][dst.x];
            }
        }

        distances.set(room.name, matrix);
    }

    for (let level = 1; level <= 9; level++) {
        const next_distances = new Map();

        for (const room of rooms) {
            const grid = room.room_recursive;
            const matrix = FnLib.Array2D.create({ x: 4, y: 4 }, Infinity);

            for (let i = 0; i < 4; i++) {
                const src = doors[i];

                const best = dijkstra(grid, distances, { "x": src.x, "y": src.y, "door": i });

                for (let j = 0; j < 4; j++) {
                    const dst = doors[j];
                    matrix[i][j] = best[dst.y][dst.x][j];
                }
            }

            next_distances.set(room.name, matrix);
        }

        distances = next_distances;
    }

    return distances.get("T")[0][2];
}

//@solved
export function part2(lines) {
    return Aoc.MERRY_CHRISTMAS;
}