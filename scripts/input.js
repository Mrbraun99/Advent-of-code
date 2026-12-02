class Input {
    static UNTIL_EOL = "UNTIL_EOL";
    static UNTIL_EOF = "UNTIL_EOF";
    static UNTIL_EMPTY = { "type": "UNTIL", "fn": (line) => line.trim() == "" };

    static parse(lines, rules, index = 0) {
        const data = {};

        let section = null;
        let rule_index = 0;
        let line_index = index;

        while (true) {
            if (rule_index >= rules.length) break;

            const rule = rules[rule_index];

            if (rule.hasOwnProperty('section') && rule.section != null) {
                if (section != null) {
                    throw new Error("Cannot open a new 'section' before closing the current one");
                }

                let repeat = (typeof rule.repeat == "function") ? rule.repeat(data) : rule.repeat;
                if (repeat == Input.UNTIL_EOF) {
                    repeat = null;
                }

                if (repeat == 0) {
                    throw new Error("'section' repeat count must be greater than 0");
                }

                section = { "key": rule.section, "repeat": repeat, "rule_index": rule_index + 1, "object": {}, "separator": rule.separator ?? "" };
                data[section.key] = [];
                rule_index++;
                continue;
            }

            if (rule.hasOwnProperty('section') && rule.section == null) {
                if (section == null) {
                    throw new Error("Unexpected '{ section: null }' without an open section");
                }

                data[section.key].push(section.object);
                section.object = {};

                if (section.repeat != null) {
                    section.repeat--;
                }

                if (section.repeat == null || section.repeat > 0) {
                    rule_index = section.rule_index;

                    while (line_index < lines.length && lines[line_index] == section.separator) {
                        line_index++;
                    }
                } else {
                    section = null;
                    rule_index++;
                }

                continue;
            }

            if (line_index >= lines.length) break;

            if (rule.key == null) {
                throw new Error("Rule must define 'key'");
            }

            const context = section ? section.object : data;
            const target = (rule.key == "skip") ? {} : context;
            const formatter = (rule.key == "skip") ? ((input) => input) : (rule.format ?? ((input) => input));
            const repeat = rule.repeat ?? Input.UNTIL_EOL;

            if (repeat == Input.UNTIL_EOL) {
                target[rule.key] = formatter(lines[line_index]);
                line_index++;
                rule_index++;
                continue;
            }

            if (repeat == Input.UNTIL_EOF) {
                target[rule.key] = [];

                while (line_index < lines.length) {
                    target[rule.key].push(formatter(lines[line_index]));
                    line_index++;
                }

                rule_index++;
                continue;
            }

            if (typeof repeat == "number" || typeof repeat == "function") {
                const count = (typeof repeat == "function") ? repeat(context) : repeat;

                target[rule.key] = [];

                for (let i = 0; i < count && line_index < lines.length; i++) {
                    target[rule.key].push(formatter(lines[line_index]));
                    line_index++;
                }

                rule_index++;
                continue;
            }

            if (repeat.type == "UNTIL") {
                target[rule.key] = [];

                while (line_index < lines.length && !repeat.fn(lines[line_index])) {
                    target[rule.key].push(formatter(lines[line_index]));
                    line_index++;
                }

                if (line_index < lines.length) {
                    line_index++;
                }

                rule_index++;
                continue;
            }

            throw new Error(`Invalid 'repeat' value: ${repeat}`);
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
