const FRAME_COUNT = 119;
const FRAME_WIDTH = 1536;
const FRAME_HEIGHT = 864;
const FRAMES = new URL("../assets/images/camera-frames-hq/", import.meta.url);

function mountCamera() {
  const fallback = document.documentElement.classList.contains("inorbit-hero-fallback");
  const hero = document.querySelector(fallback ? ".hero-fallback" : "#vue-app .headerBlock");
  const visual = hero?.querySelector(".inorbit-hero-visual");
  const page = document.documentElement;
  if (!visual) return;
  let cameraTrigger;

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    const canvas = document.createElement("canvas");
    canvas.className = "inorbit-camera-frame";
    canvas.width = FRAME_WIDTH;
    canvas.height = FRAME_HEIGHT;
    canvas.setAttribute("aria-hidden", "true");
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;

    visual.append(canvas);
    hero.classList.add("inorbit-camera-scrub");

    const images = new Map();
    const desktop = matchMedia("(min-width: 1024px)");
    let cameraDistance = 1;
    let dividerDistance = 0;
    let desired = 1;
    let displayed = 0;
    let blend = 0;

    function paint() {
      const image = images.get(desired);
      if (image?.complete && image.naturalWidth && displayed !== desired) {
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        displayed = desired;
        canvas.dataset.frame = String(displayed);
      }
      canvas.style.opacity = displayed ? String(blend) : "0";
    }

    function load(index, priority = "auto") {
      if (index < 1 || index > FRAME_COUNT || images.has(index)) return;
      const image = new Image();
      image.decoding = "async";
      image.fetchPriority = priority;
      images.set(index, image);
      image.onload = () => {
        if (index === desired && images.get(index) === image) paint();
      };
      image.onerror = () => {
        if (images.get(index) === image) images.delete(index);
      };
      const filename = `frame-${String(index).padStart(3, "0")}.webp`;
      image.src = new URL(filename, FRAMES).href;
    }

    function sync(progress) {
      const distance = progress * (cameraDistance + dividerDistance);
      const cameraProgress = Math.min(1, distance / cameraDistance);
      // The first part of the scroll holds the original image.
      const movement = gsap.utils.clamp(0, 1, (cameraProgress - 0.10) / 0.84);
      desired = 1 + Math.round(movement * (FRAME_COUNT - 1));
      blend = gsap.utils.clamp(0, 1, movement / 0.075);
      const copyVisibility = 1 - gsap.utils.clamp(0, 1, (cameraProgress - 0.16) / 0.22);
      hero.style.setProperty("--camera-copy-opacity", copyVisibility);
      hero.style.setProperty("--camera-scrim-opacity", 0.28 + copyVisibility * 0.72);

      // Hold the final camera frame while the divider stretches up and widens.
      const dividerProgress = dividerDistance
        ? gsap.utils.clamp(0, 1, (distance - cameraDistance) / dividerDistance)
        : 0;
      const eased = dividerProgress * dividerProgress * (3 - 2 * dividerProgress);
      const stretch = dividerProgress * 0.38 + eased * 0.62;
      visual.style.setProperty("--divider-centre", `${221 - stretch * 176}%`);
      visual.style.setProperty("--divider-width", `${64 + stretch * 22}%`);
      const base = gsap.utils.clamp(0, 1, (dividerProgress - 0.34) / 0.40);
      visual.style.setProperty("--divider-base", `${base * 100}%`);
      const navFade = gsap.utils.clamp(0, 1, (dividerProgress - 0.72) / 0.25);
      page.style.setProperty("--divider-nav-opacity", String(1 - navFade));
      page.classList.toggle("divider-white", navFade === 1);

      load(desired, "high");
      for (let distance = 1; distance <= 4; distance += 1) {
        load(desired + distance, "low");
        load(desired - distance, "low");
      }
      for (const index of images.keys()) {
        if (index !== 1 && index !== FRAME_COUNT && Math.abs(index - desired) > 8) {
          images.delete(index);
        }
      }
      paint();
    }

    load(FRAME_COUNT, "low");
    cameraTrigger = ScrollTrigger.create({
      trigger: hero,
      pin: true,
      pinSpacing: true,
      start: "top top",
      end: () => {
        const height = hero.offsetHeight;
        cameraDistance = Math.round(height * 1.15);
        dividerDistance = desktop.matches ? Math.round(height * 0.56) : 0;
        return `+=${cameraDistance + dividerDistance}`;
      },
      invalidateOnRefresh: true,
      refreshPriority: 10,
      onUpdate: ({ progress }) => sync(progress),
      onRefresh: ({ progress }) => sync(progress),
    });
    sync(cameraTrigger.progress);

    return () => {
      canvas.remove();
      hero.classList.remove("inorbit-camera-scrub");
      hero.style.removeProperty("--camera-copy-opacity");
      hero.style.removeProperty("--camera-scrim-opacity");
      visual.style.removeProperty("--divider-centre");
      visual.style.removeProperty("--divider-width");
      visual.style.removeProperty("--divider-base");
      page.style.removeProperty("--divider-nav-opacity");
      page.classList.remove("divider-white");
      images.clear();
    };
  });

  gsap.matchMedia().add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    if (!cameraTrigger) return;
    const experience = document.getElementById("root");
    experience.setAttribute("data-divider-sequence", "");
    const reveal = ({ progress }) => {
      const ease = progress * progress * (3 - 2 * progress);
      experience.style.setProperty("--divider-entrance", String(ease));
      experience.toggleAttribute("data-divider-reveal", progress < 1);
      experience.toggleAttribute("data-divider-pending", progress === 0);
    };
    const entrance = ScrollTrigger.create({
      trigger: experience,
      start: () => cameraTrigger.end,
      end: () => cameraTrigger.end + Math.min(180, innerHeight * 0.21),
      invalidateOnRefresh: true,
      onUpdate: reveal,
      onRefresh: reveal,
    });
    reveal(entrance);

    return () => {
      experience.style.removeProperty("--divider-entrance");
      experience.removeAttribute("data-divider-reveal");
      experience.removeAttribute("data-divider-pending");
      experience.removeAttribute("data-divider-sequence");
    };
  });
}

const ready = () => document.documentElement.matches(".inorbit-hero-ready, .inorbit-hero-fallback");
if (ready()) {
  mountCamera();
} else {
  const observer = new MutationObserver(() => {
    if (!ready()) return;
    observer.disconnect();
    mountCamera();
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
}
