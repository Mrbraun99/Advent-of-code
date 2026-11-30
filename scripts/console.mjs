import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const COOKIE_PATH = path.join(SCRIPT_DIR, "session_cookie.txt");

const SOLUTION_TEMPLATE = `export function part1(lines) {
       
}

export function part2(lines) {

}`;

const rl = readline.createInterface({ input, output });

const date = new Date();
let session_cookie = fs.existsSync(COOKIE_PATH) ? fs.readFileSync(COOKIE_PATH, "utf-8").trim() : "";

if (!session_cookie) {
    session_cookie = (await rl.question("Enter your session cookie: ")).trim();
    fs.writeFileSync(COOKIE_PATH, session_cookie, "utf-8");
}

async function scrapeYear(year) {
    const date = new Date();
    let days = year < 2025 ? 25 : 12;

    if (year == date.getFullYear() && date.getMonth() == 11) {
        days = Math.min(days, date.getDate());
    }

    for (let i = 1; i <= days; i++) {
        const day_dir = path.join(SCRIPT_DIR, "..", "years", String(year), `day${String(i).padStart(2, "0")}`);
        fs.mkdirSync(day_dir, { recursive: true });

        const solution_path = path.join(day_dir, "solution.js");
        if (!fs.existsSync(solution_path)) {
            fs.writeFileSync(solution_path, SOLUTION_TEMPLATE, "utf-8");
        }

        const input_path = path.join(day_dir, "input.txt");
        if (!fs.existsSync(input_path)) {
            console.log(`Request https://adventofcode.com/${year}/day/${i}`);
            const response = await fetch(`https://adventofcode.com/${year}/day/${i}/input`, {
                headers: { Cookie: `session=${session_cookie}` },
            });

            if (!response.ok) {
                console.log(`Failed (${response.status}) for ${year} day ${i}`);
                continue;
            }

            const text = await response.text();
            fs.writeFileSync(input_path, text.replace(/[\r\n]+$/, ""), "utf-8");
        }
    }
}

if (date.getMonth() == 11) {
    await scrapeYear(date.getFullYear());
}

while (true) {
    const input = (await rl.question(`\nEnter a year to scrape, or press Enter to exit: `)).trim();

    if (!input) {
        break;
    }

    const max_year = date.getMonth() == 11 ? date.getFullYear() : date.getFullYear() - 1;
    const target_year = Number(input);

    if (!Number.isInteger(target_year) || target_year < 2015 || target_year > max_year) {
        console.log(`Year must be between 2015 and ${max_year}.`);
        continue;
    }

    await scrapeYear(target_year);
}

rl.close();