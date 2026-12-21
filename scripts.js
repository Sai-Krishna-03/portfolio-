
/* =====================================
   1. MOBILE NAVIGATION MENU
===================================== */

// Get menu button and navigation bar
const menuButton = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

// Open and close mobile menu
menuButton.addEventListener("click", function () {

    navbar.classList.toggle("show");

    // Change menu icon
    if (navbar.classList.contains("show")) {
        menuButton.textContent = "✕";
    } else {
        menuButton.textContent = "☰";
    }

});


// Close menu after clicking a navigation link
const navigationLinks = document.querySelectorAll(".nav-link");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("show");

        menuButton.textContent = "☰";

    });

});


/* =====================================
   2. ACTIVE NAVIGATION HIGHLIGHT
===================================== */

// Get all website sections
const sections = document.querySelectorAll("main section");

// Check which section is currently visible
window.addEventListener("scroll", function () {

    let currentSection = "home";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });


    // Highlight the matching navigation link
    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});


/* =====================================
   3. CURRENT YEAR IN FOOTER
===================================== */

// Automatically update the copyright year
const footerText = document.querySelector(".footer p");

footerText.textContent =
    "© " + new Date().getFullYear() +
    " D. Sai Krishna. All Rights Reserved.";
