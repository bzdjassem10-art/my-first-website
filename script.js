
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
