//@solved
export function part1(lines) {
    const { rules, pages } = Input.parse(lines, [
        { "key": "rules", "repeat": Input.UNTIL_EMPTY, "format": Input.template("{p1:int}|{p2:int}") },
        { "key": "skip" },
        { "key": "pages", "repeat": Input.UNTIL_EOF, "format": line => line.split(",").map(value => parseInt(value)) }
    ]);

    let sum = 0;
    loop: for (const page of pages) {
        const indexes = [page[page.length - 1]];

        for (let i = page.length - 2; i >= 0; i--) {
            if (rules.find(rule => rule.p2 == page[i] && indexes.includes(rule.p1))) {
                continue loop;
            }

            indexes.push(page[i]);
        }

        sum += page[Math.floor(page.length / 2)];
    }

    return sum;
}

//@solved
export function part2(lines) {
    const { rules, pages } = Input.parse(lines, [
        { "key": "rules", "repeat": Input.UNTIL_EMPTY, "format": Input.template("{p1:int}|{p2:int}") },
        { "key": "skip" },
        { "key": "pages", "repeat": Input.UNTIL_EOF, "format": line => line.split(",").map(value => parseInt(value)) }
    ]);

    function correctPage(page) {
        return [...page].sort((a, b) => {
            if (rules.find(rule => rule.p1 == a && rule.p2 == b)) {
                return -1;
            }

            if (rules.find(rule => rule.p2 == a && rule.p1 == b)) {
                return 1;
            }

            return 0;
        });
    }

    let sum = 0;
    loop: for (const page of pages) {
        const indexes = [page[page.length - 1]];

        for (let i = page.length - 2; i >= 0; i--) {
            if (rules.find(rule => rule.p2 == page[i] && indexes.includes(rule.p1))) {
                const corrected_page = correctPage(page);

                sum += corrected_page[Math.floor(corrected_page.length / 2)];
                continue loop;
            }

            indexes.push(page[i]);
        }
    }

    return sum;
}