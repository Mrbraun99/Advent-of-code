//@solved
export function part1(lines) {
    const { nums } = Input.parse(lines, [
        { "key": "nums", "repeat": Input.UNTIL_EOF }
    ]);

    const frequency = {};

    for (const num of nums) {
        if (frequency[num] == null) {
            frequency[num] = 0;
        }

        frequency[num]++;
    }

    const frequency_order = Object.entries(frequency).map(([num, count]) => { return { "num": parseInt(num), "count": count } }).sort((a, b) => b.count - a.count);

    return frequency_order[0].num * frequency_order[1].num * frequency_order[2].num;
}

//@solved
export function part2(lines) {
    const { nums } = Input.parse(lines, [
        { "key": "nums", "repeat": Input.UNTIL_EOF }
    ]);

    const frequency = {};

    for (const num of nums) {
        if (frequency[num] == null) {
            frequency[num] = 0;
        }

        frequency[num]++;
    }

    const frequency_order = Object.entries(frequency).map(([num, count]) => { return { "num": parseInt(num), "count": count } }).sort((a, b) => a.count - b.count);

    return frequency_order[0].num * frequency_order[1].num * frequency_order[2].num;
}