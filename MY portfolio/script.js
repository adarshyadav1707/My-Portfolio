/* Select the menu button and navigation links */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

/* Open and close mobile navigation menu */

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }

});

/* Close menu after clicking any navigation link */

document.querySelectorAll("#navLinks a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";

    });

});