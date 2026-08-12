// MOBILE NAVIGATION

// Get the menu button
const menuButton = document.getElementById("menuButton");

// Get the navigation menu
const navMenu = document.getElementById("navMenu");


// Open or close the menu when the button is clicked
menuButton.addEventListener("click", function () {

    navMenu.classList.toggle("show");

});


// Close the menu after selecting a navigation link
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("show");

    });

});


// APPOINTMENT FORM

const appointmentForm =
    document.getElementById("appointmentForm");

const formMessage =
    document.getElementById("formMessage");


appointmentForm.addEventListener("submit", function (event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Get the patient's name
    const name =
        document.getElementById("name").value;

    // Show a simple confirmation
    formMessage.textContent =
        "Thank you, " + name +
        ". Your request has been submitted.";

    // Clear the form
    appointmentForm.reset();

});


// CURRENT YEAR

document.getElementById("currentYear").textContent =
    new Date().getFullYear();