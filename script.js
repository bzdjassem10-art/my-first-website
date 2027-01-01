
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
