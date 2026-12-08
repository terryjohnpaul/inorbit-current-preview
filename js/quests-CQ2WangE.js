export const groups = [
  {
    id: "shop",
    label: "Shop",
    category: "Uncomfortable",
    text: "Find your next favourite look.",
    body: "Browse fashion, beauty and gifts across Inorbit.",
    cards: [
      ["Fashion", "Refresh your wardrobe.", "Try on clothes, shoes and accessories for everyday wear or a special occasion."],
      ["Beauty", "Find a new favourite.", "Try a fragrance or browse makeup and skincare in store."],
      ["Gifts", "Pick something personal.", "Browse accessories and gifts for a birthday, celebration or visit."],
    ],
  },
  {
    id: "dine",
    label: "Dine In",
    category: "Exposure",
    text: "Get together over good food.",
    body: "Find a table for a meal, a coffee or a quick bite.",
    cards: [
      ["Sit-down dining", "Sit down for a meal together.", "Take a seat for lunch or dinner with friends or family."],
      ["Cafés and desserts", "Pause for coffee and something sweet.", "Catch up over coffee, share a dessert or take a break between shops."],
      ["Food court", "Everyone can pick a different bite.", "Choose a quick meal from different counters and sit together."],
    ],
  },
  {
    id: "play",
    label: "Entertainment",
    category: "Social",
    text: "Make time for a little fun.",
    body: "Add a film or a game to your visit.",
    cards: [
      ["Cinema", "Catch a film on the big screen.", "Make a movie part of your visit. Check the cinema at your chosen mall for showtimes."],
      ["Games", "Challenge someone to a game.", "Try arcade and gaming attractions where available."],
      ["Family outings", "Spend an afternoon together.", "Pair a meal with a film or a gaming stop that suits your group."],
    ],
  },
  {
    id: "events",
    label: "Events",
    category: "Creative",
    text: "See what’s on at Inorbit.",
    body: "Look out for pop-ups, celebrations and events.",
    cards: [
      ["Pop-ups", "Discover something here for a short time.", "Browse temporary stalls and brand showcases when they’re on."],
      ["Seasonal celebrations", "Make the most of the festive season.", "Look for seasonal installations and activities at your chosen mall."],
      ["Mall events", "Plan around what’s on.", "Check your chosen Inorbit mall for upcoming events and timings."],
    ],
  },
];

const experiences = [];
export const overviewDeck = [];
for (const group of groups) {
  overviewDeck.push(experiences.length);
  experiences.push({ ...group, id: experiences.length + 1, group: group.id });
  group.deck = group.cards.map(([label, text, body]) => {
    const index = experiences.length;
    experiences.push({ id: index + 1, group: group.id, category: group.category, label, text, body });
    return index;
  });
}
export { experiences as t };
