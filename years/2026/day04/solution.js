//@solved
export function part1(lines) {
    const { barcodes } = Input.parse(lines, [
        { "key": "barcodes", "repeat": Input.UNTIL_EOF, "format": line => line.split("") }
    ]);

    let instructions_count = 0;
    for (const barcode of barcodes) {
        if (barcode.every(color => color == "?")) {
            instructions_count += 1;
            continue;
        }

        loop: for (let chunk_size = 1; chunk_size <= barcode.length; chunk_size++) {
            const chunk_colors = FnLib.Array1D.create(chunk_size, () => new Set());

            for (let i = 0; i < barcode.length; i++) {
                if (barcode[i] == "?") {
                    continue;
                }

                const index = (i + 1) % chunk_size;
                chunk_colors[index].add(barcode[i]);

                if (chunk_colors[index].size > 1) {
                    continue loop;
                }
            }

            instructions_count += chunk_size;
            break;
        }
    }

    return instructions_count;
}

//@solved
export function part2(lines) {
    const { input } = Input.parse(lines, [
        { "key": "input", "repeat": Input.UNTIL_EOF }
    ]);

    const barcode = input.join("");

    loop: for (let chunk_size = 1; chunk_size <= barcode.length; chunk_size++) {
        const chunk_colors = FnLib.Array1D.create(chunk_size, () => new Set());

        for (let i = 0; i < barcode.length; i++) {
            if (barcode[i] == "?") {
                continue;
            }

            const index = (i + 1) % chunk_size;
            chunk_colors[index].add(barcode[i]);

            if (chunk_colors[index].size > 1) {
                continue loop;
            }
        }

        return chunk_size;
    }
}