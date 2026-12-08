const experience = document.getElementById("root");
const page = document.documentElement;
let frame = 0;

function updateSection() {
  frame = 0;
  const boundary = experience.getBoundingClientRect().top;
  const top = experience.querySelector(".orbit-track")?.getBoundingClientRect().top ?? boundary;
  const ready = page.classList.contains("inorbit-hero-ready") || page.classList.contains("inorbit-hero-fallback");
  page.classList.toggle("inorbit-experiences-entering", ready && top <= innerHeight * .3);
  page.classList.toggle("inorbit-experiences-active", ready && top <= 0);
}

function scheduleUpdate() {
  if (!frame) frame = requestAnimationFrame(updateSection);
}

addEventListener("scroll", scheduleUpdate, { passive: true });
addEventListener("resize", scheduleUpdate);
new ResizeObserver(scheduleUpdate).observe(experience);
new MutationObserver((_, observer) => {
  if (!page.classList.contains("inorbit-hero-ready") && !page.classList.contains("inorbit-hero-fallback")) return;
  observer.disconnect();
  scheduleUpdate();
}).observe(page, { attributes: true, attributeFilter: ["class"] });
scheduleUpdate();

if (new URLSearchParams(location.search).get("preview") === "hero") {
  const reset = () => window.scrollTo({ top: 0, behavior: "instant" });
  history.scrollRestoration = "manual";
  reset();
  if (!page.matches(".inorbit-hero-ready, .inorbit-hero-fallback")) {
    new MutationObserver((_, observer) => {
      if (page.matches(".inorbit-hero-ready, .inorbit-hero-fallback")) {
        observer.disconnect();
        reset();
      }
    }).observe(page, { attributes: true, attributeFilter: ["class"] });
  }
}
