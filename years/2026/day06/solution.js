//@solved
export function part1(lines) {
    const { input } = Input.parse(lines, [
        { "key": "input", "repeat": Input.UNTIL_EOF, "format": Input.template("{index:int}-{neighbours:int[]}") }
    ]);

    const graph = {};

    for (const node of input) {
        if (graph[node.index] == null) {
            graph[node.index] = [];
        }

        graph[node.index].push(...node.neighbours);

        for (const neighbour of node.neighbours) {
            if (graph[neighbour] == null) {
                graph[neighbour] = [];
            }

            graph[neighbour].push(node.index);
        }
    }

    while (Object.keys(graph).length > 1) {
        const removed_indexes = new Set();

        for (const [index, neighbours] of Object.entries(graph)) {
            if (neighbours.length < 4) {
                delete graph[index];
                removed_indexes.add(Number(index));
            }
        }
        for (const [index, neighbours] of Object.entries(graph)) {
            graph[index] = neighbours.filter(value => !removed_indexes.has(value));
        }
    }

    return Object.keys(graph)[0];
}

//@solved
export function part2(lines) {
    const { input } = Input.parse(lines, [
        { "key": "input", "repeat": Input.UNTIL_EOF, "format": Input.template("{index:int}-{neighbours:int[]}") }
    ]);

    const graph = {};

    for (const node of input) {
        if (graph[node.index] == null) {
            graph[node.index] = { "index": node.index, "neighbours": [] };
        }

        graph[node.index].neighbours.push(...node.neighbours);

        for (const neighbour of node.neighbours) {
            if (graph[neighbour] == null) {
                graph[neighbour] = { "index": neighbour, "neighbours": [] };
            }

            graph[neighbour].neighbours.push(node.index);
        }
    }

    const size = Math.sqrt(Object.keys(graph).length);
    const grid = FnLib.Array2D.create({ x: size, y: size }, null);

    grid[0][0] = Object.values(graph).find(node => node.neighbours.length == 2).index;
    grid[0][1] = graph[grid[0][0]].neighbours[0];
    grid[1][0] = graph[grid[0][0]].neighbours[1];

    const visited = new Set([grid[0][0], grid[0][1], grid[1][0]]);

    for (let d = 2; d <= (size - 1) * 2; d++) {
        for (let y = Math.max(0, d - size + 1); y <= Math.min(d, size - 1); y++) {
            const x = d - y;

            if (y == 0) {
                const index = graph[grid[0][x - 1]].neighbours.find(n => !visited.has(n) && graph[n].neighbours.length < 4);
                grid[y][x] = index;
                visited.add(index);
                continue;
            }

            if (x == 0) {
                const index = graph[grid[y - 1][0]].neighbours.find(n => !visited.has(n) && graph[n].neighbours.length < 4);
                grid[y][x] = index;
                visited.add(index);
                continue;
            }

            const index = graph[grid[y][x - 1]].neighbours.find(n => !visited.has(n) && graph[grid[y - 1][x]].neighbours.includes(n));
            grid[y][x] = index;
            visited.add(index);
        }
    }

    const t1 = { x: 47, y: 30 };
    const t2 = { x: 29, y: 59 };
    const t3 = { x: 56, y: 35 };

    function findPos(index) {
        for (let y = 0; y < size; y++) {
            for (let x = 0; x < size; x++) {
                if (grid[y][x] == index) {
                    return { x: x, y: y };
                }
            }
        }
    }

    const p1 = findPos(1);
    const p2 = findPos(2);
    const p3 = findPos(3);
    const target = findPos(2026);

    const transforms = [
        (x, y) => ({ x: x, y: y }),
        (x, y) => ({ x: -x, y: y }),
        (x, y) => ({ x: x, y: -y }),
        (x, y) => ({ x: -x, y: -y }),
        (x, y) => ({ x: y, y: x }),
        (x, y) => ({ x: -y, y: x }),
        (x, y) => ({ x: y, y: -x }),
        (x, y) => ({ x: -y, y: -x }),
    ];

    for (const transform of transforms) {
        const p1_t = transform(p1.x, p1.y);
        const p2_t = transform(p2.x, p2.y);
        const p3_t = transform(p3.x, p3.y);

        const offset = { x: t1.x - p1_t.x, y: t1.y - p1_t.y };

        if (p2_t.x + offset.x == t2.x && p2_t.y + offset.y == t2.y && p3_t.x + offset.x == t3.x && p3_t.y + offset.y == t3.y) {
            const result = transform(target.x, target.y);

            return (result.x + offset.x) + "," + (result.y + offset.y);
        }
    }
}