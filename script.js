
function sayHello() {
    alert("Ana Developer! 🚀");
}

function changeTheme() {
    document.body.classList.toggle("light-mode");
}

function showProject(projectName) {
    alert("You selected: " + projectName);
}

const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;

        document.getElementById("result").textContent =
            "Thank you " + name + "! Your message is ready.";

        form.reset();
    });
}
let name = "rassim";
let country = "Algeria";

alert("My name is " + name);
alert("I live in " + country);

let name = "Developer";

let age = 20;

let country = "Algeria";

alert(name);

alert(age);

alert(country);
let name = rassim
let age = 7
const city = constantin 

function login() {

    let username = document.getElementById("username").value;

    let password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {

        document.getElementById("loginResult").textContent =
            "Welcome Admin!";

    } else {

        document.getElementById("loginResult").textContent =
            "Wrong username or password!";

    }

}
