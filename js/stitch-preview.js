import { a as asModule } from "./chunk-BEqpzyXh.js";
import { n as getReact, t as getJSX } from "./jsx-runtime-B4RpOl0S.js";
import { GuildOrbit, SpiralDeck } from "./HomePage-SelUD7Yz.js?v=spiral-illustrations-1";
import { AskInorbit } from "./ask-inorbit.js?v=prompt-bar-1";
import { guildCards, smooth, transferProgress, transferStart } from "./orbit-bridge.js?v=spiral-illustrations-1";

const { useEffect, useRef, useState } = asModule(getReact(), 1);
const { jsx, jsxs } = getJSX();
const deckSettings = { radius: 3, cardScale: 0.5, auto: false, mouseTilt: 0, magnet: 0 };
const finaleLines = ["Find a store.", "Grab a bite.", "Catch a film.", "See events."];
const introReadEnd = .19;
const planRevealEnd = .41;
const spiralScrollFraction = .56;
const showVisitFeatures = false;

function ExperienceFinale({ staticView }) {
  return jsxs("section", {
    className: "orbit-bridge__finale",
    inert: !staticView,
    children: [
      jsx("h2", {
        className: "orbit-bridge__finale-title",
        children: finaleLines.map((line, index) => jsx("span", {
          style: { "--line-index": index },
          children: line,
        }, line)),
      }),
      jsx("p", {
        className: "orbit-bridge__finale-copy",
        children: "Ask for ideas based on what you’re in the mood for. Try “coffee and dessert” or “a family afternoon.”",
      }),
    ],
  });
}

export function StitchPreview() {
  const track = useRef(null);
  const stage = useRef(null);
  const visitTransition = useRef(null);
  const promptDock = useRef(null);
  const focusPlanner = useRef(false);
  const bridge = useRef({ progress: 0, stage: null, layoutVersion: 0 });
  const [reduced, setReduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [fallback, setFallback] = useState(false);
  const [continuationReached, setContinuationReached] = useState(false);
  const staticView = reduced || fallback;

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const motionChanged = () => setReduced(media.matches);
    media.addEventListener("change", motionChanged);
    return () => media.removeEventListener("change", motionChanged);
  }, []);

  useEffect(() => {
    const dock = promptDock.current;
    const viewport = window.visualViewport;
    const continuation = document.getElementById("more-experiences");
    const updateContinuation = () => {
      setContinuationReached(continuation.getBoundingClientRect().top < window.innerHeight - 4);
    };
    const observer = new IntersectionObserver(updateContinuation, { rootMargin: "0px 0px -4px" });
    observer.observe(continuation);
    addEventListener("scroll", updateContinuation, { passive: true });
    addEventListener("resize", updateContinuation);
    updateContinuation();
    const fitViewport = () => {
      const focused = dock.contains(document.activeElement);
      const inset = focused
        ? Math.max(0, window.innerHeight - viewport.height - Math.max(0, viewport.offsetTop))
        : 0;
      dock.style.setProperty("--keyboard-inset", `${inset}px`);
    };
    if (viewport) {
      fitViewport();
      viewport.addEventListener("resize", fitViewport);
      viewport.addEventListener("scroll", fitViewport);
    }
    return () => {
      observer.disconnect();
      removeEventListener("scroll", updateContinuation);
      removeEventListener("resize", updateContinuation);
      viewport?.removeEventListener("resize", fitViewport);
      viewport?.removeEventListener("scroll", fitViewport);
    };
  }, []);

  useEffect(() => {
    if (staticView) return;
    const root = track.current;
    const panel = stage.current;
    const finalePanel = panel.querySelector(".orbit-bridge__finale");
    const planPanel = panel.querySelector(".orbit-bridge__plan");
    const intro = panel.querySelector(".orbit-bridge__intro");
    bridge.current.stage = panel;
    bridge.current.onFallback = () => setFallback(true);
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = panel.offsetHeight;
      const spiralDistance = height * spiralScrollFraction;
      const distance = root.offsetHeight - height * 2 - spiralDistance;
      const scroll = -root.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1, scroll / Math.max(1, distance)));
      const spiralTravel = Math.max(0, Math.min(1, (scroll - distance) / spiralDistance));
      const finale = Math.max(0, Math.min(1, (scroll - distance - spiralDistance) / Math.max(1, height)));
      bridge.current.progress = progress;
      bridge.current.spiralTravel = spiralTravel;
      bridge.current.finale = finale;
      const blend = transferProgress(progress);
      const morph = smooth((progress - introReadEnd) / (planRevealEnd - introReadEnd));
      panel.style.setProperty("--copy-progress", String(morph));
      panel.style.setProperty("--card-name-opacity", String(smooth((transferStart - progress) / .045)));
      panel.style.setProperty("--backdrop-mix", `${smooth((blend - 0.08) / 0.72) * 100}%`);
      panel.style.setProperty("--heading-opacity", String(1 - smooth((blend - .015) / .38)));
      panel.style.setProperty("--hint-opacity", String(1 - smooth(progress / introReadEnd)));
      panel.dataset.progress = progress.toFixed(4);
      panel.dataset.spiralTravel = spiralTravel.toFixed(4);
      panel.dataset.finaleProgress = finale.toFixed(4);
      panel.style.setProperty("--finale-progress", String(finale));
      finalePanel.inert = finale < .83;
      planPanel.inert = morph < .97 || progress >= transferStart;
      intro.inert = morph >= .5;
      if (focusPlanner.current && finale >= .998) {
        focusPlanner.current = false;
        promptDock.current.querySelector("input")?.focus({ preventScroll: true });
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    const resize = () => { bridge.current.layoutVersion++; schedule(); };
    addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", resize);
      bridge.current.onFallback = null;
    };
  }, [staticView]);

  useEffect(() => {
    const dock = promptDock.current;
    const backdrop = staticView ? track.current : stage.current;
    const viewport = window.visualViewport;
    let frame = 0;
    const updateTheme = () => {
      frame = 0;
      const form = dock.querySelector("form");
      if (!form || dock.hidden) return;
      const bounds = form.getBoundingClientRect();
      const center = (bounds.top + bounds.bottom) / 2;
      const section = backdrop.getBoundingClientRect();
      const overExperience = center >= section.top && center < section.bottom;
      const mix = Number.parseFloat(backdrop.style.getPropertyValue("--backdrop-mix"));
      const seam = visitTransition.current?.getBoundingClientRect();
      const overDarkFade = seam && center >= seam.top && center < seam.top + seam.height * .39;
      const theme = overDarkFade || (overExperience && (staticView || mix >= 50)) ? "dark" : "light";
      if (dock.dataset.theme !== theme) dock.dataset.theme = theme;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(updateTheme);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(backdrop);
    observer.observe(dock);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    viewport?.addEventListener("scroll", schedule);
    viewport?.addEventListener("resize", schedule);
    updateTheme();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      viewport?.removeEventListener("scroll", schedule);
      viewport?.removeEventListener("resize", schedule);
    };
  }, [staticView]);

  function openPlanner() {
    const root = track.current;
    const top = window.scrollY + root.getBoundingClientRect().top + root.offsetHeight - stage.current.offsetHeight;
    focusPlanner.current = true;
    if (document.dispatchEvent(new CustomEvent("inorbit:scroll", { detail: top, cancelable: true }))) {
      window.scrollTo({ top, behavior: "smooth" });
    }
  }

  return jsxs("div", {
    className: "orbit-page",
    children: [
      jsxs("main", {
        ref: track,
        className: `orbit-track${staticView ? " orbit-track--static" : ""}`,
        style: { "--spiral-extra-distance": `${spiralScrollFraction * 100}svh` },
        children: [
          jsxs("div", {
            ref: stage,
            className: "orbit-bridge",
            children: [
              jsx(GuildOrbit, { orbitBridge: bridge, onPlan: staticView ? undefined : openPlanner }),
              staticView
                ? jsx("div", {
                    className: "orbit-bridge__static-cards",
                    children: guildCards.map(({ art, label }) => jsx("img", {
                      src: art, alt: label, width: 512, height: 512,
                    }, art)),
                  })
                : jsx("div", {
                    className: "orbit-bridge__spiral",
                    children: jsx(SpiralDeck, { embedded: true, cfg: deckSettings, orbitBridge: bridge }),
                  }),
              !staticView && jsx("p", { className: "orbit-bridge__hint", children: "Scroll to explore" }),
              !staticView && jsx(ExperienceFinale, { staticView: false }),
            ],
          }),
          staticView && jsx(ExperienceFinale, { staticView: true }),
        ],
      }),
      showVisitFeatures && jsx("div", {
        ref: visitTransition,
        className: "orbit-visit-transition",
        "aria-hidden": true,
      }),
      showVisitFeatures && jsx("inorbit-visit-features", {}),
      jsx("div", {
        ref: promptDock,
        className: "orbit-bridge__ask",
        "data-lenis-prevent": "",
        inert: continuationReached,
        hidden: continuationReached,
        children: jsx(AskInorbit, { prompt: "Ask in Orbit", iconControls: true, docked: true }),
      }),
    ],
  });
}
