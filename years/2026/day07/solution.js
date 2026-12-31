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

//@solved
export function part2(lines) {
    const linear_system_x = new FnLib.LinearSystem();
    const linear_system_y = new FnLib.LinearSystem();

    Input.parse(lines, [
        {
            "key": "_", "repeat": Input.UNTIL_EOF, "format": Input.match([
                ["{location:str} is at {x:int},{y:int}", ({ location, x, y }) => {
                    linear_system_x.addEquation({ [location]: 1 }, x);
                    linear_system_y.addEquation({ [location]: 1 }, y);
                }],
                ["{target:str} is {dx:int},{dy:int} from {origin:str}", ({ target, dx, dy, origin }) => {
                    linear_system_x.addEquation({ [target]: 1, [origin]: -1 }, dx);
                    linear_system_y.addEquation({ [target]: 1, [origin]: -1 }, dy);
                }],
                ["{mid:str} is between {a:str} and {b:str}", ({ mid, a, b }) => {
                    linear_system_x.addEquation({ [mid]: 2, [a]: -1, [b]: -1 }, 0);
                    linear_system_y.addEquation({ [mid]: 2, [a]: -1, [b]: -1 }, 0);
                }],
            ])
        }
    ]);
    const res_x = linear_system_x.solve();
    const res_y = linear_system_y.solve();

    return Math.round(res_x["X"]) + "," + Math.round(res_y["X"]);
}