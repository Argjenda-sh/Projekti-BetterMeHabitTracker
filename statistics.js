const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

let period = document.getElementById("period");
let plot = document.getElementById("plot");
let xaxis = document.getElementById("xaxis");

// Emrat e ditëve nën grafik
for (let i = 0; i < days.length; i++) {
    let label = document.createElement("span");
    label.textContent = days[i];
    xaxis.appendChild(label);
}

function dateKey(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function getHabits() {
    try {
        return JSON.parse(localStorage.getItem("habits")) || [];
    } catch (e) {
        return [];
    }
}

function getDates(type) {
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    let start;
    if (type === "week") {
        start = new Date(today);
        start.setDate(today.getDate() - ((today.getDay() + 6) % 7));   // e hëna
    } else {
        start = new Date(today.getFullYear(), today.getMonth(), 1);    // dita 1 e muajit
    }

    let list = [];
    for (let d = new Date(start); d <= today; d.setDate(d.getDate() + 1)) {
        list.push(new Date(d));
    }
    return list;
}

function getActiveDays(habits) {
    let set = {};
    for (let i = 0; i < habits.length; i++) {
        for (let key in habits[i].done) {
            set[key] = true;
        }
    }
    return set;
}

function currentStreak(activeDays) {
    let d = new Date();
    if (!activeDays[dateKey(d)]) {
        d.setDate(d.getDate() - 1);     
    }
    let count = 0;
    while (activeDays[dateKey(d)]) {
        count++;
        d.setDate(d.getDate() - 1);
    }
    return count;
}

function bestStreak(activeDays) {
    let keys = Object.keys(activeDays).sort();
    let best = 0;
    let run = 0;
    let prev = null;

    for (let i = 0; i < keys.length; i++) {
        let d = new Date(keys[i] + "T00:00:00");
        if (prev) {
            let next = new Date(prev);
            next.setDate(next.getDate() + 1);
            run = (dateKey(next) === keys[i]) ? run + 1 : 1;
        } else {
            run = 1;
        }
        if (run > best) best = run;
        prev = d;
    }
    return best;
}

function showStats() {
    let habits = getHabits();
    let dates = getDates(period.value);

    let totalDone = 0;
    let totalPossible = 0;
    let sum = [0, 0, 0, 0, 0, 0, 0];
    let count = [0, 0, 0, 0, 0, 0, 0];

    for (let i = 0; i < dates.length; i++) {
        let key = dateKey(dates[i]);

        let possible = habits.filter(function (h) {
            return (h.created || "") <= key;
        });
        let done = possible.filter(function (h) {
            return h.done && h.done[key];
        }).length;

        totalDone += done;
        totalPossible += possible.length;

        if (possible.length > 0) {
            let idx = (dates[i].getDay() + 6) % 7;     // Mon = 0 ... Sun = 6
            sum[idx] += (done / possible.length) * 100;
            count[idx]++;
        }
    }

    let rate = totalPossible ? Math.round((totalDone / totalPossible) * 100) : 0;
    let activeDays = getActiveDays(habits);

    document.getElementById("completed").textContent = totalDone;
    document.getElementById("rate").textContent = rate + "%";
    document.getElementById("streak").textContent = currentStreak(activeDays);
    document.getElementById("best").textContent = bestStreak(activeDays) + " days";
    document.getElementById("total").textContent = habits.length;
    document.getElementById("donutText").textContent = rate + "%";
    document.getElementById("donut").style.setProperty("--p", rate + "%");

    let message = document.querySelector(".great");
    if (habits.length === 0) {
        message.innerHTML = "Add your first<br>habit! ♡";
    } else if (rate >= 80) {
        message.innerHTML = "You're doing great!<br>♡";
    } else if (rate >= 50) {
        message.innerHTML = "Keep going!<br>♡";
    } else {
        message.innerHTML = "You can do it!<br>♡";
    }

    plot.innerHTML = "";
    for (let i = 0; i < 7; i++) {
        let bar = document.createElement("div");
        bar.className = "bar";
        bar.style.height = (count[i] ? Math.round(sum[i] / count[i]) : 0) + "%";
        plot.appendChild(bar);
    }
}

period.addEventListener("change", showStats);
showStats();