// ================= MENU TOGGLE =================

const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

if (menuIcon && navLinks) {
    menuIcon.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });
}


// ================= CLOSE MOBILE MENU =================

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
    });
});


// ================= ACTIVE NAVIGATION =================

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// ================= BACK TO TOP =================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 500) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});


// ================= SMOOTH SCROLL =================

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// ================= CONTACT FORM =================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const nameInput = contactForm.querySelector(
            'input[placeholder="Your Name"]'
        );

        const emailInput = contactForm.querySelector(
            'input[placeholder="Your Email"]'
        );

        const subjectInput = contactForm.querySelector(
            'input[placeholder="Subject"]'
        );

        const messageInput = contactForm.querySelector(
            "textarea"
        );

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();

        if (!name || !email || !subject || !message) {
            alert("Please fill in all the fields.");
            return;
        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        const myEmail = "pnivetha25@jnn.edu.in";

        const mailSubject =
            encodeURIComponent(
                subject + " - Portfolio Contact"
            );

        const mailBody =
            encodeURIComponent(
                "Hello Nivetha,\n\n" +
                "Name: " + name + "\n" +
                "Email: " + email + "\n\n" +
                "Message:\n" +
                message
            );

        const mailtoLink =
            "mailto:" +
            myEmail +
            "?subject=" +
            mailSubject +
            "&body=" +
            mailBody;

        window.location.href = mailtoLink;

        contactForm.reset();

    });

}


// ================= EXTERNAL LINKS =================

const socialLinks = document.querySelectorAll(
    '.social-links a, .footer-social a, .contact-item a, .project-btn'
);

socialLinks.forEach(function (link) {

    const href = link.getAttribute("href");

    if (
        href &&
        href.startsWith("http") &&
        !href.includes("yourmail@example.com")
    ) {
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
    }

});


// ================= EMAIL LINKS =================

const emailLinks = document.querySelectorAll(
    'a[href^="mailto:"]'
);

emailLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        this.setAttribute(
            "href",
            "mailto:pnivetha25@jnn.edu.in"
        );

    });

});


// ================= LINKEDIN LINKS =================

const linkedinURL =
    "https://www.linkedin.com/in/nivetha-p-a7b886396/";

const linkedinLinks = document.querySelectorAll(
    '.social-links a[href="#"], .footer-social a[href="#"], .contact-item a[href="#"]'
);

linkedinLinks.forEach(function (link) {

    const icon = link.querySelector(
        ".fa-linkedin-in, .fa-linkedin"
    );

    if (icon) {

        link.setAttribute(
            "href",
            linkedinURL
        );

        link.setAttribute(
            "target",
            "_blank"
        );

        link.setAttribute(
            "rel",
            "noopener noreferrer"
        );

    }

});


// ================= GITHUB =================

const githubURL =
    "https://github.com/Nivetha20052008";

document.querySelectorAll(
    '.social-links a, .footer-social a, .contact-item a'
).forEach(function (link) {

    const githubIcon = link.querySelector(
        ".fa-github"
    );

    if (githubIcon) {

        link.setAttribute(
            "href",
            githubURL
        );

        link.setAttribute(
            "target",
            "_blank"
        );

        link.setAttribute(
            "rel",
            "noopener noreferrer"
        );

    }

});


// ================= PREVENT BROKEN # LINKS =================

document.querySelectorAll('a[href="#"]').forEach(function (link) {

    const icon = link.querySelector("i");

    const isLinkedIn =
        icon &&
        (
            icon.classList.contains("fa-linkedin") ||
            icon.classList.contains("fa-linkedin-in")
        );

    const isGitHub =
        icon &&
        icon.classList.contains("fa-github");

    if (!isLinkedIn && !isGitHub) {

        link.addEventListener("click", function (event) {
            event.preventDefault();
        });

    }

});


// ================= PAGE LOAD =================

window.addEventListener("load", function () {

    if (window.location.hash) {

        const target =
            document.querySelector(window.location.hash);

        if (target) {

            setTimeout(function () {

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }, 100);

        }

    }

});