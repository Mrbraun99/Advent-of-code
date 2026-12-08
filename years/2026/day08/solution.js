//@solved
export function part1(lines) {
    let { seed, pass_start, pass_length } = Input.parse(lines, [
        { "key": "seed", "format": line => Input.template("Seed: {seed}", line).seed },
        { "key": "pass_start", "format": line => Input.template("Password start: {pass_start:int}", line).pass_start },
        { "key": "pass_length", "format": line => Input.template("Password length: {pass_length:int}", line).pass_length },
    ]);

    let index = 0;
    pass_start -= 1;

    while (true) {
        if (seed.length >= pass_start + pass_length) {
            return seed.slice(pass_start, pass_start + pass_length);
        }

        seed += [...seed.slice(index, index + (index + 1))].reverse().join("");
        index++;
    }
}

//@solved
export function part2(lines) {
    let { seed, pass_start, pass_length } = Input.parse(lines, [
        { "key": "seed", "format": line => Input.template("Seed: {seed}", line).seed },
        { "key": "pass_start", "format": line => Input.template("Password start: {pass_start:int}", line).pass_start },
        { "key": "pass_length", "format": line => Input.template("Password length: {pass_length:int}", line).pass_length },
    ]);

    pass_start -= 1;
    pass_start += 100000000000000;
    const L = seed.length;

    function fnK(X) {
        return Math.floor((-1 + Math.sqrt(8 * X - (8 * L - 1))) / 2);
    }

    function fnO(X, K) {
        return X - (L + (K / 2) * (K + 1));
    }

    function fnPX(K, O) {
        return 2 * K - O;
    }

    let password = "";

    for (let i = 0; i < pass_length; i++) {
        let X = pass_start + i;

        while (X >= seed.length) {
            const K = fnK(X);
            const O = fnO(X, K);

            X = fnPX(K, O);
        }

        password += seed[X];
    }

    return password;
}