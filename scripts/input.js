class PatternNotMatch extends Error {
    name = "PatternNotMatch";
}

class Input {
    static UNTIL_EOL = "UNTIL_EOL";
    static UNTIL_EOF = "UNTIL_EOF";
    static UNTIL_EMPTY = { "type": "UNTIL", "fn": (line) => line.trim() == "" };

    static parse(lines, rules, index = 0) {
        const data = {};
        let line_index = index;
        let rule_index = 0;

        function applyRule(rule, line_index, context) {
            if (rule.skip != true && !rule.hasOwnProperty("key")) {
                throw new Error("Rule must define 'key'");
            }

            const key = rule.skip == true ? null : rule.key;

            const formatter = rule.format ?? ((input) => input);
            const repeat = rule.repeat ?? Input.UNTIL_EOL;

            if (repeat == Input.UNTIL_EOL) {
                if (rule.skip == true) {
                    return line_index + 1;
                }

                const result = formatter(lines[line_index]);
                if (key != null) {
                    context[key] = result;
                }

                return line_index + 1;
            }

            if (repeat == Input.UNTIL_EOF) {
                if (rule.skip == true) {
                    return lines.length;
                }

                if (key != null) {
                    context[key] = [];
                }

                while (line_index < lines.length) {
                    const result = formatter(lines[line_index]);

                    if (key != null) {
                        context[key].push(result);
                    }

                    line_index++;
                }

                return lines.length;
            }

            if (Number.isInteger(repeat) || typeof repeat == "function") {
                const count = (typeof repeat == "function") ? repeat(context) : repeat;

                if (!Number.isInteger(count) || count < 0) {
                    throw new Error(`Invalid repeat count: ${count}`);
                }

                if (line_index + count > lines.length) {
                    throw new Error("Not enough lines left for 'repeat'");
                }

                if (rule.skip == true) {
                    return line_index + count;
                }

                if (key != null) {
                    context[key] = [];
                }

                for (let i = 0; i < count; i++) {
                    const result = formatter(lines[line_index + i]);

                    if (key != null) {
                        context[key].push(result);
                    }
                }

                return line_index + count;
            }

            if (repeat != null && typeof repeat == "object" && repeat.type == "UNTIL") {
                if (rule.skip == true) {
                    while (line_index < lines.length && !repeat.fn(lines[line_index])) {
                        line_index++;
                    }

                    return line_index;
                }

                if (key != null) {
                    context[key] = [];
                }

                while (line_index < lines.length && !repeat.fn(lines[line_index])) {
                    const result = formatter(lines[line_index]);

                    if (key != null) {
                        context[key].push(result);
                    }

                    line_index++;
                }

                return line_index;
            }

            throw new Error(`Invalid 'repeat' value: ${repeat}`);
        }

        function processSection(section_rules, line_index, config) {
            const items = [];

            let repeat = (typeof config.repeat == "function") ? config.repeat(data) : (config.repeat ?? Input.UNTIL_EOF);

            if (!(repeat == Input.UNTIL_EOF || (Number.isInteger(repeat) && repeat > 0))) {
                throw new Error(`Invalid section 'repeat' value: ${repeat}`);
            }

            while (line_index < lines.length) {
                const item = {};

                for (const section_rule of section_rules) {
                    if (line_index >= lines.length) {
                        throw new Error("Not enough lines left for 'section'");
                    }

                    line_index = applyRule(section_rule, line_index, item);
                }

                items.push(item);

                if (repeat != Input.UNTIL_EOF) {
                    repeat--;
                    if (repeat == 0) break;
                }

                while (line_index < lines.length && lines[line_index] == config.separator) {
                    line_index++;
                }
            }

            if (repeat != Input.UNTIL_EOF && repeat > 0) {
                throw new Error("Not enough lines left for 'repeat'");
            }

            return { "items": items, "line_index": line_index };
        }

        while (rule_index < rules.length) {
            const rule = rules[rule_index];

            if (rule.hasOwnProperty("section")) {
                if (rule.section == null) {
                    throw new Error("Unexpected '{ section: null }' without an open section");
                }

                if (rule.section == "skip") {
                    throw new Error("'skip' is a reserved key");
                }

                const close_index = rules.findIndex((rule, index) => index > rule_index && rule.hasOwnProperty("section"));

                if (close_index == -1) {
                    throw new Error(`Section '${rule.section}' must be closed with { section: null }`);
                }

                if (rules[close_index].section != null) {
                    throw new Error("Cannot open a new 'section' before closing the current one");
                }

                const result = processSection(rules.slice(rule_index + 1, close_index), line_index, { "repeat": rule.repeat ?? Input.UNTIL_EOF, "separator": rule.separator ?? "" });

                data[rule.section] = result.items;
                line_index = result.line_index;
                rule_index = close_index + 1;
                continue;
            }

            if (line_index >= lines.length) break;

            line_index = applyRule(rule, line_index, data);
            rule_index++;
        }

        return data;
    }

    static template(pattern, input = null) {
        const var_types = {
            "str": { "regex": "(.*?)", "conversion_fn": (v) => v },
            "int": { "regex": "([+-]?\\d+)", "conversion_fn": (v) => parseInt(v, 10) },
            "int[]": { "regex": "([+-]?\\d+(?:\\D+?[+-]?\\d+)*?)", "conversion_fn": (v) => v.match(/[+-]?\d+/g).map(n => parseInt(n, 10)) },
        };

        let template_string;
        let callback;

        if (Array.isArray(pattern)) {
            template_string = pattern[0];
            callback = pattern[1] ?? ((p) => p);
        } else if (typeof pattern == "string") {
            template_string = pattern;
            callback = (p) => p;
        } else {
            throw new Error("Parameter 'pattern' must be a string or an array");
        }

        if (typeof callback != "function") {
            throw new Error("Template callback must be a function");
        }

        const conversions = {};
        const regex_pattern = template_string.split(/(\{[^}]+\})/g).map((part) => {
            if (part.startsWith("{") && part.endsWith("}")) {
                const [name, type = "str"] = part.slice(1, -1).split(":");

                if (var_types[type] == null) {
                    throw new Error(`Unknown template type: '${type}'`);
                }

                conversions[name] = type;

                return `(?<${name}>${var_types[type].regex})`;
            }

            return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        }).join("");

        const regex = new RegExp(`^${regex_pattern}$`);

        const template_fn = (str) => {
            const match = regex.exec(str);

            if (match == null) {
                throw new PatternNotMatch(`Line "${str}" does not match pattern "${template_string}"`);
            }

            const result = {};

            for (const [name, value] of Object.entries(match.groups ?? {})) {
                const conversion_fn = var_types[conversions[name]].conversion_fn;

                result[name] = conversion_fn(value);
            }

            return callback(result);
        };

        if (input == null) {
            return template_fn;
        }

        return template_fn(input);
    }

    static match(cases, input = null) {
        const patterns = cases.map(pattern => Input.template(pattern));

        const match_fn = (str) => {
            for (const pattern of patterns) {
                try {
                    return pattern(str);
                } catch (error) {
                    if (!(error instanceof PatternNotMatch)) {
                        throw error;
                    }
                }
            }

            throw new PatternNotMatch(`Line "${str}" does not match any pattern`);
        };

        if (input == null) {
            return match_fn;
        }

        return match_fn(input);
    }
}
