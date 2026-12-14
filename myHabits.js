
function dateKey(d) {
    return d.getFullYear() + "-" +
        String(d.getMonth() + 1).padStart(2, "0") + "-" +
        String(d.getDate()).padStart(2, "0");
}

var today = dateKey(new Date());

var habits = JSON.parse(localStorage.getItem("habits"));

if (!habits) {
    var old = JSON.parse(localStorage.getItem("myHabits")) || [];

    habits = old.map(function(h) {
        var done = {};

        if (h.done === true) {
            done[today] = true;
        } else if (h.done && typeof h.done === "object") {
            done = h.done;
        }

        return {
            name: h.name,
            created: h.created || today,
            done: done
        };
    });
}

function save() {
    localStorage.setItem("habits", JSON.stringify(habits));
}

function addHabit() {
    var input = document.getElementById("habitInput");
    var name = input.value.trim();

    if (name === "") {
        return;
    }

    today = dateKey(new Date());

    habits.push({
        name: name,
        created: today,
        done: {}
    });

    input.value = "";
    save();
    show();
}

function toggleDone(i) {
    today = dateKey(new Date());

    if (!habits[i].done) {
        habits[i].done = {};
    }

    if (habits[i].done[today]) {
        delete habits[i].done[today];
    } else {
        habits[i].done[today] = true;
    }

    save();
    show();
}

function removeHabit(i) {
    habits.splice(i, 1);
    save();
    show();
}

function show() {
    var html = "";
    var doneCount = 0;

    today = dateKey(new Date());

    for (var i = 0; i < habits.length; i++) {
        var buttonText = "Mark done";
        var buttonClass = "h-done";

        if (habits[i].done && habits[i].done[today]) {
            buttonText = "Done";
            buttonClass = "h-done isDone";
            doneCount++;
        }

        html += '<li class="h-item">';
        html += '<span class="h-name">' + habits[i].name + '</span>';
        html += '<span class="h-actions">';
        html += '<button class="' + buttonClass + '" onclick="toggleDone(' + i + ')">' + buttonText + '</button>';
        html += '<button class="h-del" onclick="removeHabit(' + i + ')">×</button>';
        html += '</span>';
        html += '</li>';
    }

    document.getElementById("list").innerHTML = html;

    document.getElementById("summaryText").textContent =
        doneCount + " of " + habits.length + " completed";

    var percent = 0;

    if (habits.length > 0) {
        percent = (doneCount / habits.length) * 100;
    }

    document.getElementById("progressFill").style.width = percent + "%";

    document.getElementById("emptyText").style.display =
        habits.length === 0 ? "block" : "none";
}

save();
show();
