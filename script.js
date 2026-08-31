const header = document.querySelector(".header");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
const year = document.getElementById("year");

// Current year
year.textContent = new Date().getFullYear();

// Mobile menu
menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuBtn.textContent = nav.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.textContent = "☰";
  });
});

// Header on scroll
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 30);
});

// Reveal animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Subtle mouse glow
const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (e) => {
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

// Contact form — sends the message to your backend instead of opening an email app.
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const button = form.querySelector("button[type=submit]");

  if (!name || !email || !message) {
    note.textContent = "Please complete all fields.";
    return;
  }

  button.disabled = true;
  button.style.opacity = "0.65";
  note.textContent = "Sending message…";

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to send the message.");
    }

    note.textContent = "Message sent successfully. Thank you!";
    form.reset();
  } catch (error) {
    console.error(error);
    note.textContent = error.message || "Something went wrong. Please try again.";
  } finally {
    button.disabled = false;
    button.style.opacity = "1";
  }
});
