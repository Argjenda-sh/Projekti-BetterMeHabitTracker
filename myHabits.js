
function dateKey(d) {
    return d.getFullYear() + "-" +
        String(d.getMonth() + 1).padStart(2, "0") + "-" +
        String(d.getDate()).padStart(2, "0");
}

var today = dateKey(new Date());

var habitImages = {
    "Working Out": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600",
    "Reading": "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600",
    "Studying": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600",
    "Drinking Water": "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600",
    "Meditation": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600",
    "Sleeping Early": "https://images.unsplash.com/photo-1511295742362-92c96b5d6a9e?w=600",
    "Walking": "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600",
    "Healthy Eating": "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600",
    "Journaling": "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600"
};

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
            done: done,
            image: h.image || habitImages[h.name] ||
                "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600"
        };
    });
}

function save() {
    localStorage.setItem("habits", JSON.stringify(habits));
}

function addHabit() {
    var select = document.getElementById("habitSelect");
    var name = select.value;

    if (name === "") {
        alert("Please choose a habit!");
        return;
    }

    if (name === "Other") {
        document.getElementById("customForm").hidden = false;
        return;
    }

    createHabit(name);
    select.value = "";
}

function saveCustomHabit() {
    var input = document.getElementById("customName");
    var name = input.value.trim();

    if (name === "") {
        alert("Please write a habit!");
        return;
    }

    createHabit(name);

    input.value = "";
    document.getElementById("customForm").hidden = true;
    document.getElementById("habitSelect").value = "";
}

function createHabit(name) {
    for (var i = 0; i < habits.length; i++) {
        if (habits[i].name.toLowerCase() === name.toLowerCase()) {
            alert("This habit already exists!");
            return;
        }
    }

    habits.push({
        name: name,
        created: today,
        done: {},
        image: habitImages[name] ||
            "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600"
    });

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
        var isDone = habits[i].done && habits[i].done[today];

        var buttonText = "Mark as Done";
        var buttonClass = "h-done";
        var status = "Keep going! You can do it.";
        var boxClass = "habit-box";

        var image = habits[i].image || habitImages[habits[i].name] ||
            "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600";

        if (isDone) {
            buttonText = "Completed ✓";
            buttonClass = "h-done isDone";
            status = "Completed today ✓";
            boxClass = "habit-box completed";

            doneCount++;
        }

        html += '<div class="' + boxClass + '">';

        html += '<img src="' + image + '" class="habit-image" alt="' + habits[i].name + '">';

        html += '<div class="habit-content">';

        html += '<h3>' + habits[i].name + '</h3>';

        html += '<p class="habit-status">' + status + '</p>';

        html += '<div class="habit-actions">';

        html += '<button class="' + buttonClass + '" onclick="toggleDone(' + i + ')">' + buttonText + '</button>';

        html += '<button class="h-del" onclick="removeHabit(' + i + ')">×</button>';

        html += '</div>';
        html += '</div>';
        html += '</div>';
    }

    document.getElementById("habitContainer").innerHTML = html;

    document.getElementById("summaryText").textContent =
        doneCount + " of " + habits.length + " completed";

    var percent = habits.length > 0
        ? (doneCount / habits.length) * 100
        : 0;

    document.getElementById("progressFill").style.width = percent + "%";

    document.getElementById("emptyText").style.display =
        habits.length === 0 ? "block" : "none";
}

save();
show();
