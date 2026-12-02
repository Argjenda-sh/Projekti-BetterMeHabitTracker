let addHabitButton = document.getElementById("addHabitButton");
let saveHabitButton = document.getElementById("saveHabitButton");
let habitForm = document.getElementById("habitForm");
let habitOptions = document.getElementById("habitOptions");
let habitList = document.getElementById("habitList");

addHabitButton.addEventListener("click", function() {
    habitForm.hidden = !habitForm.hidden;
});

saveHabitButton.addEventListener("click", function() {
    let name = habitOptions.value;

    if (name === "") {
        alert("Please choose a habit!");
        return;
    }

    let newHabit = document.createElement("li");
    newHabit.textContent = name;

    habitList.appendChild(newHabit);

    habitOptions.selectedIndex = 0;
    habitForm.hidden = true;
});

let habits = JSON.parse(localStorage.getItem("habits")) || [];

function dateKey(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function saveHabits() {
    localStorage.setItem("habits", JSON.stringify(habits));
}

function toggleToday(index) {
    let today = dateKey(new Date());
    if (habits[index].done[today]) {
        delete habits[index].done[today];
    } else {
        habits[index].done[today] = true;
    }
    saveHabits();
    showHabits();
}

function deleteHabit(index) {
    habits.splice(index, 1);
    saveHabits();
    showHabits();
}

function showHabits() {
    habitList.innerHTML = "";
    let today = dateKey(new Date());

    for (let i = 0; i < habits.length; i++) {
        let li = document.createElement("li");

        let name = document.createElement("span");
        name.textContent = habits[i].name;

        let buttons = document.createElement("div");

        let doneBtn = document.createElement("button");
        let isDone = habits[i].done[today];
        doneBtn.textContent = isDone ? "✓ Done today" : "Mark as done";
        doneBtn.className = "doneBtn" + (isDone ? " isDone" : "");
        doneBtn.addEventListener("click", function () {
            toggleToday(i);
        });

        let delBtn = document.createElement("button");
        delBtn.textContent = "×";
        delBtn.className = "delBtn";
        delBtn.addEventListener("click", function () {
            deleteHabit(i);
        });

        buttons.appendChild(doneBtn);
        buttons.appendChild(delBtn);
        li.appendChild(name);
        li.appendChild(buttons);
        habitList.appendChild(li);
    }
}


saveHabitButton.addEventListener("click", function () {
    if (habitList.children.length <= habits.length) {
        return;
    }

    let name = habitList.lastElementChild.textContent;

    for (let i = 0; i < habits.length; i++) {
        if (habits[i].name === name) {
            alert("You already added this habit!");
            showHabits();
            return;
        }
    }

    habits.push({ name: name, created: dateKey(new Date()), done: {} });
    saveHabits();
    showHabits();
});

showHabits();