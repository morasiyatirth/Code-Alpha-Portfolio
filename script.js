window.addEventListener("scroll", revealElements);

function revealElements() {

    const cards = document.querySelectorAll(
        ".project-card, .skill, .about-card, .contact-card"
    );

    cards.forEach((card) => {

        const windowHeight = window.innerHeight;

        const revealTop = card.getBoundingClientRect().top;

        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

        }
    });
}

/* INITIAL ANIMATION STATE */

const animatedItems = document.querySelectorAll(
    ".project-card, .skill, .about-card, .contact-card"
);

animatedItems.forEach((item) => {

    item.style.opacity = "0";

    item.style.transform = "translateY(40px)";

    item.style.transition = "all 0.8s ease";
});

/* ACTIVE NAV LINK */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop;

        if (pageYOffset >= sectionTop - 200) {

            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href").includes(current)) {

            link.classList.add("active");
        }
    });
});

/* TYPING EFFECT */

const text = "Frontend Web Developer";

let index = 0;

const typingElement = document.querySelector(".hero h2");

typingElement.innerHTML = "";

function typeEffect() {

    if (index < text.length) {

        typingElement.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect, 100);
    }
}

typeEffect();

/* SMOOTH BUTTON HOVER EFFECT */

const buttons = document.querySelectorAll(
    ".btn-primary, .btn-secondary"
);

buttons.forEach((button) => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-5px) scale(1.03)";
    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0px) scale(1)";
    });
});