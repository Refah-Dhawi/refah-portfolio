// ==============================
// Mobile Menu
// ==============================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});


// ==============================
// Close menu after clicking link
// ==============================

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});


// ==============================
// Sticky Header
// ==============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.padding = "15px 10%";
        header.style.boxShadow = "0 10px 25px rgba(0,0,0,.08)";

    } else {

        header.style.padding = "20px 10%";
        header.style.boxShadow = "0 4px 20px rgba(0,0,0,.05)";

    }

});


// ==============================
// Active Navigation Link
// ==============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ==============================
// Scroll Reveal Animation
// ==============================

const hiddenElements = document.querySelectorAll(
    ".section-title,.skill-card,.project-card,.achievement-card,.certificate-card,.leadership-card,.contact-card,.research-card,.timeline-item"
);

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.15

});

hiddenElements.forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});
