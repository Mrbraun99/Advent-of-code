console.log('%c🎄 Merry Christmas! 🎄', 'color: green; font-size: 20px;');

const Aoc = Object.freeze({
    NOT_YET_SOLVED: "Not yet solved",
    READ_CONSOLE: "Read console",
    MERRY_CHRISTMAS: "Merry Christmas!",
});

const date = new Date();
let year = parseInt(localStorage.getItem("aoc_year") ?? 2015);

setupPage();

document.getElementById("prev-year").addEventListener("click", () => {
    year--;
    localStorage.setItem("aoc_year", year);
    setupPage();
});

document.getElementById("next-year").addEventListener("click", () => {
    year++;
    localStorage.setItem("aoc_year", year);
    setupPage();
});

async function setupPage() {
    const response = await fetch("./years/");
    const has_year_folder = response.ok && (await response.text()).includes(year + "/");

    document.getElementById("current-year").textContent = year;
    document.getElementById("prev-year").disabled = year - 1 < 2015;
    document.getElementById("next-year").disabled = year + 1 > date.getFullYear() - 1;
    let days = year < 2025 ? 25 : 12;

    if (year + 1 == date.getFullYear() && date.getMonth() == 11) {
        document.getElementById("next-year").disabled = false;
    }

    if (year == date.getFullYear() && date.getMonth() == 11) {
        days = Math.min(days, date.getDate());
    }

    const container = document.getElementById("calendar-panel");
    container.innerHTML = "";
    document.getElementById("current-day").textContent = "";
    document.getElementById("part1").textContent = "";
    document.getElementById("part2").textContent = "";

    for (let i = 1; i <= days; i++) {
        const calendar_button = document.getElementById("calendar-button-template").content.cloneNode(true).querySelector(".calendar-button");

        const day = i.toString().padStart(2, "0");
        calendar_button.querySelector(".button-day").textContent = day;
        container.appendChild(calendar_button);

        if (!has_year_folder) continue;

        fetch("./years/" + year + "/day" + day + "/solution.js").then(response => response.ok ? response.text() : "").then(source => {
            const star_count = (source.match(/\/\/\s*@solved\b/g) || []).length;

            calendar_button.dataset.stars = star_count;
            calendar_button.querySelector(".button-stars").textContent = "★".repeat(star_count);
        });

        calendar_button.addEventListener("click", async () => {
            document.getElementById("current-day").textContent = "Day: " + day;
            document.getElementById("part1").textContent = "Part One:";
            document.getElementById("part2").textContent = "Part Two:";

            const [module, input] = await Promise.all([
                import("../years/" + year + "/day" + day + "/solution.js"),
                fetch("./years/" + year + "/day" + day + "/input.txt")
                    .then(response => response.ok ? response.text() : null)
                    .then(text => text !== null ? text.split(/\r?\n/) : null)
            ]);

            if (input == null) {
                document.getElementById("part1").textContent = "Part One: Missing input.txt";
                document.getElementById("part2").textContent = "Part Two: Missing input.txt";
                return;
            }

            Promise.resolve(module.part1([...input])).then(result => {
                document.getElementById("part1").textContent = "Part One: " + (result ?? Aoc.NOT_YET_SOLVED);
            });

            Promise.resolve(module.part2([...input])).then(result => {
                document.getElementById("part2").textContent = "Part Two: " + (result ?? Aoc.NOT_YET_SOLVED);
            });
        });
    }
}