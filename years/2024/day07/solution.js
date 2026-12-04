//@solved
export function part1(lines) {
    const { equations } = Input.parse(lines, [
        { "key": "equations", "repeat": Input.UNTIL_EOF, "format": Input.template("{solution:int}: {nums:int[]}") }
    ]);

    let sum = 0;
    equation_loop: for (const equation of equations) {
        operation_loop: for (let i = 0; i < Math.pow(2, equation.nums.length - 1); i++) {
            const operations = i.toString(2).padStart(equation.nums.length - 1, "0").split("").map(bit => bit == "1" ? "+" : "*");

            let result = equation.nums[0];

            for (let j = 1; j < equation.nums.length; j++) {
                const operation = operations.pop();

                switch (operation) {
                    case "+":
                        {
                            result += equation.nums[j];
                            break;
                        }
                    case "*":
                        {
                            result *= equation.nums[j];
                            break;
                        }
                }

                if (result > equation.solution) {
                    continue operation_loop;
                }
            }

            if (result == equation.solution) {
                sum += equation.solution;
                continue equation_loop;
            }

        }
    }

    return sum;
}

//@solved
export function part2(lines) {
    const { equations } = Input.parse(lines, [
        { "key": "equations", "repeat": Input.UNTIL_EOF, "format": Input.template("{solution:int}: {nums:int[]}") }
    ]);

    let sum = 0;
    equation_loop: for (const equation of equations) {
        operation_loop: for (let i = 0; i < Math.pow(3, equation.nums.length - 1); i++) {
            const operations = i.toString(3).padStart(equation.nums.length - 1, "0").split("").map(value => ["+", "*", "||"][value]);

            let result = equation.nums[0];

            for (let j = 1; j < equation.nums.length; j++) {
                const operation = operations.pop();

                switch (operation) {
                    case "+":
                        {
                            result += equation.nums[j];
                            break;
                        }
                    case "*":
                        {
                            result *= equation.nums[j];
                            break;
                        }
                    case "||":
                        {
                            result = parseInt(result + "" + equation.nums[j]);
                            break;
                        }
                }

                if (result > equation.solution) {
                    continue operation_loop;
                }
            }

            if (result == equation.solution) {
                sum += equation.solution;
                continue equation_loop;
            }

        }
    }

    return sum;
}