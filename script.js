// Mobile navigation, scroll reveals, copy-email button and footer year.
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  ".about-aside, .about-content, .stats-row, .timeline-item, .project-card, .skill-card, .learning-strip, .lab-card"
).forEach((element) => {
  element.classList.add("reveal-on-scroll");
  observer.observe(element);
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("copyEmail").addEventListener("click", async () => {
  const label = document.getElementById("copyLabel");
  const icon = document.getElementById("copyIcon");
  try {
    await navigator.clipboard.writeText("rajeshsundarjr10@gmail.com");
    label.textContent = "Copied email";
    icon.textContent = "✓";
  } catch {
    label.textContent = "rajeshsundarjr10@gmail.com";
    icon.textContent = "!";
  }
  window.setTimeout(() => {
    label.textContent = "Copy email";
    icon.textContent = "▢";
  }, 2200);
});
