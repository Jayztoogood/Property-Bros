const lawnServices = [
  ["Small Yard Bundle — Mowing + Weed Eating", "$30", "Mowing, light weed eating around accessible edges, and blowing clippings off accessible sidewalks and driveways for a small, reasonably maintained yard."],
  ["Medium Yard Bundle — Mowing + Weed Eating", "$45", "Mowing, light weed eating around accessible edges, and blowing clippings off accessible sidewalks and driveways for a medium, reasonably maintained yard."],
  ["Large Yard Bundle — Mowing + Weed Eating", "$60", "Mowing, light weed eating around accessible edges, and blowing clippings off accessible sidewalks and driveways for a large, reasonably maintained yard."],
  ["Small Overgrowth Fee", "+$5", "An add-on for small areas of overgrown grass that need extra time and effort."],
  ["Medium Overgrowth Fee", "+$10", "An add-on for moderately overgrown grass that takes extra time and effort."],
  ["Large Overgrowth Fee", "+$15", "An add-on for larger areas of overgrown grass that need extra mowing time and effort."]
];
const washServices = [
  ["Two-car driveway", "$90–$225", "Planning range for a typical concrete driveway. Exact price depends on size, surface, condition, and access."],
  ["Patio or small concrete area", "$90–$225", "Planning range for a small-to-medium patio. Confirm the size and surface before setting a final price."],
  ["Sidewalk add-on", "$45–$95", "Planning range when adding a front walk or sidewalk to another concrete cleaning job."]
];
const businesses = {
  lawn: {
    label: "Lawn Care", eyebrow: "Local lawn care · San Antonio, TX", title: "Fresh cuts.<br><em>Big goals.</em>",
    intro: "Property Bros 210 is two friends building a local lawn care business one yard at a time. We show up, work hard, and treat every property with care.", caption: "210 · Grass Cutting · San Antonio",
    serviceTitle: "Simple services.<br>Cleaner yards.", serviceIntro: "Starting prices for maintained yards. Every property is different, so we’ll confirm the details and price before beginning.",
    note: "Prices are starting prices from the supplied Mow Bros 210 theme. Extra work or heavy overgrowth may cost more; confirm the final price first.", services: lawnServices,
    logo: "assets/mow-bros-210.png", logoAlt: "Mow Bros 210 lawn care logo", storyTitle: "Starting small.<br>Working hard.", storyOne: "We’re two friends with a big goal: build a local lawn care business by showing up, putting in effort, and treating people’s yards with respect.", storyTwo: "We’re just getting started. Every yard gives us a chance to learn, improve, and earn our neighbors’ trust.", contact: "Let’s talk lawn care."
  },
  wash: {
    label: "Pressure Washing", eyebrow: "Pressure washing · San Antonio, TX", title: "A fresh rinse.<br><em>Brighter curb appeal.</em>",
    intro: "Property Bros 210 offers outdoor concrete cleaning for driveways, patios, and sidewalks. We’ll review the surface and job details before confirming a price.", caption: "210 · Pressure Washing · San Antonio",
    serviceTitle: "A cleaner look.<br>One surface at a time.", serviceIntro: "These are local planning ranges, not final prices. Surface size, material, condition, and access can change the cost.",
    note: "Planning ranges are based on published San Antonio customer estimates. Confirm your actual equipment, job scope, and final prices with a parent or guardian before offering service.", services: washServices,
    logo: "assets/pw-bros-210.png", logoAlt: "PW Bros 210 pressure washing logo", storyTitle: "A clean start.<br>Careful work.", storyOne: "Pressure washing is a separate service from our lawn care. We focus on outdoor concrete areas and talk through each surface before deciding whether the job is a good fit.", storyTwo: "We want to keep the service clear: understand the area, agree on the price, and take care around the property.", contact: "Let’s talk pressure washing."
  }
};
let activeBusiness = "lawn";
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char])); }
function renderBusiness(key) {
  activeBusiness = key;
  const business = businesses[key];
  document.body.dataset.business = key;
  document.querySelectorAll(".business-tab").forEach(button => { const active = button.dataset.business === key; button.classList.toggle("active", active); button.setAttribute("aria-pressed", String(active)); });
  document.getElementById("hero-eyebrow").textContent = business.eyebrow;
  document.getElementById("hero-title").innerHTML = business.title;
  document.getElementById("hero-intro").textContent = business.intro;
  document.getElementById("hero-caption").textContent = business.caption;
  document.getElementById("hero-logo").src = business.logo;
  document.getElementById("hero-logo").alt = business.logoAlt;
  document.getElementById("about-logo").src = business.logo;
  document.getElementById("about-logo").alt = business.logoAlt;
  document.getElementById("about-tagline").textContent = key === "lawn" ? "LOCAL LAWN CARE. BIG GOALS." : "OUTDOOR CLEANING. CAREFUL WORK.";
  document.getElementById("service-kicker").textContent = key === "lawn" ? "What we can help with" : "Pressure washing services";
  document.getElementById("service-title").innerHTML = business.serviceTitle;
  document.getElementById("service-intro").textContent = business.serviceIntro;
  document.getElementById("service-note").textContent = business.note;
  document.getElementById("service-grid").innerHTML = business.services.map(([name, price, description]) => `<article class="service-card"><div class="service-icon" aria-hidden="true">✦</div><div class="service-content"><div class="service-heading"><h3>${escapeHtml(name)}</h3><span class="price">${escapeHtml(price)}</span></div><p>${escapeHtml(description)}</p><span class="service-note">${key === "lawn" ? "Starting price · confirm before work" : "Planning estimate · confirm before work"}</span></div></article>`).join("");
  document.getElementById("story-title").innerHTML = business.storyTitle;
  document.getElementById("story-one").textContent = business.storyOne;
  document.getElementById("story-two").textContent = business.storyTwo;
  document.getElementById("contact-title").textContent = business.contact;
  document.getElementById("footer-service").textContent = business.label;
  document.getElementById("reviews-title").innerHTML = key === "lawn" ? "Neighbors’ words<br>matter most." : "A clean job.<br>Honest feedback.";
  document.getElementById("reviews-intro").textContent = `Reviews for ${business.label.toLowerCase()} appear here right after submission. Please don’t include private contact details.`;
  loadReviews();
}
document.querySelectorAll(".business-tab").forEach(button => button.addEventListener("click", () => renderBusiness(button.dataset.business)));
async function loadReviews() {
  const list = document.getElementById("review-list");
  try {
    const response = await fetch(`/api/reviews?service=${encodeURIComponent(activeBusiness)}`);
    if (!response.ok) throw new Error("Review list unavailable");
    const { reviews } = await response.json();
    if (!reviews.length) { list.innerHTML = '<div class="review-empty">No reviews yet for this service. Share an honest review after a completed job.</div>'; return; }
    list.innerHTML = reviews.map(review => `<article class="review-card"><div class="stars" aria-label="${Number(review.rating)} out of 5 stars">${"★".repeat(Number(review.rating))}${"☆".repeat(5 - Number(review.rating))}</div><p>${escapeHtml(review.text)}</p><b>${escapeHtml(review.name)}</b></article>`).join("");
  } catch { list.innerHTML = '<div class="review-empty">Reviews need the website server. Start it using the steps in README.md.</div>'; }
}
document.getElementById("review-form").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector("button[type=submit]");
  const message = document.getElementById("review-message");
  const data = new FormData(form);
  const payload = { service: activeBusiness, name: String(data.get("name")).trim(), rating: Number(data.get("rating")), text: String(data.get("text")).trim(), consent: data.get("consent") === "on" };
  button.disabled = true; message.textContent = "Posting your review…";
  try {
    const response = await fetch("/api/reviews", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not post review.");
    form.reset(); message.textContent = "Thanks! Your review is now visible in the public review list."; await loadReviews();
  } catch (error) { message.textContent = error.message || "Could not post review. Make sure the website server is running."; }
  finally { button.disabled = false; }
});
document.getElementById("year").textContent = new Date().getFullYear();
renderBusiness("lawn");
