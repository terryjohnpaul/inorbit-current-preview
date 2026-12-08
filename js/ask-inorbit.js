import { a as asModule } from "./chunk-BEqpzyXh.js";
import { n as getReact, t as getJSX } from "./jsx-runtime-B4RpOl0S.js";
import { groups, t as experiences } from "./quests-CQ2WangE.js";

const { useEffect, useId, useRef, useState } = asModule(getReact(), 1);
const { jsx, jsxs } = getJSX();

const starters = ["Coffee and dessert", "A family afternoon", "Dinner and a movie"];
const mallListings = "https://www.inorbit.in/";
const mallHelp = [
  [/\b(lost (?:item|property|phone|wallet)|lost and found|left behind)\b/i,
    "Choose your mall and contact its help desk for lost property."],
  [/\b(accessibility|accessible|wheelchairs?|step[- ]free|service animals?|mobility)\b/i,
    "Choose your mall and contact its help desk to confirm accessible entrances and facilities before your visit."],
  [/\b(rewards?|loyalty|points|redeem|membership)\b/i,
    "Open the Inorbit website to find the Rewards programme and check its current terms."],
  [/\b(leas(?:e|ing)|retail space|kiosk|partnerships?|business enquir(?:y|ies))\b/i,
    "Use the official Inorbit site to contact the mall about leasing or partnerships."],
  [/\b(contacts?|customer service|help desk|phone number|email address|complaints?)\b/i,
    "Choose your mall on the Inorbit website to find its contact details."],
];
const visitDetails = /\b(today|tonight|tomorrow|this weekend|right now|showtimes?|tickets?|book(ing)?|availability|opening hours|closing time|open now|what time|parking|directions|floor|current|near me|where (?:is|are)|is there|do you have|does inorbit have|can i find|available at|how late)\b/i;
const negation = /\b(?:no|not|without|avoid|skip|except)\b[^,.;!?]*(?=[,.;!?]|$)/gi;
const activityMatches = [
  ["dine", 0, /\b(dine(?: in)?|dining|dinner|lunch|restaurants?|sit.down|meals?)\b/],
  ["dine", 1, /\b(coffee|cafes?|desserts?|cake|tea|snacks?|something sweet)\b/],
  ["dine", 2, /\b(food court|quick bites?|quick meals?|different counters|fast food)\b/],
  ["play", 0, /\b(cinema|movies?|films?|big screen)\b/],
  ["play", 1, /\b(arcades?|games?|gaming|bowling)\b/],
  ["play", 2, /\b(family|kids|children|child|parents|family outings?)\b/],
  ["shop", 0, /\b(shop(?:ping)?|fashion|clothes|outfits?|wardrobe|shoes|style)\b/],
  ["shop", 1, /\b(beauty|skincare|skin care|makeup|fragrance|perfumes?)\b/],
  ["shop", 2, /\b(gifts?|presents?|birthday|souvenirs?)\b/],
  ["events", 0, /\b(pop[ -]?ups?|stalls?|showcases?)\b/],
  ["events", 1, /\b(festive|festivals?|seasonal|celebrations?)\b/],
  ["events", 2, /\b(events?|activities on|whats on)\b/],
];

export function recommendExperiences(question) {
  const normalized = question.toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f’']/g, "").replace(/\s+/g, " ").trim();
  const help = mallHelp.find(([pattern]) => pattern.test(normalized));
  if (help) return { message: help[1], cards: [], showMallLink: true };
  if (visitDetails.test(normalized)) {
    return {
      message: "Choose your Inorbit mall to check its latest listings, timings or availability.",
      cards: [],
      showMallLink: true,
    };
  }

  const positive = normalized.replace(negation, "");
  const matches = activityMatches.flatMap(([group, slot, pattern]) => {
    const index = positive.search(pattern);
    return index < 0 ? [] : [{ group, slot, index }];
  });
  if (/\b(?:food|eat|eating)\b/.test(positive) && !matches.some(({group}) => group === "dine")) {
    matches.push({ group: "dine", slot: 0, index: positive.search(/\b(food|eat|eating)\b/) });
  }
  if (/\b(?:family|kids|children)\b/.test(positive) && !matches.some(({group}) => group === "dine") &&
      !/\b(?:no|without|skip|avoid)\s+(?:food|dining|lunch|dinner)\b/.test(normalized)) {
    matches.push({ group: "dine", slot: 2, index: positive.length });
  }
  if (!matches.length && /\b(?:fun|entertainment)\b/.test(positive)) {
    matches.push({ group: "play", slot: 0, index: 0 }, { group: "play", slot: 1, index: 1 });
  }

  const cards = matches.sort((a, b) => a.index - b.index).slice(0, 3)
    .map(({ group, slot }) => groups.find((entry) => entry.id === group).deck[slot]);
  return cards.length
    ? { message: "Try these at Inorbit.", cards }
    : {
        message: "I don’t have an answer for that here. Try asking about things to do, or choose your mall for more information.",
        cards,
        followUp: true,
        showMallLink: true,
      };
}

export function AskInorbit({ onSelect, prompt = "What would you like to do?", iconControls = false, docked = false }) {
  const panelId = useId();
  const input = useRef(null);
  const toggleButton = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (docked || !viewport || !matchMedia("(pointer: coarse)").matches) return;
    const keepInputVisible = () => {
      if (document.activeElement !== input.current) return;
      const bottom = input.current.getBoundingClientRect().bottom;
      const overlap = bottom - (viewport.height + viewport.offsetTop - 12);
      if (overlap > 0) window.scrollBy({ top: overlap, behavior: "instant" });
    };
    viewport.addEventListener("resize", keepInputVisible);
    return () => viewport.removeEventListener("resize", keepInputVisible);
  }, [docked]);

  const submit = (text) => {
    const value = text.trim();
    if (!value) return;
    setQuery(value);
    setResult(recommendExperiences(value));
    setExpanded(true);
    if (matchMedia("(pointer: coarse)").matches) input.current.blur();
  };

  const toggle = () => {
    setExpanded(!expanded);
    if (expanded && document.activeElement === input.current) input.current.blur();
  };

  const promptButtons = (items) => items.map((text) => jsx("button", {
    type: "button",
    onClick: () => submit(text),
    children: text,
  }, text));

  return jsxs("div", {
    className: iconControls ? "ask-inorbit ask-inorbit--icons" : "ask-inorbit",
    "data-expanded": expanded,
    onKeyDown: (event) => {
      if (event.key !== "Escape" || !expanded) return;
      setExpanded(false);
      event.preventDefault();
      (toggleButton.current ?? input.current).focus({ preventScroll: true });
    },
    children: [
      jsxs("form", {
        className: "ask-inorbit__form",
        role: "search",
        "aria-label": "Ask Inorbit for recommendations",
        onSubmit: (event) => {
          event.preventDefault();
          submit(query);
        },
        children: [
          !docked && jsx("button", {
            type: "button",
            className: "ask-inorbit__toggle",
            ref: toggleButton,
            "aria-expanded": expanded,
            "aria-controls": panelId,
            "aria-label": iconControls ? (expanded ? "Close ideas" : "Show ideas") : undefined,
            onClick: toggle,
            children: iconControls ? jsx("span", {
              className: "ask-inorbit__icon ask-inorbit__icon--plus",
              "aria-hidden": true,
            }) : expanded ? "Close" : "Ask Inorbit",
          }),
          jsx("input", {
            ref: input,
            type: "text",
            "aria-label": "What would you like to do at Inorbit?",
            placeholder: prompt,
            autoComplete: "off",
            enterKeyHint: "search",
            maxLength: docked ? 1000 : 160,
            value: query,
            onFocus: docked ? undefined : () => setExpanded(true),
            onChange: (event) => setQuery(event.target.value),
          }),
          jsx("button", {
            type: "submit",
            disabled: !query.trim(),
            "aria-label": iconControls ? "Send" : undefined,
            children: iconControls ? jsx("span", {
              className: "ask-inorbit__icon ask-inorbit__icon--arrow",
              "aria-hidden": true,
            }) : "Send",
          }),
        ],
      }),
      jsxs("div", {
        className: "ask-inorbit__panel",
        id: panelId,
        hidden: !expanded,
        children: [
          result && jsx("p", { className: "ask-inorbit__message", role: "status", children: result.message }),
          result?.cards.length > 0 && jsx("div", {
            className: "ask-inorbit__results",
            children: result.cards.map((index) => {
              const card = experiences[index];
              return jsxs(onSelect ? "button" : "div", {
                className: "ask-inorbit__result",
                ...(onSelect && { type: "button", onClick: () => {
                  setExpanded(false);
                  onSelect(index);
                } }),
                children: [
                  jsx("strong", { children: card.label }),
                  jsx("span", { children: card.body }),
                ],
              }, card.id);
            }),
          }),
          result?.showMallLink && jsx("a", {
            className: "ask-inorbit__mall-link",
            href: mallListings,
            target: "_blank",
            rel: "noopener",
            children: "Find your Inorbit mall",
          }),
          !docked && (!result || result.followUp) && jsx("div", {
            className: "ask-inorbit__prompts",
            children: promptButtons(result
              ? ["Shop", "Dine In", "Entertainment", "Events"]
              : starters),
          }),
        ],
      }),
    ],
  });
}
