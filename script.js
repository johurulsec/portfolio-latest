const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const counterItems = document.querySelectorAll("[data-count]");
const yearNode = document.querySelector("#year");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    siteNav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const animateCounter = (node) => {
  const target = Number(node.dataset.count || 0);
  const duration = 1400;
  const start = performance.now();

  const frame = (time) => {
    const progress = Math.min((time - start) / duration, 1);
    node.textContent = Math.floor(progress * target).toString();
    if (progress < 1) {
      requestAnimationFrame(frame);
    }
  };

  requestAnimationFrame(frame);
};

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }
      animateCounter(entry.target);
      obs.unobserve(entry.target);
    });
  },
  { threshold: 0.5 }
);

counterItems.forEach((item) => observer.observe(item));

if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}
