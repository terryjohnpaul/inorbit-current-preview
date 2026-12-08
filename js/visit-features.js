const template = `
  <div class="visit-features__stage">
    <header class="visit-features__bar">
      <h2>Make the most of your visit</h2>
      <nav aria-label="Visit features" hidden>
        <button type="button" data-previous aria-label="Previous feature">←</button>
        <button type="button" data-stop="0" aria-label="See what’s on">1</button>
        <button type="button" data-stop="1" aria-label="Make a plan together">2</button>
        <button type="button" data-stop="2" aria-label="Find your way inside">3</button>
        <button type="button" data-stop="3" aria-label="Inorbit Rewards">4</button>
        <button type="button" data-next aria-label="Next feature">→</button>
      </nav>
    </header>
    <div class="visit-features__track">
      <section class="visit-feature visit-feature--events" aria-labelledby="visit-events">
        <div class="visit-feature__copy">
          <h3 id="visit-events">See what’s on.</h3>
          <p>Find pop-ups, workshops, and events for the day you’re visiting.</p>
        </div>
        <div class="visit-widget" data-lenis-prevent>
          <div class="visit-widget__tabs" role="group" aria-label="When are you visiting?">
            <button type="button" data-events="today" aria-pressed="true">Today</button>
            <button type="button" data-events="weekend" aria-pressed="false">This weekend</button>
          </div>
          <p class="visit-widget__note">Sample events</p>
          <ul class="visit-widget__list" data-event-list aria-live="polite"></ul>
          <a href="https://www.inorbit.in/" target="_blank" rel="noopener">Check Inorbit for live events</a>
        </div>
      </section>
      <section class="visit-feature visit-feature--plan" aria-labelledby="visit-plan">
        <div class="visit-feature__copy">
          <h3 id="visit-plan">Make a plan together.</h3>
          <p>Pick a few things to do and share the plan with the people coming with you.</p>
        </div>
        <button class="visit-widget__action visit-feature__action" type="button" data-visit-tool="visit-plan-tool" aria-haspopup="dialog">Open trip planner</button>
      </section>
      <section class="visit-feature visit-feature--map" aria-labelledby="visit-map">
        <div class="visit-feature__copy">
          <h3 id="visit-map">Find your way inside.</h3>
          <p>See which floor to go to and how to get there from your entrance.</p>
        </div>
        <button class="visit-widget__action visit-feature__action" type="button" data-visit-tool="visit-map-tool" aria-haspopup="dialog">Choose a route</button>
      </section>
      <section class="visit-feature visit-feature--rewards" aria-labelledby="visit-rewards">
        <div class="visit-feature__copy">
          <h3 id="visit-rewards">See your Inorbit Rewards.</h3>
          <p>Check your points and see what you can use them for on your next visit.</p>
        </div>
        <div class="visit-widget visit-widget--rewards">
          <img src="images/guild/events.webp" alt="" width="512" height="512">
          <div>
            <p>Sign in to see your points and available rewards.</p>
            <a class="visit-widget__action" href="https://inrewards.inorbit.in/" target="_blank" rel="noopener">Open Inorbit Rewards ↗</a>
          </div>
        </div>
      </section>
    </div>
  </div>
  <dialog class="visit-feature-dialog" id="visit-plan-tool" aria-labelledby="visit-plan-tool-title" data-lenis-prevent>
    <header class="visit-feature-dialog__header">
      <h4 id="visit-plan-tool-title">Make a plan together</h4>
      <form method="dialog"><button type="submit" autofocus>Close</button></form>
    </header>
    <div class="visit-widget" data-lenis-prevent>
      <div class="visit-widget__tabs" role="group" aria-label="Ideas to add">
        <button type="button" data-idea="Lunch" aria-pressed="false">Lunch</button>
        <button type="button" data-idea="Arcade" aria-pressed="false">Arcade</button>
        <button type="button" data-idea="Movie" aria-pressed="false">Movie</button>
      </div>
      <form class="visit-widget__form" data-add-idea>
        <label class="visit-features__sr" for="visit-add-idea">Add your own idea</label>
        <input id="visit-add-idea" placeholder="Add your own idea" maxlength="60" required>
        <button type="submit">Add</button>
      </form>
      <ul class="visit-widget__list" data-plan-list data-lenis-prevent aria-label="Your plan"></ul>
      <button class="visit-widget__action" type="button" data-share disabled>Share your plan</button>
      <label class="visit-features__sr" for="visit-share-link">Link to share</label>
      <input id="visit-share-link" data-share-link readonly hidden>
      <p class="visit-widget__note" data-plan-status role="status"></p>
    </div>
  </dialog>
  <dialog class="visit-feature-dialog" id="visit-map-tool" aria-labelledby="visit-map-tool-title" data-lenis-prevent>
    <header class="visit-feature-dialog__header">
      <h4 id="visit-map-tool-title">Find your way inside</h4>
      <form method="dialog"><button type="submit" autofocus>Close</button></form>
    </header>
    <div class="visit-widget" data-lenis-prevent>
      <p class="visit-widget__note">Sample map · for illustration only</p>
      <div class="visit-widget__form">
        <label>From <select data-entrance aria-label="Choose an entrance"><option>Entrance A</option><option>Entrance B</option></select></label>
        <label>To <select data-destination aria-label="Choose a destination"><option>Cinema</option><option>Food court</option><option>Parking</option></select></label>
      </div>
      <label class="visit-widget__check"><input type="checkbox" data-step-free> Show a step-free route</label>
      <div class="visit-widget__map" aria-hidden="true">
        <i class="visit-widget__map-leg"></i><i class="visit-widget__map-leg"></i>
        <span data-map-node="Entrance A">Entrance A</span><span data-map-node="Entrance B">Entrance B</span>
        <span data-map-node="Lift">Lift</span><span data-map-node="Escalator">Escalator</span>
        <span data-map-node="Cinema">Cinema</span><span data-map-node="Food court">Food court</span>
        <span data-map-node="Parking">Parking</span>
      </div>
      <p class="visit-widget__route" data-route aria-live="polite"></p>
    </div>
  </dialog>
`;

const eventExamples = {
  today: [["Paper craft workshop", "3:00 pm · Main atrium"], ["Acoustic set", "6:00 pm · Dining area"]],
  weekend: [["Kids’ art workshop", "Saturday, 11:00 am · Main atrium"], ["Local makers’ pop-up", "Sunday, 12:00 pm · Pop-up space"]],
};
const floors = { "Cinema": "Level 2", "Food court": "Level 1", "Parking": "Basement 1" };
const smooth = n => {
  const t = Math.max(0, Math.min(1, n));
  return t * t * (3 - 2 * t);
};
const firstPanelHold = .5;
const stopLength = .78;
const travel = firstPanelHold + stopLength * 3;
const slideWindows = [[.5, 1.16], [1.39, 1.96], [2.17, 2.75]];

function readSharedPlan() {
  try {
    const value = new URLSearchParams(location.hash.slice(1)).get("inorbit-plan");
    const items = value && JSON.parse(value);
    return Array.isArray(items) ? items.filter(item => typeof item === "string" && item.trim()).map(item => item.slice(0, 60)).slice(0, 6) : [];
  } catch { return []; }
}

class InorbitVisitFeatures extends HTMLElement {
  connectedCallback() {
    if (this.childElementCount) return;
    this.innerHTML = template;
    this.controller = new AbortController();
    const { signal } = this.controller;
    this.stage = this.querySelector(".visit-features__stage");
    this.track = this.querySelector(".visit-features__track");
    this.panels = Array.from(this.querySelectorAll(".visit-feature"));
    this.buttons = Array.from(this.querySelectorAll("[data-stop]"));
    this.previous = this.querySelector("[data-previous]");
    this.next = this.querySelector("[data-next]");
    this.motion = matchMedia("(prefers-reduced-motion: no-preference)");
    this.readingPlan = readSharedPlan();
    this.initEvents(signal);
    this.initPlan(signal);
    this.initMap(signal);
    this.querySelectorAll("[data-visit-tool]").forEach(button => {
      button.addEventListener("click", () => this.querySelector(`#${button.dataset.visitTool}`).showModal(), { signal });
    });
    this.buttons.forEach((button, index) => button.addEventListener("click", () => this.goTo(index), { signal }));
    this.previous.addEventListener("click", () => this.goTo(Math.max(0, this.active - 1)), { signal });
    this.next.addEventListener("click", () => this.goTo(Math.min(3, this.active + 1)), { signal });
    const resize = () => this.update();
    addEventListener("scroll", resize, { passive: true, signal });
    addEventListener("resize", resize, { signal });
    this.motion.addEventListener("change", resize, { signal });
    this.update();
    if (this.readingPlan.length) this.openSharedPlan();
  }

  disconnectedCallback() {
    this.controller?.abort();
    this.readyObserver?.disconnect();
    this.mapObserver?.disconnect();
    this.stopScrub();
    cancelAnimationFrame(this.frame);
    this.replaceChildren();
  }

  update() {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      const enabled = this.motion.matches;
      this.toggleAttribute("data-horizontal", enabled);
      const nav = this.querySelector(".visit-features__bar nav");
      nav.hidden = !enabled;
      if (!enabled) {
        this.stopScrub();
        this.active = null;
        this.panels.forEach(panel => { panel.inert = false; });
        this.track.style.removeProperty("transform");
        return;
      }
      const height = this.stage.clientHeight;
      const width = this.stage.clientWidth;
      if (width !== this.width || height !== this.height) {
        this.width = width;
        this.height = height;
        this.style.setProperty("--visit-travel", `${height * travel}px`);
        this.style.setProperty("--visit-width", `${width}px`);
        this.scrub?.scrollTrigger.refresh();
      }
      this.startScrub();
      const progress = this.scrub
        ? this.playhead.progress * travel
        : Math.max(0, -this.getBoundingClientRect().top / Math.max(height, 1));
      this.renderSlides(progress);
    });
  }

  startScrub() {
    if (this.scrub || !window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    this.ease = gsap.parseEase("power2.inOut");
    this.playhead = { progress: 0 };
    this.scrub = gsap.to(this.playhead, {
      progress: 1,
      ease: "none",
      onUpdate: () => this.renderSlides(this.playhead.progress * travel),
      scrollTrigger: {
        trigger: this,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });
  }

  stopScrub() {
    this.scrub?.scrollTrigger.kill();
    this.scrub?.kill();
    this.scrub = null;
  }

  renderSlides(progress) {
    const ease = this.ease ?? smooth;
    const offset = slideWindows.reduce((sum, [start, end]) =>
      sum + ease(Math.min(1, Math.max(0, (progress - start) / (end - start)))), 0);
    this.track.style.transform = `translate3d(${-offset * this.width}px, 0, 0)`;
    const active = Math.round(offset);
    if (active !== this.active) {
      this.active = active;
      this.panels.forEach((panel, index) => { panel.inert = index !== active; });
      this.buttons.forEach((button, index) => {
        if (index === active) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
      this.previous.disabled = active === 0;
      this.next.disabled = active === 3;
    }
  }

  goTo(index, immediate = false) {
    if (!this.motion.matches) {
      this.panels[index].scrollIntoView({ behavior: "instant" });
      return;
    }
    const top = scrollY + this.getBoundingClientRect().top
      + this.stage.clientHeight * (firstPanelHold + stopLength * index);
    if (immediate) window.scrollTo({ top, behavior: "instant" });
    else if (document.dispatchEvent(new CustomEvent("inorbit:scroll", { detail: top, cancelable: true }))) {
      window.scrollTo({ top, behavior: "smooth" });
    }
  }

  openSharedPlan() {
    const page = document.documentElement;
    const go = () => {
      if (![ "inorbit-hero-ready", "inorbit-hero-fallback" ].some(name => page.classList.contains(name))) return;
      this.readyObserver?.disconnect();
      requestAnimationFrame(() => {
        if (!this.isConnected) return;
        this.goTo(1, true);
        const planner = this.querySelector("#visit-plan-tool");
        if (!planner.open) planner.showModal();
      });
    };
    this.readyObserver = new MutationObserver(go);
    this.readyObserver.observe(page, { attributeFilter: ["class"] });
    go();
  }

  initEvents(signal) {
    const list = this.querySelector("[data-event-list]");
    const buttons = Array.from(this.querySelectorAll("[data-events]"));
    const show = name => {
      list.replaceChildren(...eventExamples[name].map(([title, time]) => {
        const row = document.createElement("li");
        const heading = document.createElement("strong");
        const info = document.createElement("span");
        heading.textContent = title;
        info.textContent = time;
        row.append(heading, info);
        return row;
      }));
      buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.events === name)));
    };
    buttons.forEach(button => button.addEventListener("click", () => show(button.dataset.events), { signal }));
    show("today");
  }

  initPlan(signal) {
    let items = [...new Set(this.readingPlan)];
    const form = this.querySelector("[data-add-idea]");
    const list = this.querySelector("[data-plan-list]");
    const share = this.querySelector("[data-share]");
    const link = this.querySelector("[data-share-link]");
    const status = this.querySelector("[data-plan-status]");
    const ideas = Array.from(this.querySelectorAll("[data-idea]"));
    const update = () => {
      list.replaceChildren(...items.map(item => {
        const li = document.createElement("li");
        const title = document.createElement("span");
        const remove = document.createElement("button");
        title.textContent = item;
        remove.type = "button";
        remove.textContent = "Remove";
        remove.setAttribute("aria-label", `Remove ${item}`);
        remove.addEventListener("click", () => {
          items = items.filter(entry => entry !== item);
          update();
          form.querySelector("input").focus();
        });
        li.append(title, remove);
        return li;
      }));
      ideas.forEach(button => button.setAttribute("aria-pressed", String(items.includes(button.dataset.idea))));
      share.disabled = !items.length;
      status.textContent = items.length ? "" : "Choose an idea to start your plan.";
      link.hidden = true;
    };
    const add = item => {
      if (!item || items.includes(item)) return;
      if (items.length >= 6) {
        status.textContent = "Your plan can hold six ideas. Remove one to add another.";
        return;
      }
      items.push(item);
      update();
    };
    ideas.forEach(button => button.addEventListener("click", () => {
      const idea = button.dataset.idea;
      if (items.includes(idea)) {
        items = items.filter(item => item !== idea);
        update();
      } else add(idea);
    }, { signal }));
    form.addEventListener("submit", event => {
      event.preventDefault();
      const input = form.querySelector("input");
      add(input.value.trim());
      if (items.includes(input.value.trim())) input.value = "";
    }, { signal });
    share.addEventListener("click", async () => {
      const url = new URL(location.href);
      url.hash = new URLSearchParams({ "inorbit-plan": JSON.stringify(items) });
      try {
        await navigator.clipboard.writeText(url.href);
        status.textContent = "Link copied. Anyone with the link can open and edit their own copy.";
      } catch {
        link.hidden = false;
        link.value = url.href;
        link.focus();
        link.select();
        status.textContent = "Copy this link to share your plan.";
      }
    }, { signal });
    update();
  }

  initMap(signal) {
    const entrance = this.querySelector("[data-entrance]");
    const destination = this.querySelector("[data-destination]");
    const stepFree = this.querySelector("[data-step-free]");
    const route = this.querySelector("[data-route]");
    const map = this.querySelector(".visit-widget__map");
    const nodes = new Map(Array.from(map.querySelectorAll("[data-map-node]"), node => [node.dataset.mapNode, node]));
    const legs = Array.from(map.querySelectorAll(".visit-widget__map-leg"));
    const centerOf = name => {
      const node = nodes.get(name);
      return { x: node.offsetLeft + node.offsetWidth / 2, y: node.offsetTop + node.offsetHeight / 2 };
    };
    const update = () => {
      const via = stepFree.checked || destination.value === "Parking" ? "Lift" : "Escalator";
      const stops = [entrance.value, via, destination.value];
      nodes.forEach((node, name) => node.toggleAttribute("data-on-route", stops.includes(name)));
      legs.forEach((leg, index) => {
        const start = centerOf(stops[index]);
        const end = centerOf(stops[index + 1]);
        const x = end.x - start.x;
        const y = end.y - start.y;
        leg.style.left = `${start.x}px`;
        leg.style.top = `${start.y}px`;
        leg.style.width = `${Math.hypot(x, y)}px`;
        leg.style.transform = `rotate(${Math.atan2(y, x)}rad)`;
      });
      route.textContent = `${floors[destination.value]} · ${stops.join(" → ")}`;
    };
    [entrance, destination, stepFree].forEach(control => control.addEventListener("change", update, { signal }));
    this.mapObserver = new ResizeObserver(update);
    this.mapObserver.observe(map);
    update();
  }
}

customElements.define("inorbit-visit-features", InorbitVisitFeatures);
