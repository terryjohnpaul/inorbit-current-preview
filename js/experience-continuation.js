const section = document.getElementById("more-experiences");
const frame = section.querySelector("iframe");
let connectedDocument;

function connectFrame() {
  const child = frame.contentWindow;
  const doc = frame.contentDocument;
  if (!doc?.body || doc.URL === "about:blank" || doc === connectedDocument) return;
  connectedDocument = doc;

  const controller = new AbortController();
  const listen = { signal: controller.signal };
  doc.documentElement.style.scrollbarWidth = "none";
  let childPosition = child.scrollY;
  let pendingFrame = 0;

  const sectionStart = () => window.scrollY + section.getBoundingClientRect().top;
  const maxChildScroll = () => Math.max(0, doc.scrollingElement.scrollHeight - child.innerHeight);

  const syncChild = () => {
    pendingFrame = 0;
    const target = Math.round(Math.min(maxChildScroll(), Math.max(0, window.scrollY - sectionStart())));
    if (Math.abs(child.scrollY - target) > 1) {
      childPosition = target;
      child.scrollTo({ top: target, behavior: "instant" });
    }
  };

  const scheduleSync = () => {
    if (!pendingFrame) pendingFrame = requestAnimationFrame(syncChild);
  };

  const measure = () => {
    section.style.minHeight = `${frame.clientHeight + maxChildScroll()}px`;
    scheduleSync();
  };

  const childScrolled = () => {
    const position = child.scrollY;
    if (Math.abs(position - childPosition) <= 1) return;
    childPosition = position;
    const bounds = section.getBoundingClientRect();
    if (bounds.top < window.innerHeight && bounds.bottom > 0) {
      window.scrollTo({ top: sectionStart() + position, behavior: "instant" });
    }
  };

  const editor = "input, textarea, select, [contenteditable=true]";
  const scrollRegion = "[data-lenis-prevent], dialog";

  doc.addEventListener("wheel", (event) => {
    if (event.ctrlKey || !event.deltaY || event.target.closest?.(scrollRegion)) return;
    event.preventDefault();
    event.stopPropagation();
    const forwarded = new WheelEvent("wheel", {
      deltaMode: event.deltaMode,
      deltaX: event.deltaX,
      deltaY: event.deltaY,
      cancelable: true,
    });
    // Let the homepage Lenis instance smooth the same input across the frame boundary.
    if (window.dispatchEvent(forwarded)) {
      const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? frame.clientHeight : 1;
      window.scrollBy({ top: event.deltaY * scale, behavior: "instant" });
    }
  }, { ...listen, capture: true, passive: false });

  let touchY;
  doc.addEventListener("touchstart", (event) => {
    touchY = event.touches.length === 1 && !event.target.closest?.(scrollRegion)
      ? event.touches[0].clientY
      : undefined;
  }, { ...listen, passive: true });
  doc.addEventListener("touchmove", (event) => {
    if (touchY === undefined || event.touches.length !== 1 || !event.cancelable) return;
    const current = event.touches[0].clientY;
    event.preventDefault();
    event.stopPropagation();
    window.scrollBy({ top: touchY - current, behavior: "instant" });
    touchY = current;
  }, { ...listen, capture: true, passive: false });

  child.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.target.closest?.(editor) || event.target.closest?.(scrollRegion)) return;
    const pageStep = frame.clientHeight * 0.9;
    const steps = { ArrowDown: 48, ArrowUp: -48, PageDown: pageStep, PageUp: -pageStep };
    const step = event.key === " " && !event.target.closest?.("button, a, summary")
      ? (event.shiftKey ? -pageStep : pageStep)
      : steps[event.key];
    if (step === undefined) return;
    event.preventDefault();
    window.scrollBy({ top: step, behavior: "instant" });
  }, listen);

  doc.addEventListener("click", (event) => {
    const anchor = event.target.closest?.("a[href]");
    if (!anchor) return;
    const href = new URL(anchor.href);
    if (anchor.getAttribute("href") === "/" && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
      event.preventDefault();
      event.stopPropagation();
      window.scrollTo({ top: 0, behavior: "instant" });
    } else if (href.origin !== location.origin && /^https?:$/.test(href.protocol) && (!anchor.target || anchor.target === "_self")) {
      anchor.target = "_blank";
      anchor.rel = "noopener";
    }
  }, { ...listen, capture: true });

  const observer = new ResizeObserver(measure);
  observer.observe(doc.body);
  observer.observe(frame);
  window.addEventListener("scroll", scheduleSync, { ...listen, passive: true });
  child.addEventListener("scroll", childScrolled, { ...listen, passive: true });
  child.addEventListener("pagehide", () => {
    controller.abort();
    observer.disconnect();
    cancelAnimationFrame(pendingFrame);
  }, { once: true });
  measure();
}

frame.addEventListener("load", connectFrame);
if (frame.contentDocument?.readyState === "complete") connectFrame();
