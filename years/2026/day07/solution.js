//@solved
export function part1(lines) {
    const resolvers = {};
    const positions = {};

    function addResolver(location, resolve_fn) {
        if (resolvers[location] == null) {
            resolvers[location] = [];
        }

        resolvers[location].push(resolve_fn);
    }

    Input.parse(lines, [
        {
            "key": "_", "repeat": Input.UNTIL_EOF, "format": Input.match([
                ["{location:str} is at {x:int},{y:int}", ({ location, x, y }) => {
                    addResolver(location, () => {
                        positions[location] = { x: x, y: y };
                        return true;
                    });
                }],
                ["{target:str} is {dx:int},{dy:int} from {origin:str}", ({ target, dx, dy, origin }) => {
                    addResolver(target, () => {
                        if (positions[origin] == null) {
                            return false;
                        }

                        positions[target] = { x: positions[origin].x + dx, y: positions[origin].y + dy };
                        return true;
                    });

                    addResolver(origin, () => {
                        if (positions[target] == null) {
                            return false;
                        }

                        positions[origin] = { x: positions[target].x - dx, y: positions[target].y - dy };
                        return true;
                    });
                }],
                ["{mid:str} is between {a:str} and {b:str}", ({ mid, a, b }) => {
                    addResolver(mid, () => {
                        if (positions[a] == null || positions[b] == null) {
                            return false;
                        }

                        positions[mid] = { x: (positions[a].x + positions[b].x) / 2, y: (positions[a].y + positions[b].y) / 2 };
                        return true;
                    });

                    addResolver(a, () => {
                        if (positions[mid] == null || positions[b] == null) {
                            return false;
                        }

                        positions[a] = { x: 2 * positions[mid].x - positions[b].x, y: 2 * positions[mid].y - positions[b].y };
                        return true;
                    });

                    addResolver(b, () => {
                        if (positions[mid] == null || positions[a] == null) {
                            return false;
                        }

                        positions[b] = { x: 2 * positions[mid].x - positions[a].x, y: 2 * positions[mid].y - positions[a].y };
                        return true;
                    });
                }],
            ])
        }
    ]);

    while (true) {
        for (const [location, location_resolvers] of Object.entries(resolvers)) {
            for (const location_resolver of location_resolvers) {
                if (location_resolver()) {
                    if (location == "SHOVEL") {
                        return positions["SHOVEL"].x + "," + positions["SHOVEL"].y;
                    }

                    delete resolvers[location];
                    break;
                }
            }
        }
    }
}

export function part2(lines) {
    W
}