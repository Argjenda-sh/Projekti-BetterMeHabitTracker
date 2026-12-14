var habits = JSON.parse(localStorage.getItem("myHabits")) || [];

function save() {
    localStorage.setItem("myHabits", JSON.stringify(habits));
}

function addHabit() {
    var input = document.getElementById("habitInput");
    var name = input.value;

    if (name === "") {
        return;
    }

    habits.push({ name: name, done: false });
    input.value = "";
    save();
    show();
}

function toggleDone(i) {
    habits[i].done = !habits[i].done;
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

    for (var i = 0; i < habits.length; i++) {
        var buttonText = "Mark done";
        var buttonClass = "h-done";

        if (habits[i].done) {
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

    document.getElementById("summaryText").textContent = doneCount + " of " + habits.length + " completed";

    var percent = 0;
    if (habits.length > 0) {
        percent = (doneCount / habits.length) * 100;
    }
    document.getElementById("progressFill").style.width = percent + "%";

    if (habits.length === 0) {
        document.getElementById("emptyText").style.display = "block";
    } else {
        document.getElementById("emptyText").style.display = "none";
    }
}

show();