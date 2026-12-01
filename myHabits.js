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