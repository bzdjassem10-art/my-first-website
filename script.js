
// GET STARTED
function sayHello() {
    alert("Ana Developer! 🚀");
}


function changeTheme() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        localStorage.setItem("theme", "light");

    } else {

        localStorage.setItem("theme", "dark");

    }

}


// PROJECTS
function showProject(projectName) {
    alert("You selected: " + projectName);
}

function logout() {

    localStorage.removeItem("username");

    document.getElementById("loginResult").textContent =
        "You logged out!";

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


// CONTACT FORM
const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const userName = document.getElementById("name").value;

        document.getElementById("result").textContent =
            "Thank you " + userName + "! Your message is ready.";

        form.reset();

    });

}

// VARIABLES LESSON
let myName = "Rassim";

let myAge = 7;

const myCity = "Constantine";

console.log(myName);
console.log(myAge);
console.log(myCity);


let savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {

    document.body.classList.add("light-mode");

} else {

    document.body.classList.remove("light-mode");

}

let savedUser = localStorage.getItem("username");

if (savedUser) {

    document.getElementById("loginResult").textContent =
        "Welcome back " + savedUser + "!";

}

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        let span = document.createElement("span");

        span.textContent = task.text;

        let doneButton = document.createElement("button");

        doneButton.textContent = "Done";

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

displayTasks();

function searchTasks() {

    let searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase();

    let taskItems = document.querySelectorAll("#taskList li");

    taskItems.forEach(function(item) {

        let taskText = item.textContent.toLowerCase();

        if (taskText.includes(searchValue)) {

            item.style.display = "flex";

        } else {

            item.style.display = "none";

        }

    });

}


function updateClock() {

    let now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    let clock = document.getElementById("clock");

    if (clock) {
        clock.textContent = `${hours}:${minutes}:${seconds}`;
    }

}

updateClock();

setInterval(updateClock, 1000);
alert("JavaScript is working!");

console.log("Clock test started");

setInterval(function() {

    console.log(new Date().toLocaleTimeString());

}, 1000);
