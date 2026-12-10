/* ===== Shared script for all pages ===== */
const $ = (selector) => document.querySelector(selector);

/* ---------- Header and footer (written once, used everywhere) ---------- */
const PAGES = [["index.html", "Home"], ["events.html", "Events"], ["register.html", "Register"], ["gallery.html", "Photos"], ["contact.html", "Contact"]];
const current = location.pathname.split("/").pop() || "index.html";

$("#header").innerHTML = `
  <div class="container nav">
    <a href="index.html" class="brand"><span class="logo" data-logo></span> RANGMANCH '27</a>
    <button class="menu-btn" aria-label="Open menu">☰</button>
    <nav><ul>${PAGES.map(([url, name]) =>
      `<li><a href="${url}" class="${url === current ? "active" : ""}">${name}</a></li>`).join("")}</ul></nav>
  </div>`;
$(".menu-btn").addEventListener("click", () => $("nav").classList.toggle("open"));

$("#footer").innerHTML = `
  <div class="container">
    <p>Noida Institute of Engineering and Technology, 19, Knowledge Park II, Greater Noida - 201306</p>
    <p>Student web design project. This is not an official NIET website.</p>
  </div>`;

/* ---------- Logo: loads niet-logo.png (or .jpg), else shows the text NIET ---------- */
document.querySelectorAll("[data-logo]").forEach((box) => {
  const img = new Image();
  img.alt = "NIET logo";
  box.textContent = "NIET";
  img.onload = () => box.replaceChildren(img);
  img.onerror = () => {
    if (img.src.endsWith(".png")) img.src = "niet-logo.jpg";
  };
  img.src = "niet-logo.png";
});

/* ---------- Event cards ---------- */
function eventCard(e) {
  const color = COLORS[EVENTS.indexOf(e) % COLORS.length];
  return `
    <article class="card">
      <div class="banner" style="background:${color}">${e.icon}</div>
      <div class="card-body">
        <span class="tag">${e.category}</span>
        <h3>${e.name}</h3>
        <p>${e.day} • ${e.time} • ${e.venue}</p>
        <a class="link" href="event-details.html?id=${e.id}">View details →</a>
      </div>
    </article>`;
}

/* ---------- Home: featured events and countdown ---------- */
if ($("#featured")) {
  $("#featured").innerHTML = EVENTS.slice(1, 4).map(eventCard).join("");
}
if ($("#countdown")) {
  const tick = () => {
    const left = Math.max(0, new Date(FEST_DATE) - Date.now()) / 1000;
    const parts = { Days: left / 86400, Hours: (left / 3600) % 24, Mins: (left / 60) % 60, Secs: left % 60 };
    $("#countdown").innerHTML = Object.entries(parts).map(([label, value]) =>
      `<div><b>${String(Math.floor(value)).padStart(2, "0")}</b><span>${label}</span></div>`).join("");
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------- Events page: search and category filter ---------- */
if ($("#event-list")) {
  let category = "All";
  const categories = ["All", ...new Set(EVENTS.map((e) => e.category))];
  const show = () => {
    const word = $("#search").value.trim().toLowerCase();
    const list = EVENTS.filter((e) =>
      (category === "All" || e.category === category) && e.name.toLowerCase().includes(word));
    $("#event-list").innerHTML = list.length ? list.map(eventCard).join("") : "<p class='sub'>No events found.</p>";
  };
  $("#filters").innerHTML = categories.map((c) =>
    `<button class="chip ${c === "All" ? "active" : ""}">${c}</button>`).join("");
  $("#filters").addEventListener("click", (ev) => {
    if (!ev.target.matches(".chip")) return;
    category = ev.target.textContent;
    document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === ev.target));
    show();
  });
  $("#search").addEventListener("input", show);
  show();
}

/* ---------- Event details page ---------- */
if ($("#detail")) {
  const id = new URLSearchParams(location.search).get("id");
  const e = EVENTS.find((item) => item.id === id) || EVENTS[0];
  document.title = `${e.name} | Rangmanch 2027`;
  const facts = { Date: `${e.day} 2027`, Time: e.time, Venue: e.venue, Team: e.team, "Entry fee": `₹${e.fee}`, "First prize": e.prize };
  $("#detail").innerHTML = `
    <div class="banner" style="background:${COLORS[EVENTS.indexOf(e) % COLORS.length]}">${e.icon}</div>
    <span class="tag">${e.category}</span>
    <h1>${e.name}</h1>
    <p>${e.about}</p>
    <div class="info">${Object.entries(facts).map(([k, v]) => `<div><small>${k}</small>${v}</div>`).join("")}</div>
    <h3>Rules</h3>
    <ul>${e.rules.map((r) => `<li>${r}</li>`).join("")}</ul>
    <a class="btn" href="register.html?event=${e.id}">Register for this event</a>
    <a class="btn outline" href="events.html">All events</a>`;
}

/* ---------- Registration page ---------- */
if ($("#reg-form")) {
  const form = $("#reg-form");
  const select = form.elements.event;
  EVENTS.forEach((e) => select.add(new Option(`${e.name} (₹${e.fee})`, e.id)));
  const wanted = new URLSearchParams(location.search).get("event");
  if (EVENTS.some((e) => e.id === wanted)) select.value = wanted;

  // Team name is needed only for team events
  const toggleTeam = () => {
    const e = EVENTS.find((item) => item.id === select.value);
    $("#team-row").hidden = !e || e.team === "Solo";
  };
  select.addEventListener("change", toggleTeam);
  toggleTeam();

  // localStorage can be blocked in some browsers, so wrap it in try/catch
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem("rangmanch-registrations")) || []; } catch (err) {}

  const showSaved = () => {
    $("#saved").hidden = saved.length === 0;
    const body = $("#saved tbody");
    body.replaceChildren();
    saved.forEach((r) => {
      const row = body.insertRow();
      [r.ticket, r.name, r.eventName].forEach((text) => (row.insertCell().textContent = text));
    });
  };

  const rules = {
    name: (v) => /^[\p{L}\p{M} .]{3,}$/u.test(v) || "Enter your full name (letters only)",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Enter a valid email",
    phone: (v) => /^[6-9]\d{9}$/.test(v) || "Enter a 10-digit mobile number",
    college: (v) => v.length >= 2 || "Enter your college name",
    event: (v) => v !== "" || "Choose an event",
    team: (v) => $("#team-row").hidden || v.length >= 2 || "Enter your team name"
  };

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    let ok = true;
    Object.entries(rules).forEach(([field, test]) => {
      const result = test(form.elements[field].value.trim());
      $(`#err-${field}`).textContent = result === true ? "" : result;
      if (result !== true) ok = false;
    });
    const agreed = form.elements.agree.checked;
    $("#err-agree").textContent = agreed ? "" : "Please accept the rules";
    if (!ok || !agreed) return;

    const e = EVENTS.find((item) => item.id === select.value);
    const record = {
      ticket: "RM27-" + Date.now().toString().slice(-6),
      name: form.elements.name.value.trim(),
      eventName: e.name
    };
    saved.push(record);   // only name, event and ticket number are stored
    try { localStorage.setItem("rangmanch-registrations", JSON.stringify(saved)); } catch (err) {}

    $("#success").textContent = `🎉 Thank you ${record.name}! You are registered for ${e.name}. Ticket: ${record.ticket}`;
    $("#success").hidden = false;
    form.reset();
    toggleTeam();
    showSaved();
    $("#success").scrollIntoView({ block: "center" });
  });
  showSaved();
}

/* ---------- Photo gallery with lightbox ---------- */
if ($("#gallery")) {
  let index = 0;
  const makePhoto = (i) => {
    const p = PHOTOS[i];
    const tile = document.createElement("button");
    tile.className = "photo";
    tile.innerHTML = `<span class="art" style="background:${COLORS[i % COLORS.length]}">${p.icon}</span><span class="caption">${p.title}</span>`;
    const img = new Image();
    img.alt = p.title;
    img.onload = () => tile.insertBefore(img, tile.lastElementChild);
    img.src = p.file;
    return tile;
  };
  const box = $("#lightbox");
  const open = (i) => {
    index = (i + PHOTOS.length) % PHOTOS.length;
    $("#big").replaceChildren(makePhoto(index));
    box.hidden = false;
  };
  PHOTOS.forEach((_, i) => {
    const tile = makePhoto(i);
    tile.addEventListener("click", () => open(i));
    $("#gallery").append(tile);
  });
  $("#prev").addEventListener("click", () => open(index - 1));
  $("#next").addEventListener("click", () => open(index + 1));
  $("#close").addEventListener("click", () => (box.hidden = true));
  document.addEventListener("keydown", (ev) => {
    if (box.hidden) return;
    if (ev.key === "Escape") box.hidden = true;
    if (ev.key === "ArrowLeft") open(index - 1);
    if (ev.key === "ArrowRight") open(index + 1);
  });
}

/* ---------- Contact page (demo only) ---------- */
if ($("#contact-form")) {
  $("#contact-form").addEventListener("submit", (ev) => {
    ev.preventDefault();
    ev.target.reset();
    $("#success").hidden = false;
  });
}
