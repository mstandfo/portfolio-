const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`;
  observer.observe(element);
});

document.getElementById("year").textContent = new Date().getFullYear();

const heroArt = document.querySelector(".hero-art");
if (heroArt && window.matchMedia("(pointer: fine)").matches) {
  heroArt.addEventListener("mousemove", (event) => {
    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroArt.style.transform = `perspective(800px) rotateY(${x * 3}deg) rotateX(${y * -3}deg)`;
  });
  heroArt.addEventListener("mouseleave", () => {
    heroArt.style.transform = "none";
  });
}

const progress = document.querySelector(".scroll-progress");
const navWrap = document.querySelector(".nav-wrap");

function updateScrollEffects() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
  if (progress) progress.style.transform = `scaleX(${ratio})`;
  if (navWrap) navWrap.classList.toggle("scrolled", window.scrollY > 24);
}

window.addEventListener("scroll", updateScrollEffects, { passive: true });
updateScrollEffects();

if (window.matchMedia("(pointer: fine)").matches) {
  const cursor = document.querySelector(".cursor");
  window.addEventListener("mousemove", (event) => {
    if (!cursor) return;
    cursor.style.opacity = "1";
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });

  document.querySelectorAll("a, button, .project").forEach((element) => {
    element.addEventListener("mouseenter", () => cursor?.classList.add("is-active"));
    element.addEventListener("mouseleave", () => cursor?.classList.remove("is-active"));
  });
}
