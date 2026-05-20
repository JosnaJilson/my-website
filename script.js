const plans = {
  Kyoto: [
    ["Day 1", "Settle into Higashiyama, walk quiet lanes, and finish with a low-key izakaya dinner.", "Arrival"],
    ["Day 2", "Visit Kiyomizu-dera early, browse ceramics streets, then reserve a tea ceremony.", "Tradition"],
    ["Day 3", "Spend the morning at Nishiki Market and the afternoon in Gion craft shops.", "Food"],
    ["Day 4", "Take the train to Arashiyama for bamboo paths, river views, and temple gardens.", "Nature"],
    ["Day 5", "Explore Fushimi Inari at sunrise, then leave space for a sake district tasting.", "Local"],
    ["Day 6", "Choose one workshop: indigo dyeing, wagashi sweets, calligraphy, or incense.", "Hands-on"],
    ["Day 7", "Return to a favorite neighborhood and keep the final evening unplanned.", "Slow"]
  ],
  Marrakesh: [
    ["Day 1", "Arrive in the medina, orient by landmarks, and book a rooftop dinner.", "Arrival"],
    ["Day 2", "Explore souks with a guide, then pause in a courtyard garden.", "Markets"],
    ["Day 3", "Take a cooking class focused on spices, bread, and mint tea rituals.", "Food"],
    ["Day 4", "Visit palaces and artisan workshops, keeping the hottest hours slow.", "Craft"],
    ["Day 5", "Plan a day trip toward the Atlas foothills for villages and landscapes.", "Nature"],
    ["Day 6", "Try a hammam, then listen for live music around the evening square.", "Ritual"],
    ["Day 7", "Revisit favorite stalls, ship fragile finds, and leave buffer time.", "Slow"]
  ],
  Lisbon: [
    ["Day 1", "Check into Baixa or Chiado, ride a viewpoint route, and eat near your stay.", "Arrival"],
    ["Day 2", "Walk Alfama, visit tile viewpoints, and book a small fado venue.", "Music"],
    ["Day 3", "Spend Belem slowly: monastery, river path, and pastry stops.", "History"],
    ["Day 4", "Cross by ferry for seafood and a different view of the city.", "Local"],
    ["Day 5", "Take a train to Sintra or Cascais depending on your weather mood.", "Day trip"],
    ["Day 6", "Browse design shops, tile studios, and neighborhood markets.", "Craft"],
    ["Day 7", "Keep the day open for trams, cafes, and one final sunset lookout.", "Slow"]
  ]
};

const itinerary = document.querySelector("#itinerary");
const destination = document.querySelector("#destination");
const generatePlan = document.querySelector("#generatePlan");
const budgetTotal = document.querySelector("#budgetTotal");
const budgetInputs = document.querySelectorAll("[data-budget]");

function renderPlan(city = "Kyoto") {
  const cityPlan = plans[city] || plans.Kyoto;
  itinerary.innerHTML = cityPlan.map(([day, summary, tag]) => `
    <article class="day-row">
      <strong>${day}</strong>
      <div>
        <h3>${city} focus</h3>
        <p>${summary}</p>
      </div>
      <span class="tag">${tag}</span>
    </article>
  `).join("");
}

function resolveCity(value) {
  const normalized = value.toLowerCase();
  if (normalized.includes("marrakesh")) return "Marrakesh";
  if (normalized.includes("lisbon")) return "Lisbon";
  return "Kyoto";
}

function updateBudget() {
  const total = [...budgetInputs].reduce((sum, input) => sum + Number(input.value), 0);
  budgetTotal.textContent = `$${total}/day`;
}

generatePlan.addEventListener("click", () => renderPlan(resolveCity(destination.value)));

document.querySelectorAll("[data-city]").forEach((button) => {
  button.addEventListener("click", () => {
    destination.value = `${button.dataset.city}`;
    renderPlan(button.dataset.city);
    document.querySelector("#planner").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

budgetInputs.forEach((input) => input.addEventListener("input", updateBudget));

renderPlan();
updateBudget();
