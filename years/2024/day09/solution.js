//@solved
export function part1(lines) {
    const { disk_map } = Input.parse(lines, [
        { "key": "disk_map", "format": line => line.split("") }
    ]);

    const disk = (disk_map.map((ch, index) => FnLib.Array1D.create(parseInt(ch), index % 2 == 0 ? index / 2 : "."))).flat();

    let pointer = disk.length - 1;
    let index = 0;

    while (index < pointer) {
        if (disk[index] != ".") {
            index++;
            continue;
        }

        while (index < pointer && disk[pointer] == ".") {
            pointer--;
        }

        disk[index] = disk[pointer];
        disk[pointer] = ".";
    }

    let checksum = 0;
    for (let i = 0; i < disk.length; i++) {
        if (disk[i] == ".") break;
        checksum += i * disk[i];
    }

    return checksum;
}

//@solved
export function part2(lines) {
    const { disk_map } = Input.parse(lines, [
        { "key": "disk_map", "format": line => line.split("") }
    ]);

    const disk = disk_map.map((ch, index) => FnLib.Array1D.create(parseInt(ch), index % 2 == 0 ? index / 2 : "."));
    const free_blocks = [];
    const files = [];

    for (let i = 1; i < disk.length; i += 2) {
        free_blocks.push({ "values": disk[i], "index": i, "space": { "length": disk[i].length, "index": 0 } });
    }

    for (let i = 0; i < disk.length; i += 2) {
        files.push({ "values": disk[i], "index": i, "id": disk[i][0] });
    }

    loop: for (const file of files.reverse()) {
        for (const free_block of free_blocks) {
            if (free_block.index > file.index) {
                continue loop;
            }

            if (free_block.space.length >= file.values.length) {
                for (let i = 0; i < file.values.length; i++) {
                    file.values[i] = ".";
                    free_block.values[free_block.space.index + i] = file.id
                }

                free_block.space.length -= file.values.length;
                free_block.space.index += file.values.length;
                continue loop;
            }
        }
    }

    const compressed_disk = disk.flat();

    let checksum = 0;
    for (let i = 0; i < compressed_disk.length; i++) {
        if (compressed_disk[i] == ".") continue;
        checksum += i * compressed_disk[i];
    }

    return checksum;
}