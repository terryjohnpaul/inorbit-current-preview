const trigger = document.querySelector(".mall-location-trigger");
const label = trigger.querySelector("[data-current-mall]");
const picker = document.getElementById("mall-location-picker");
const form = picker.querySelector("form");
const apply = form.querySelector(".mall-location-apply");
const link = form.querySelector("[data-mall-link]");
const choices = [...form.querySelectorAll('input[name="mall"]')];
const preferenceKey = "inorbit-preferred-mall";

let currentMall;
try {
  currentMall = choices.find(choice => choice.value === localStorage.getItem(preferenceKey));
} catch {
  // The picker still works when browser storage is unavailable.
}

function updateLabel() {
  label.textContent = currentMall?.dataset.name ?? "Choose location";
  trigger.setAttribute("aria-label", currentMall ? `Change location, ${currentMall.dataset.name} selected` : "Choose location");
}

function updateActions() {
  const choice = choices.find(option => option.checked);
  apply.disabled = !choice;
  link.hidden = !choice;
  if (choice) link.href = choice.dataset.url;
}

function saveLocation() {
  currentMall = choices.find(choice => choice.checked);
  try {
    localStorage.setItem(preferenceKey, currentMall.value);
  } catch {
    // Keep the selection for the current page session.
  }
  updateLabel();
}

updateLabel();
trigger.addEventListener("click", () => {
  choices.forEach(choice => { choice.checked = choice === currentMall; });
  updateActions();
  picker.showModal();
});
form.addEventListener("change", updateActions);
form.addEventListener("submit", event => {
  if (event.submitter?.formMethod === "dialog") return;
  event.preventDefault();
  saveLocation();
  picker.close();
});
link.addEventListener("click", saveLocation);

const page = document.documentElement;
const navbar = document.getElementById("vue-app");
const placeTrigger = () => {
  if (page.classList.contains("inorbit-hero-fallback")) {
    placement.disconnect();
    return;
  }
  if (!page.classList.contains("inorbit-hero-ready")) return;
  const slot = navbar.querySelector(".mall-location-slot");
  if (!slot) return;
  slot.append(trigger);
  placement.disconnect();
};
const placement = new MutationObserver(placeTrigger);
placement.observe(page, { attributes: true, attributeFilter: ["class"] });
placement.observe(navbar, { childList: true, subtree: true });
placeTrigger();
