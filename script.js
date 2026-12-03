/*
  Anchal Tiwari Portfolio - JavaScript
  Save this file as: script.js
*/

// 1. Add your real contact/profile links here.
const CONFIG = {
  email: "your-email@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-profile/",
  otherLink: "",
  skillSphereGithub: "",
  skillSphereDemo: ""
};

// 2. Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navigation.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.textContent = "☰";
    });
  });
}

// 3. Update links from CONFIG
function updateLink(id, url, fallback) {
  const link = document.getElementById(id);

  if (!link) return;

  link.href = url || fallback || "#";

  if (!url) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
    });
  }
}

updateLink(
  "emailLink",
  CONFIG.email ? "mailto:" + CONFIG.email : "",
  "#"
);

updateLink("githubLink", CONFIG.github, "#");
updateLink("linkedinLink", CONFIG.linkedin, "#");
updateLink("otherLink", CONFIG.otherLink, "#");

updateLink("skillSphereGithub", CONFIG.skillSphereGithub, "#");
updateLink("skillSphereDemo", CONFIG.skillSphereDemo, "#");

// 4. Automatically show current year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// 5. Contact form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const senderEmail = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const note = document.getElementById("formNote");

    if (message.length < 10) {
      if (note) {
        note.textContent =
          "Please write a message with at least 10 characters.";
      }
      return;
    }

    if (
      !CONFIG.email ||
      CONFIG.email === "your-email@example.com"
    ) {
      if (note) {
        note.textContent =
          "Please add your real email address in the CONFIG section at the top of script.js.";
      }
      return;
    }

    const body =
      "Name: " + name +
      "\nEmail: " + senderEmail +
      "\n\n" + message;

    const mailtoURL =
      "mailto:" + CONFIG.email +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    if (note) {
      note.textContent =
        "Your email application should open. Review the message there and press Send.";
    }

    window.location.href = mailtoURL;

  });
}