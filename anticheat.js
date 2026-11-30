const DEBUG = false;
const _debug_day = new Date(2026, 11, 31);

function get_today() {
    if (DEBUG) return _debug_day;
    return new Date();
}

function days_between(date1, date2) {
    // Remove time information from dates
    date1 = new Date(date1.getYear(), date1.getMonth(), date1.getDate());
    date2 = new Date(date2.getYear(), date2.getMonth(), date2.getDate());
    const MILLISECONDS_IN_ONE_DAY = 1000 * 60 * 60 * 24;
    const differenceMs = Math.abs(date1 - date2);
    return Math.round(differenceMs / MILLISECONDS_IN_ONE_DAY);
}

function anticheat(day) {
    const today = get_today();
    const target = new Date(2026, 11, day);
    if (today < target) {
        const header = document.getElementById("header");
        const main = document.getElementById("main");

        header.innerHTML = `<h1>Day ${day} -- ???</h1>`;
        main.innerHTML = `<section id="anticheat">This page will be available in <span class="highlighted">${days_between(today, target)} day(s)</span>, please be patient!</section>`;
    }
}

function setup_calendar() {
    const today = get_today()
    for (let day = 1; day <= 31; day++) {
        td = document.getElementById(`d${day}`);
        const target = new Date(2026, 11, day);
        if (today < target) {
            td.innerHTML = `${day}`;
            td.className = "unavailable";
        }
        else if (today > target) {
            td.className = "available";
        }
        else {
            td.className = "new"
        }
    }
}