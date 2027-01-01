
// GET STARTED

function sayHello() {
    alert("Ana Developer! 🚀");
}


// CHANGE THEME

function changeTheme() {

    document.body.classList.toggle("light-mode");

    let theme = document.body.classList.contains("light-mode")
        ? "light"
        : "dark";

    localStorage.setItem("theme", theme);

}


// LOAD THEME

let savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}


// PROJECTS

function showProject(projectName) {
    alert("You selected: " + projectName);
}


// LOGIN

function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {

        localStorage.setItem("username", username);

        document.getElementById("loginResult").textContent =
            "Welcome Admin!";

    } else {

        document.getElementById("loginResult").textContent =
            "Wrong username or password!";

    }

}


// REMEMBER USER

let savedUser = localStorage.getItem("username");

if (savedUser) {

    document.getElementById("loginResult").textContent =
        "Welcome back " + savedUser + "!";

}


// LOGOUT

function logout() {

    localStorage.removeItem("username");

    document.getElementById("loginResult").textContent =
        "You logged out!";

}


// CONTACT FORM

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let userName = document.getElementById("name").value;

    document.getElementById("result").textContent =
        "Thank you " + userName + "! Your message is ready.";

    form.reset();

});


// VARIABLES

let myName = "Rassim";
let myAge = 7;
const myCity = "Constantine";

console.log(myName);
console.log(myAge);
console.log(myCity);


// TODO LIST

let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
} catch (error) {
    tasks = [];
}


// SAVE TASKS

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


// DISPLAY TASKS

function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    let searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase();

    tasks.forEach(function(task, index) {

        if (!task.text.toLowerCase().includes(searchValue)) {
            return;
        }

        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        let span = document.createElement("span");

        span.textContent = task.text;

        let doneButton = document.createElement("button");

        doneButton.textContent = task.completed ? "Undo" : "Done";

        doneButton.onclick = function() {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();
            displayTasks();

        };

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {

            tasks.splice(index, 1);

            saveTasks();
            displayTasks();

        };

        li.appendChild(span);
        li.appendChild(doneButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

}


// ADD TASK

function addTask() {

    let input = document.getElementById("taskInput");

    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();

    input.value = "";

    displayTasks();

}


// SEARCH TASKS

function searchTasks() {

    displayTasks();

}


// SHOW SAVED TASKS

displayTasks();


// DIGITAL CLOCK

function updateClock() {

    let clock = document.getElementById("clock");

    if (!clock) return;

    let now = new Date();

    let hours = String(now.getHours()).padStart(2, "0");
    let minutes = String(now.getMinutes()).padStart(2, "0");
    let seconds = String(now.getSeconds()).padStart(2, "0");

    clock.textContent = hours + ":" + minutes + ":" + seconds;

}

updateClock();

setInterval(updateClock, 1000);

console.log("Website loaded successfully!");
