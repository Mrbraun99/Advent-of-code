//@solved
export function part1(lines) {
    const { records } = Input.parse(lines, [
        { "key": "records", "repeat": Input.UNTIL_EOF, "format": line => line.split(" ").map(value => parseInt(value)) }
    ]);

    let safe_count = 0;
    for (const record of records) {
        const differences = [];

        for (let i = 0; i < record.length - 1; i++) {
            differences.push(record[i] - record[i + 1]);
        }

        if (!(differences.every(value => value <= -1) || differences.every(value => value >= 1))) {
            continue;
        }

        if (differences.every(value => Math.abs(value) <= 3)) {
            safe_count++;
        }
    }

    return safe_count;
}

//@solved
export function part2(lines) {
    const { records } = Input.parse(lines, [
        { "key": "records", "repeat": Input.UNTIL_EOF, "format": line => line.split(" ").map(value => parseInt(value)) }
    ]);

    let safe_count = 0;
    for (const record of records) {
        loop: for (let i = -1; i < record.length; i++) {
            let modified_record = (i == -1) ? record : [...record.slice(0, i), ...record.slice(i + 1)];

            const differences = [];

            for (let i = 0; i < modified_record.length - 1; i++) {
                differences.push(modified_record[i] - modified_record[i + 1]);
            }

            if (!(differences.every(value => value <= -1) || differences.every(value => value >= 1))) {
                continue;
            }

            if (differences.every(value => Math.abs(value) <= 3)) {
                safe_count++;
                break loop;
            }
        }
    }

    return safe_count;
}