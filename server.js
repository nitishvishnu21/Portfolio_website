
// Mobile Navigation

const menuIcon = document.getElementById("menuIcon");
const navbar = document.getElementById("navbar");

menuIcon.addEventListener("click", function() {
    navbar.classList.toggle("active");
});

// Close menu after clicking a navigation link

document.querySelectorAll("#navbar a").forEach(function(link) {

    link.addEventListener("click", function() {
        navbar.classList.remove("active");
    });

});


// Contact Form

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("formMessage").innerText =
        "Thank you for contacting me!";

    contactForm.reset();

});
