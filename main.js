// Scroll Animation
const sections = document.querySelectorAll("section");

const revealSection = () => {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      sec.classList.add("visible");
      sec.style.opacity = "1";
      sec.style.transform = "translateY(0)";
    }
  });
};

window.addEventListener("scroll", revealSection);

document.addEventListener("DOMContentLoaded", () => {
  revealSection();
});

// Button  Effect
document.querySelectorAll(".btn, button").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.style.transform = "scale(0.9)";
    setTimeout(() => btn.style.transform = "scale(1)", 150);
  });
});


