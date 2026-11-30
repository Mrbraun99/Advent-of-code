class Input {
    static EOL = "EOL";
    static EOF = "EOF";

    static parse(lines, rules, index = 0) {
        const data = {};

        for (const rule of rules) {
            if (rule.key == null) {
                throw new Error("Rule must define 'key'");
            }

            const formatter = rule.format ?? ((input) => input);

            if (rule.repeat != null && rule.until != null) {
                throw new Error("Rule cannot define both 'repeat' and 'until'");
            }

            if (rule.repeat != null) {
                throw new Error("'repeat' is not implemented yet");
            }

            switch (rule.until ?? Input.EOL) {
                case Input.EOL:
                    {
                        data[rule.key] = formatter(lines[index]);
                        index++;
                        break
                    }
                case Input.EOF:
                    {
                        data[rule.key] = [];

                        while (index < lines.length) {
                            data[rule.key].push(formatter(lines[index]));
                            index++;
                        }

                        break;
                    }
            }
        }

        return data;
    }

    static template(pattern) {
        const var_types = {
            str: { "regex": "(.*?)", "type_fn": (v) => v },
            int: { "regex": "(-?\\d+)", "type_fn": (v) => parseInt(v, 10) },
        };

        const conversion = {};
        const regex_source = pattern.split(/(\{[^}]+\})/g).map((part) => {
            if (part.startsWith("{") && part.endsWith("}")) {
                const [name, type = "str"] = part.slice(1, -1).split(":");
                conversion[name] = type;

                return `(?<${name}>${var_types[type].regex})`;
            }

            return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        }).join("");

        const regex = new RegExp(`^${regex_source}$`);

        return (line) => {
            const result = {};

            for (const [name, value] of Object.entries(regex.exec(line).groups)) {
                result[name] = var_types[conversion[name]].type_fn(value);
            }

            return result;
        };
    }
}
