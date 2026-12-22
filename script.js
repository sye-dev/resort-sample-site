/* =====================================================================
   EDIT THIS BLOCK ONLY. This is the master template: copy the whole
   folder for each resort, then change only this block and the photos.
   - Leave a list as [] and its section hides itself (or shows "ask the owner").
   - Rates, rules, amenities: only what the owner confirmed.
   - Reviews: REAL ones only, max 3, under 25 words, first name + initial.
   - Hero photo: assets/poolNight.jpg (replace the file, keep the name).
   - Gallery: the first photo is shown wide, the second tall.
===================================================================== */
const CONFIG = {
  name: "Casa Muestra Private Resort",       // "... Private Resort" splits into two lines in the big title
  location: "Pansol, Calamba, Laguna",
  mapQuery: "Pansol, Calamba, Laguna",
  tagline: "A private pool and house for your group, all to yourselves.",
  photos: [
    { src: "assets/poolDay.jpg",   caption: "The pool by day" },
    { src: "assets/villaDusk.jpg", caption: "The villa at dusk" },
    { src: "assets/lounge.jpg",    caption: "Living area" },
    { src: "assets/bedroom.jpg",   caption: "Group rooms" }
  ],
  stays: ["Day tour", "Overnight", "22 hours"],   // choices in the inquiry form
  rates: [
    { label: "Day tour",  price: "₱0,000", note: "8 AM – 5 PM · sample price" },
    { label: "Overnight", price: "₱0,000", note: "7 PM – 7 AM · sample price" },
    { label: "22 hours",  price: "₱0,000", note: "up to 00 guests · sample price" }
  ],

  amenities: [
    "Private hot spring pool",
    "Kiddie pool",
    "Videoke",
    "Billiards",
    "Grill and dining area",
    "Kitchen for your group",
    "Air-conditioned rooms",
    "Wi-Fi",
    "Parking for 5 cars"
  ],

  // Leave [] to hide the Rooms section.
  rooms: [
    { name: "Family Room", guests: 6,  size: "24 sqm" },
    { name: "Room Two",    guests: 4,  size: "16 sqm" },
    { name: "Room Three",  guests: 4,  size: "16 sqm" },
    { name: "Barkada Loft", guests: 12, size: "30 sqm" }
  ],

  // null hides the score. Example: { score: 4.7, count: 52, source: "Google", url: "https://maps.app.goo.gl/..." }
  rating: null,
  reviews: [
    { quote: "Your best Google reviews go here, so new guests see why people love staying with you.", name: "Sample review", when: "" },
    { quote: "Up to three short quotes from real guests, with their first name and the month they stayed.", name: "Sample review", when: "" },
    { quote: "We copy them from your Google or Facebook page, word for word. Never made up.", name: "Sample review", when: "" }
  ],

  houseRules: [
    "Check-in 2 PM, check-out 12 NN (sample)",
    "50% downpayment to reserve your date (sample)",
    "No loud music after 10 PM (sample)",
    "Corkage fee for outside sound systems (sample)"
  ],

  // Leave [] to hide the FAQ section.
  faq: [
    { q: "Are pets allowed?", a: "Sample answer: yes, small pets are welcome. Please tell us when you book." },
    { q: "Are towels and toiletries included?", a: "Sample answer: please bring your own towels and toiletries." },
    { q: "Can we cook?", a: "Sample answer: yes, the kitchen and grill are free to use. Bring your own charcoal." },
    { q: "Is the pool heated?", a: "Sample answer: yes, it's a natural hot spring pool, warm all day." },
    { q: "How do I book?", a: "Tap a free date on the calendar above and send the message. We reply with the rate and availability." }
  ],

  // Availability calendar: one line per date, "booked" or "few" (few slots left).
  // Dates not listed show as Available. Past dates grey out by themselves.
  availability: {
    // "2027-01-09": "booked",
    // "2027-01-10": "few",
  },
  sampleAvailability: true,     // DEMO ONLY: fills the calendar with made-up dates. Set false for a real resort.
  availabilityUpdated: "",      // e.g. "Jan 5" shows "Updated Jan 5" under the calendar
  calendarMonths: 6,            // how many months guests can look ahead

  viber: "+639000000000",       // ← put YOUR number here for your own sample, the owner's for a real resort
  phoneShown: "0900 000 0000",
  messenger: null,              // e.g. "yourresort" for m.me/yourresort
  sampleNote: "Sample design · not a real resort · photos from Unsplash."
};
/* ===================== END OF EDITABLE BLOCK ===================== */

(() => {
const C = CONFIG;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const has = a => Array.isArray(a) && a.length > 0;
const viberHref = "viber://chat?number=" + encodeURIComponent(C.viber || "");
const telHref = "tel:" + (C.viber || "");

// big title: "X Private Resort" -> two lines
const m = String(C.name).match(/^(.*?)\s+((?:Private\s+)?Resort\b.*)$/i);
document.querySelector(".hero h1").innerHTML = m ? `<span>${esc(m[1])}</span> <span>${esc(m[2])}</span>` : `<span>${esc(C.name)}</span>`;
document.title = `${C.name} · ${C.location}`;

// shared text and links
document.querySelectorAll("[data-fill]").forEach(el => { const v = C[el.dataset.fill]; if (v) el.textContent = v; });
document.querySelectorAll("[data-href=viber]").forEach(a => a.href = viberHref);
document.querySelectorAll("[data-href=tel]").forEach(a => a.href = telHref);

const askBox = (what) => `<div class="ask"><div class="ask-text"><p><strong>${what}</strong> are confirmed by the owner. Send a quick message and they'll reply with the latest details.</p>${
  has(C.stays) ? `<ul class="chips" aria-label="Stay options">${C.stays.map(s => `<li>${esc(s)}</li>`).join("")}</ul>` : ""
}</div><a class="btn btn-gold" href="${viberHref}">Ask on Viber</a></div>`;

// rates
$("rates-body").innerHTML = has(C.rates)
  ? `<div class="cards">${C.rates.map(r => `<div class="card"><h3>${esc(r.label)}</h3><div class="price">${esc(r.price)}</div>${r.note ? `<p>${esc(r.note)}</p>` : ""}</div>`).join("")}</div>`
  : askBox("Current rates");

// rules and amenities
$("rules-body").innerHTML = has(C.houseRules)
  ? `<ul class="rules">${C.houseRules.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`
  : askBox("House rules, check-in times and downpayment terms");
if (has(C.amenities)) {
  $("amenities-body").innerHTML = C.amenities.map(x => `<li>${esc(x)}</li>`).join("");
  $("amenities").hidden = false;
}

// rooms
const hideNav = id => document.querySelectorAll(`[data-nav=${id}]`).forEach(a => a.hidden = true);
if (has(C.rooms)) {
  $("rooms-body").innerHTML = C.rooms.map(r => `<div class="card room"><h3>${esc(r.name)}</h3><div class="meta">${
    r.guests ? `<span>Up to ${esc(r.guests)} guests</span>` : ""}${r.size ? `<span>${esc(r.size)}</span>` : ""}</div></div>`).join("");
  const total = C.rooms.reduce((n, r) => n + (+r.guests || 0), 0);
  $("rooms-total").textContent = `${C.rooms.length} rooms${total ? ` · sleeps up to ${total} guests in total` : ""}`;
  $("rooms").hidden = false;
} else hideNav("rooms");

// reviews
if (C.rating || has(C.reviews)) {
  if (C.rating) {
    const full = Math.round(C.rating.score);
    $("score").innerHTML = `<div class="num">${esc(C.rating.score)}</div><div><div class="stars" aria-label="${esc(C.rating.score)} out of 5 stars">${"★".repeat(full)}${"☆".repeat(5 - full)}</div><p>${esc(C.rating.count)} reviews on ${esc(C.rating.source)}</p></div>`;
    if (C.rating.url) $("reviews-link").innerHTML = `<a class="btn btn-line" href="${esc(C.rating.url)}" target="_blank" rel="noopener">Read all reviews on ${esc(C.rating.source)}</a>`;
  }
  $("quotes").innerHTML = (C.reviews || []).map(r => `<figure class="quote"><blockquote>${esc(r.quote)}</blockquote><figcaption><strong>${esc(r.name)}</strong>${r.when ? ` · ${esc(r.when)}` : ""}</figcaption></figure>`).join("");
  $("reviews").hidden = false;
} else hideNav("reviews");

// faq
if (has(C.faq)) {
  $("faq-body").innerHTML = C.faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
  $("faq").hidden = false;
} else hideNav("faq");

// map
if (C.mapQuery) {
  const q = encodeURIComponent(C.mapQuery);
  $("map").innerHTML = `<iframe title="Map to ${esc(C.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${q}&output=embed"></iframe>`;
  $("maplink").href = "https://www.google.com/maps/search/?api=1&query=" + q;
}

// messenger (only when a page name is set)
if (C.messenger) {
  $("messenger-slot").innerHTML = `<a class="btn btn-line" href="https://m.me/${encodeURIComponent(C.messenger)}">Messenger</a>`;
}

// nav: transparent over the hero, solid after it
const nav = $("nav");
new IntersectionObserver(([e]) => nav.classList.toggle("solid", !e.isIntersecting), { rootMargin: "-60px 0px 0px 0px" })
  .observe(document.querySelector(".hero"));

// ---------- inquiry builder ----------
const stays = has(C.stays) ? C.stays : ["Stay"];
let stay = stays[0];
$("tabs").innerHTML = stays.map((s, i) => `<button type="button" class="tab" role="tab" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-stay="${esc(s)}">${esc(s)}</button>`).join("");
const tabs = [...document.querySelectorAll(".tab")];
function pick(t) {
  tabs.forEach(x => { const on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; });
  stay = t.dataset.stay; update();
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => pick(t));
  t.addEventListener("keydown", e => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); pick(n); }
  });
});

const pad = n => String(n).padStart(2, "0");
const now = new Date();
$("date").min = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

function fmtDate(v) {
  if (!v || v < $("date").min) return "a date to be decided";
  const x = new Date(v + "T00:00");
  return isNaN(x) ? v : x.toLocaleDateString("en-PH", { weekday: "short", month: "long", day: "numeric", year: "numeric" });
}
const phrase = s => { const t = s.toLowerCase().replace(/^(\d+) hours$/, "$1-hour stay"); return (/^[aeiou]/.test(t) ? "an " : "a ") + t; };
const num = (id, min) => Math.max(min, Math.floor(+$(id).value || 0));

function text() {
  const a = num("adults", 1), k = num("kids", 0);
  const n = $("name").value.trim(), ex = $("extra").value.trim();
  return `Hi ${C.name}! I'd like to ask about ${phrase(stay)} on ${fmtDate($("date").value)} for ${a} adult${a === 1 ? "" : "s"}${k ? ` and ${k} kid${k === 1 ? "" : "s"}` : ""}. Is it available, and how much is the rate?${ex ? "\n" + ex : ""}${n ? "\nThank you! – " + n : "\nThank you!"}`;
}
function update() {
  const t = text();
  $("msg").textContent = t;
  $("sms").href = `sms:${C.viber}?&body=${encodeURIComponent(t)}`;
}
["date", "name", "adults", "kids", "extra"].forEach(id => $(id).addEventListener("input", update));
$("date").addEventListener("input", () => cal.show($("date").value, false));
["adults", "kids"].forEach(id => $(id).addEventListener("change", () => { $(id).value = num(id, id === "adults" ? 1 : 0); update(); }));
$("f").addEventListener("submit", e => e.preventDefault());
$("viber").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(text()); $("copied").textContent = "Message copied. Paste it in the Viber chat."; }
  catch { $("copied").textContent = "Copy the message above, then paste it in Viber."; }
  location.href = viberHref;
});

// ---------- availability calendar ----------
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayIso = iso(now);
const avail = {};
if (C.sampleAvailability) {
  // made-up but steady pattern: weekends fill up, holidays are booked
  const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 1000; return h / 1000; };
  const holi = ["12-24", "12-25", "12-31", "01-01", "04-09", "05-01", "06-12", "11-01", "11-30", "12-30"];
  for (let i = 0; i < 31 * (C.calendarMonths || 6); i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i), k = iso(d), r = hash(k), wd = d.getDay();
    if (holi.includes(k.slice(5))) avail[k] = "booked";
    else if (wd === 6) avail[k] = r < .7 ? "booked" : "few";
    else if (wd === 0 || wd === 5) { if (r < .5) avail[k] = "few"; else if (r < .65) avail[k] = "booked"; }
    else if (r < .08) avail[k] = "booked";
  }
}
Object.assign(avail, C.availability || {});
const LABEL = { open: "Available", few: "Few slots", booked: "Booked", past: "Past date" };
const stateOf = k => k < todayIso ? "past" : avail[k] === "booked" ? "booked" : avail[k] === "few" ? "few" : "open";
const longDate = k => new Date(k + "T00:00").toLocaleDateString("en-PH", { weekday: "long", month: "long", day: "numeric" });

const cal = (() => {
  const first = new Date(now.getFullYear(), now.getMonth(), 1);
  const months = Math.max(1, C.calendarMonths || 6);
  let off = 0, picked = "";
  const status = (t) => { $("cal-status").textContent = t; };
  const baseNote = () => C.availabilityUpdated ? `Updated ${C.availabilityUpdated}. ` : "";
  function render() {
    const m = new Date(first.getFullYear(), first.getMonth() + off, 1);
    $("cal-title").textContent = m.toLocaleDateString("en-PH", { month: "long", year: "numeric" });
    $("cal-prev").disabled = off === 0;
    $("cal-next").disabled = off === months - 1;
    const days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
    let h = "";
    for (let i = 0; i < m.getDay(); i++) h += `<span class="cal-blank"></span>`;
    for (let d = 1; d <= days; d++) {
      const k = iso(new Date(m.getFullYear(), m.getMonth(), d)), st = stateOf(k);
      const off2 = st === "booked" || st === "past";
      h += `<button type="button" class="day d-${st}${k === picked ? " picked" : ""}${k === todayIso ? " today" : ""}" data-k="${k}"${off2 ? ' aria-disabled="true"' : ""} aria-pressed="${k === picked}" aria-label="${longDate(k)}, ${LABEL[st]}"><b>${d}</b></button>`;
    }
    $("cal-grid").innerHTML = h;
  }
  $("cal-prev").addEventListener("click", () => { if (off > 0) { off--; render(); } });
  $("cal-next").addEventListener("click", () => { if (off < months - 1) { off++; render(); } });
  $("cal-grid").addEventListener("click", e => {
    const b = e.target.closest(".day"); if (!b) return;
    const k = b.dataset.k, st = stateOf(k);
    if (st === "past") return status("That date has passed. Pick another one.");
    if (st === "booked") return status(`${longDate(k)} is booked. Pick another date, or ask the owner about a waitlist.`);
    picked = k; $("date").value = k; update(); render();
    status(`${baseNote()}${longDate(k)} is in your message${st === "few" ? ". Only a few slots left, so send it soon" : ""}.`);
    if (matchMedia("(max-width: 820px)").matches) $("f").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  // keep the calendar in step when the date is typed into the form
  function show(k, fromCal) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(k || "")) { picked = ""; render(); return; }
    const d = new Date(k + "T00:00");
    const o = (d.getFullYear() - first.getFullYear()) * 12 + d.getMonth() - first.getMonth();
    if (o >= 0 && o < months) off = o;
    picked = k; render();
    const st = stateOf(k);
    if (st === "booked") status(`${longDate(k)} shows as booked. You can still ask the owner.`);
    else if (st !== "past") status(`${baseNote()}${longDate(k)} is ${LABEL[st].toLowerCase()}.`);
  }
  render();
  if (C.availabilityUpdated) status(`Updated ${C.availabilityUpdated}. Tap an open date to put it in your message.`);
  return { show };
})();
update();

// ---------- gallery + lightbox ----------
const photos = has(C.photos) ? C.photos : [];
if (!photos.length) $("photos").hidden = true;
$("gallery").innerHTML = photos.map((p, i) =>
  `<button type="button" class="shot${i === 0 ? " s-wide" : i === 1 ? " s-tall" : ""}" data-i="${i}" aria-label="Open photo: ${esc(p.caption)}"><img loading="lazy" src="${esc(p.src)}" alt="${esc(p.caption)}"><span>${esc(p.caption)}</span></button>`
).join("");

const lb = $("lb"), lbImg = $("lb-img");
let cur = 0, opener = null;
function show(i) {
  cur = (i + photos.length) % photos.length;
  lbImg.src = photos[cur].src; lbImg.alt = photos[cur].caption;
  $("lb-cap").textContent = photos[cur].caption;
  $("lb-count").textContent = `${cur + 1} / ${photos.length}`;
}
document.querySelectorAll(".shot").forEach(b => b.addEventListener("click", () => {
  opener = b; show(+b.dataset.i);
  document.documentElement.classList.add("lock");
  lb.showModal(); $("lb-close").focus();
}));
$("lb-close").addEventListener("click", () => lb.close());
$("lb-prev").addEventListener("click", () => show(cur - 1));
$("lb-next").addEventListener("click", () => show(cur + 1));
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
lb.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") show(cur + 1);
  else if (e.key === "ArrowLeft") show(cur - 1);
});
lb.addEventListener("close", () => {
  document.documentElement.classList.remove("lock");
  if (opener) opener.focus({ preventScroll: true });
});
let x0 = null;
lb.addEventListener("pointerdown", e => { x0 = e.clientX; });
lb.addEventListener("pointerup", e => {
  if (x0 === null) return;
  const dx = e.clientX - x0; x0 = null;
  if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
});
})();
