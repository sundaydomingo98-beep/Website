
// PAWFECT HOME JAVASCRIPT

// SHOW LOGIN
function showLogin() {
    document.getElementById("loginSection")
        .classList.remove("hidden");

    document.getElementById("registerSection")
        .classList.add("hidden");

    document.getElementById("loginMessage").textContent = "";
}

// SHOW REGISTER
function showRegister() {
    document.getElementById("registerSection")
        .classList.remove("hidden");

    document.getElementById("loginSection")
        .classList.add("hidden");

    document.getElementById("registerMessage").textContent = "";
}

// HIDE LOGIN AND REGISTER
function hideAuth() {
    document.getElementById("loginSection")
        .classList.add("hidden");

    document.getElementById("registerSection")
        .classList.add("hidden");
}

// REGISTER ACCOUNT
document.getElementById("registerForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;

    const users = JSON.parse(
        localStorage.getItem("pawfectUsers") || "[]"
    );

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        document.getElementById("registerMessage")
            .textContent = "Email is already registered!";

        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("pawfectUsers", JSON.stringify(users));

    document.getElementById("registerMessage")
        .textContent = "Account created successfully!";

    document.getElementById("registerForm").reset();

    setTimeout(showLogin, 1000);
});

// LOGIN ACCOUNT
document.getElementById("loginForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail")
        .value.trim().toLowerCase();

    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(
        localStorage.getItem("pawfectUsers") || "[]"
    );

    const user = users.find(
        account =>
            account.email === email &&
            account.password === password
    );

    if (user) {

        localStorage.setItem(
            "pawfectCurrentUser",
            JSON.stringify({
                name: user.name,
                email: user.email
            })
        );

        document.getElementById("loginMessage")
            .textContent = "Login successful!";

        document.getElementById("loginForm").reset();

        hideAuth();
        updateAuthArea();

        alert("Welcome to Pawfect Home, " + user.name + "!");

    } else {

        document.getElementById("loginMessage")
            .textContent = "Incorrect email or password!";
    }
});

// UPDATE LOGIN AND LOGOUT BUTTONS
function updateAuthArea() {

    const authArea = document.getElementById("authArea");

    const currentUser = JSON.parse(
        localStorage.getItem("pawfectCurrentUser") || "null"
    );

    if (currentUser) {

        authArea.innerHTML = `
            <p>Welcome, ${escapeHTML(currentUser.name)}!</p>
            <button onclick="logout()">Log Out</button>
        `;

    } else {

        authArea.innerHTML = `
            <button onclick="showLogin()">Log In</button>
            <button onclick="showRegister()">Sign Up</button>
        `;
    }
}

// SAFE DISPLAY OF USER NAME
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// LOGOUT
function logout() {

    localStorage.removeItem("pawfectCurrentUser");

    updateAuthArea();

    alert("You have successfully logged out!");

}

// SEARCH PETS
function searchPets() {

    const search = document.getElementById("searchPet")
        .value.toLowerCase().trim();

    const pets = document.querySelectorAll(".pet-card");

    let found = 0;

    pets.forEach(pet => {

        const petName = pet.dataset.name.toLowerCase();

        if (petName.includes(search)) {
            pet.style.display = "block";
            found++;
        } else {
            pet.style.display = "none";
        }

    });

    document.getElementById("noPets")
        .classList.toggle("hidden", found !== 0);
}

// ADOPT PET
function adoptPet(petName) {

    const currentUser = JSON.parse(
        localStorage.getItem("pawfectCurrentUser") || "null"
    );

    if (!currentUser) {

        alert("Please log in first before adopting a pet!");

        showLogin();

        return;
    }

    const confirmAdoption = confirm(
        "Hello " + currentUser.name +
        "! Do you want to submit an adoption request for " +
        petName + "?"
    );

    if (confirmAdoption) {

        alert(
            "Your adoption request for " + petName +
            " has been submitted!\n\n" +
            "Thank you for choosing Pawfect Home!"
        );

    }
}

// CHECK LOGIN STATUS WHEN WEBSITE OPENS
window.addEventListener("DOMContentLoaded", function() {

    updateAuthArea();

});
