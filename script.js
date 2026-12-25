// Curated Itanagar date spots & December 2026 movies
const PLACES = [
  // Movies
  {
    id: "avengers-doomsday",
    category: "movie",
    emoji: "🦸",
    name: "Avengers: Doomsday (3D)",
    area: "TNZ Cinemas · C-Sector Itanagar",
    desc: "Action / Sci-Fi • English & Hindi showtimes",
    badge: "Hot Pick 🔥",
  },
  {
    id: "dune-part-three",
    category: "movie",
    emoji: "🏜️",
    name: "Dune: Part Three",
    area: "TNZ Cinemas · C-Sector Itanagar",
    desc: "Sci-Fi Epic • Big screen & Atmos",
    badge: "Movie",
  },
  {
    id: "king-movie",
    category: "movie",
    emoji: "🎬",
    name: "King",
    area: "Itanagar / Naharlagun Cinemas",
    desc: "Action Thriller (SRK) • Christmas release",
    badge: "Movie",
  },
  {
    id: "jumanji-open-world",
    category: "movie",
    emoji: "🌴",
    name: "Jumanji: Open World",
    area: "Itanagar / Naharlagun Cinemas",
    desc: "Adventure / Comedy • Fun holiday watch",
    badge: "Movie",
  },
  {
    id: "movie-dealers-choice",
    category: "movie",
    emoji: "🍿",
    name: "Pick Any Movie Together",
    area: "TNZ / Drodel / National Cinema",
    desc: "Whatever looks best on BookMyShow that day",
    badge: "Flexible",
  },

  // Cafes & Food in Itanagar
  {
    id: "kanopa",
    category: "cafe",
    emoji: "🥟",
    name: "Kanopa",
    area: "Jalang, Itanagar",
    desc: "Warm cozy vibe, kimbap, momos & Asian comfort food",
    badge: "Classic 💖",
  },
  {
    id: "social-bar-cafe",
    category: "cafe",
    emoji: "🌃",
    name: "Social Bar & Cafe",
    area: "Eastin Suites, Gohpur Tinali",
    desc: "Rooftop views over Itanagar hills & fairy lights",
    badge: "Rooftop ✨",
  },
  {
    id: "rims-cafe",
    category: "cafe",
    emoji: "☕",
    name: "Rim's Cafe",
    area: "Central Itanagar",
    desc: "Snug coffee corner, pizzas, brownies & easy talks",
    badge: "Cozy",
  },
  {
    id: "hemp-cafe",
    category: "cafe",
    emoji: "🎶",
    name: "Hemp Cafe & Bar",
    area: "Itanagar",
    desc: "Artistic interior, good music & relaxed evening vibe",
    badge: "Vibe",
  },
  {
    id: "dr-bubble",
    category: "cafe",
    emoji: "🧋",
    name: "Dr. Bubble Cafe",
    area: "Itanagar",
    desc: "Cute boba tea, waffles & sweet dessert date",
    badge: "Sweet",
  },
  {
    id: "fire-and-ice",
    category: "cafe",
    emoji: "🍽️",
    name: "Fire & Ice",
    area: "Itanagar",
    desc: "Stylish sit-down dinner & multi-cuisine menu",
    badge: "Dinner",
  },
  {
    id: "your-favourite-cafe",
    category: "cafe",
    emoji: "🥐",
    name: "Your Favourite Cafe",
    area: "Itanagar",
    desc: "Laid-back coffee, snacks & zero rush",
    badge: "Chill",
  },

  // Scenic & Outdoor Spots
  {
    id: "ganga-lake",
    category: "scenic",
    emoji: "🛶",
    name: "Ganga Lake (Gyakar Sinyi)",
    area: "~6 km from town",
    desc: "Emerald forest lake, peaceful walks & boating",
    badge: "Nature",
  },
  {
    id: "gompa-temple",
    category: "scenic",
    emoji: "🌅",
    name: "Gompa Buddhist Temple",
    area: "Hilltop, Itanagar",
    desc: "Serene hilltop overlooking all of Itanagar at sunset",
    badge: "Sunset",
  },
  {
    id: "ig-park",
    category: "scenic",
    emoji: "🌿",
    name: "Indira Gandhi Park",
    area: "Heart of Itanagar",
    desc: "Breezy green lawns & an easy evening stroll",
    badge: "Walk",
  },
];

const THEATRES = [
  "TNZ Cinemas (C-Sector, Itanagar)",
  "TNZ EPIC (Naharlagun)",
  "Drodel Cineworld (Zero Point)",
  "National Cinema (Naharlagun)",
  "Any Theatre",
];

const QUICK_TIMES = [
  { value: "11:30", label: "11:30 AM · Brunch" },
  { value: "14:30", label: "2:30 PM · Matinee" },
  { value: "16:30", label: "4:30 PM · Coffee" },
  { value: "18:00", label: "6:00 PM · Evening" },
  { value: "20:00", label: "8:00 PM · Night Show" },
];

const DODGE_LINES = [
  "Wait—wrong button! 👉",
  "Nice try 😭",
  "That button has legs 💨",
  "My No button is shy 🥺",
  "Okay now you're just chasing it 😂",
  "Just tap Yes already! 💖",
];

// State
const state = {
  filter: "all",
  selectedIds: new Set(),
  selectedTheatre: THEATRES[0],
  date: "",
  time: "",
  customPlace: "",
  note: "",
  dodges: 0,
  lastTouchDodgeAt: 0,
};

// Optional URL customization: ?to=Name&from=YourName&wa=91XXXXXXXXXX
const DEFAULT_WA_NUMBER = "917005770872";
const params = new URLSearchParams(window.location.search);
const toName = (params.get("to") || "").trim();
const fromName = (params.get("from") || "").trim();
const waNumber = (params.get("wa") || DEFAULT_WA_NUMBER).replace(/\D/g, "");

// DOM
const music = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");

const openEnvelopeBtn = document.getElementById("open-envelope-btn");
const askArena = document.getElementById("ask-arena");
const askTitle = document.getElementById("ask-title");
const askEyebrow = document.getElementById("ask-eyebrow");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const dodgeNote = document.getElementById("dodge-note");

const placesGrid = document.getElementById("places-grid");
const pickedCount = document.getElementById("picked-count");
const theatreBox = document.getElementById("theatre-box");
const theatreChips = document.getElementById("theatre-chips");
const customPlaceInput = document.getElementById("custom-place");
const quickDatesEl = document.getElementById("quick-dates");
const quickTimesEl = document.getElementById("quick-times");
const dateInput = document.getElementById("date-input");
const timeInput = document.getElementById("time-input");
const noteInput = document.getElementById("note-input");
const formError = document.getElementById("form-error");
const confirmPlanBtn = document.getElementById("confirm-plan-btn");

const ticketPlanEl = document.getElementById("ticket-plan");
const ticketTheatreRow = document.getElementById("ticket-theatre-row");
const ticketTheatreEl = document.getElementById("ticket-theatre");
const ticketDateEl = document.getElementById("ticket-date");
const ticketTimeEl = document.getElementById("ticket-time");
const ticketNoteRow = document.getElementById("ticket-note-row");
const ticketNoteEl = document.getElementById("ticket-note");
const ticketGuestsEl = document.getElementById("ticket-guests");
const whatsappBtn = document.getElementById("whatsapp-btn");
const copyBtn = document.getElementById("copy-btn");
const saveTicketBtn = document.getElementById("save-ticket-btn");
const editPlanBtn = document.getElementById("edit-plan-btn");

// Apply optional name personalization
if (toName) {
  askEyebrow.textContent = `Hey ${toName}, quick question...`;
  askTitle.textContent = `Will you go out with me?`;
}
if (toName && fromName) {
  ticketGuestsEl.textContent = `${toName.toUpperCase()} & ${fromName.toUpperCase()}`;
} else if (toName) {
  ticketGuestsEl.textContent = `${toName.toUpperCase()} & ME`;
}

// Screen Switching
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.toggle("active", screen.id === screenId);
  });
  const scrollTarget = document.querySelector(`#${screenId} .pixel-body`);
  if (scrollTarget) {
    scrollTarget.scrollTop = 0;
  }
}

// Music Control
function syncMusicUI() {
  const isPlaying = !music.paused;
  musicToggle.classList.toggle("playing", isPlaying);
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicLabel.textContent = isPlaying ? "Music: On" : "Music: Off";
}

function tryStartMusic() {
  if (!music.paused) return;
  music.volume = 0.55;
  music.play().then(syncMusicUI).catch(syncMusicUI);
}

music.addEventListener("play", syncMusicUI);
music.addEventListener("pause", syncMusicUI);

musicToggle.addEventListener("click", () => {
  if (music.paused) {
    music.volume = 0.55;
    music.play().then(syncMusicUI).catch(syncMusicUI);
  } else {
    music.pause();
    syncMusicUI();
  }
});

// Floating pixel hearts FX
function spawnHeartBurst(originX, originY, count = 16) {
  const fxLayer = document.getElementById("hearts-fx");
  const glyphs = ["♥", "💖", "✨", "♡"];
  for (let i = 0; i < count; i += 1) {
    const el = document.createElement("span");
    el.className = "floating-heart";
    el.textContent = glyphs[i % glyphs.length];
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const distance = 60 + Math.random() * 110;
    el.style.left = `${originX}px`;
    el.style.top = `${originY}px`;
    el.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    el.style.setProperty("--dy", `${Math.sin(angle) * distance - 40}px`);
    el.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 50)}deg`);
    fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 1550);
  }
}

// Step 1: Open Envelope
openEnvelopeBtn.addEventListener("click", () => {
  tryStartMusic();
  showScreen("screen-ask");
});

// Step 2: Runaway "No" Button inside #ask-arena
function overlapsRect(a, b, pad = 12) {
  return !(
    a.right + pad < b.left ||
    a.left - pad > b.right ||
    a.bottom + pad < b.top ||
    a.top - pad > b.bottom
  );
}

function moveNoButton(pointerX, pointerY) {
  const arenaRect = askArena.getBoundingClientRect();
  const yesRect = yesBtn.getBoundingClientRect();
  const catRect = document.getElementById("ask-cat").getBoundingClientRect();
  const subRect = document.getElementById("ask-subtitle").getBoundingClientRect();
  const titleRect = askTitle.getBoundingClientRect();
  const btnW = noBtn.offsetWidth || 100;
  const btnH = noBtn.offsetHeight || 55;

  const noSlot = document.getElementById("no-slot");
  noSlot.style.width = `${btnW}px`;
  noSlot.style.height = `${btnH}px`;
  noBtn.classList.add("is-running");

  const padX = 12;
  const minY = Math.max(14, titleRect.bottom - arenaRect.top + 8);
  const maxX = Math.max(padX + 4, arenaRect.width - btnW - padX);
  const maxY = Math.max(minY + 4, askArena.clientHeight - btnH - 14);

  let best = { x: padX, y: maxY, score: -Infinity };

  for (let i = 0; i < 28; i += 1) {
    const x = padX + Math.random() * (maxX - padX);
    const y = minY + Math.random() * (maxY - minY);

    const candidateViewportRect = {
      left: arenaRect.left + x,
      right: arenaRect.left + x + btnW,
      top: arenaRect.top + y,
      bottom: arenaRect.top + y + btnH,
    };

    if (overlapsRect(candidateViewportRect, yesRect, 14)) {
      continue;
    }

    const centerX = candidateViewportRect.left + btnW / 2;
    const centerY = candidateViewportRect.top + btnH / 2;
    let score =
      pointerX != null && pointerY != null
        ? Math.hypot(centerX - pointerX, centerY - pointerY)
        : 100;

    if (overlapsRect(candidateViewportRect, catRect, 4)) {
      score -= 140;
    }
    if (overlapsRect(candidateViewportRect, subRect, 6)) {
      score -= 120;
    }

    if (score > best.score) {
      best = { x, y, score };
    }
  }

  noBtn.style.left = `${Math.round(best.x)}px`;
  noBtn.style.top = `${Math.round(best.y)}px`;

  state.dodges += 1;
  const line = DODGE_LINES[Math.min(state.dodges - 1, DODGE_LINES.length - 1)];
  dodgeNote.textContent = line;
  dodgeNote.classList.add("visible");

  // Gently boost the Yes button up to 1.24x so it stays tidy on mobile
  const yesScale = Math.min(1 + state.dodges * 0.04, 1.24);
  yesBtn.style.transform = `scale(${yesScale})`;
}

noBtn.addEventListener("mouseenter", (e) => {
  if (Date.now() - state.lastTouchDodgeAt < 350) return;
  moveNoButton(e.clientX, e.clientY);
});

noBtn.addEventListener(
  "touchstart",
  (e) => {
    e.preventDefault();
    state.lastTouchDodgeAt = Date.now();
    const touch = e.touches[0];
    moveNoButton(touch ? touch.clientX : null, touch ? touch.clientY : null);
  },
  { passive: false }
);

noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoButton(e.clientX, e.clientY);
});

window.addEventListener("resize", () => {
  if (!noBtn.classList.contains("is-running")) return;
  const btnW = noBtn.offsetWidth || 100;
  const btnH = noBtn.offsetHeight || 55;
  const maxX = Math.max(12, askArena.clientWidth - btnW - 12);
  const maxY = Math.max(14, askArena.clientHeight - btnH - 14);
  const curLeft = parseFloat(noBtn.style.left) || 12;
  const curTop = parseFloat(noBtn.style.top) || maxY;
  noBtn.style.left = `${Math.min(Math.max(12, curLeft), maxX)}px`;
  noBtn.style.top = `${Math.min(Math.max(14, curTop), maxY)}px`;
});

yesBtn.addEventListener("click", (e) => {
  const rect = yesBtn.getBoundingClientRect();
  spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
  tryStartMusic();
  showScreen("screen-planner");
});

// Step 3: Planner Rendering & State
function hasMovieSelected() {
  return [...state.selectedIds].some((id) => {
    const place = PLACES.find((p) => p.id === id);
    return place && place.category === "movie";
  });
}

function updatePickedUI() {
  const count = state.selectedIds.size + (state.customPlace.trim() ? 1 : 0);
  if (count === 0) {
    pickedCount.textContent = "Pick 1 or more";
    pickedCount.classList.remove("has-picks");
  } else {
    pickedCount.textContent = `${count} selected ✓`;
    pickedCount.classList.add("has-picks");
  }

  theatreBox.classList.toggle("hidden", !hasMovieSelected());
}

function renderPlaces() {
  const visible = PLACES.filter(
    (item) => state.filter === "all" || item.category === state.filter
  );

  placesGrid.innerHTML = "";
  visible.forEach((place) => {
    const isSelected = state.selectedIds.has(place.id);
    const card = document.createElement("button");
    card.type = "button";
    card.className = `place-card${isSelected ? " selected" : ""}`;
    card.setAttribute("aria-pressed", String(isSelected));
    card.innerHTML = `
      <div class="place-top">
        <span class="place-emoji" aria-hidden="true">${place.emoji}</span>
        <span class="place-tag">${isSelected ? "Selected ✓" : place.badge}</span>
      </div>
      <div class="place-name">${place.name}</div>
      <div class="place-area">${place.area}</div>
      <div class="place-desc">${place.desc}</div>
    `;

    card.addEventListener("click", () => {
      if (state.selectedIds.has(place.id)) {
        state.selectedIds.delete(place.id);
      } else {
        state.selectedIds.add(place.id);
      }
      formError.textContent = "";
      renderPlaces();
      updatePickedUI();
    });

    placesGrid.appendChild(card);
  });
}

function renderTheatres() {
  theatreChips.innerHTML = "";
  THEATRES.forEach((theatre) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `choice-chip${state.selectedTheatre === theatre ? " active" : ""}`;
    btn.textContent = theatre;
    btn.addEventListener("click", () => {
      state.selectedTheatre = theatre;
      renderTheatres();
    });
    theatreChips.appendChild(btn);
  });
}

// Category Filter Tabs
document.querySelectorAll(".tab-btn").forEach((tab) => {
  tab.addEventListener("click", () => {
    state.filter = tab.dataset.filter;
    document.querySelectorAll(".tab-btn").forEach((other) => {
      const active = other === tab;
      other.classList.toggle("active", active);
      other.setAttribute("aria-selected", String(active));
    });
    renderPlaces();
  });
});

customPlaceInput.addEventListener("input", () => {
  state.customPlace = customPlaceInput.value;
  formError.textContent = "";
  updatePickedUI();
});

noteInput.addEventListener("input", () => {
  state.note = noteInput.value;
});

// Date Helpers (local timezone safe)
function formatLocalISO(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatReadableDate(isoStr) {
  if (!isoStr) return "";
  const [y, m, d] = isoStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatReadableTime(hhmm) {
  if (!hhmm) return "";
  const [hStr, mStr] = hhmm.split(":");
  const h24 = Number(hStr);
  const period = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 || 12;
  return `${h12}:${mStr} ${period}`;
}

function buildQuickDates() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const offsets = [
    { add: 0, prefix: "Today" },
    { add: 1, prefix: "Tomorrow" },
    { add: 2, prefix: null },
    { add: 3, prefix: null },
    { add: 4, prefix: null },
  ];

  // Add upcoming weekend if not already covered
  dateInput.min = formatLocalISO(today);
  quickDatesEl.innerHTML = "";

  offsets.forEach(({ add, prefix }) => {
    const dt = new Date(today);
    dt.setDate(today.getDate() + add);
    const iso = formatLocalISO(dt);
    const shortLabel = dt.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
    const label = prefix ? `${prefix} · ${shortLabel}` : shortLabel;

    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "choice-chip";
    chip.dataset.date = iso;
    chip.textContent = label;
    chip.addEventListener("click", () => {
      state.date = iso;
      dateInput.value = iso;
      formError.textContent = "";
      syncDateChips();
    });
    quickDatesEl.appendChild(chip);
  });
}

function syncDateChips() {
  quickDatesEl.querySelectorAll(".choice-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.date === state.date);
  });
}

function buildQuickTimes() {
  quickTimesEl.innerHTML = "";
  QUICK_TIMES.forEach(({ value, label }) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "choice-chip";
    chip.dataset.time = value;
    chip.textContent = label;
    chip.addEventListener("click", () => {
      state.time = value;
      timeInput.value = value;
      formError.textContent = "";
      syncTimeChips();
    });
    quickTimesEl.appendChild(chip);
  });
}

function syncTimeChips() {
  quickTimesEl.querySelectorAll(".choice-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.time === state.time);
  });
}

dateInput.addEventListener("change", () => {
  state.date = dateInput.value;
  formError.textContent = "";
  syncDateChips();
});

timeInput.addEventListener("change", () => {
  state.time = timeInput.value;
  formError.textContent = "";
  syncTimeChips();
});

// Build Summary + Ticket
function getSelectedPlanSummary() {
  const chosenNames = [...state.selectedIds]
    .map((id) => PLACES.find((p) => p.id === id))
    .filter(Boolean)
    .map((p) => p.name);

  if (state.customPlace.trim()) {
    chosenNames.push(state.customPlace.trim());
  }
  return chosenNames.join(" + ");
}

function buildInviteMessage() {
  const plan = getSelectedPlanSummary();
  const dateText = formatReadableDate(state.date);
  const timeText = formatReadableTime(state.time);
  const lines = [
    `Yes! Let's go out 💖`,
    `📍 Plan: ${plan} (Itanagar)`,
  ];
  if (hasMovieSelected()) {
    lines.push(`🎬 Cinema: ${state.selectedTheatre}`);
  }
  lines.push(`📅 Date: ${dateText}`);
  lines.push(`⏰ Time: ${timeText}`);
  if (state.note.trim()) {
    lines.push(`💌 Note: ${state.note.trim()}`);
  }
  return lines.join("\n");
}

confirmPlanBtn.addEventListener("click", () => {
  const planText = getSelectedPlanSummary();
  if (!planText) {
    formError.textContent = "Pick at least one place or movie in Itanagar first 💖";
    return;
  }
  if (!state.date) {
    formError.textContent = "Pick which day works for you 📅";
    return;
  }
  if (!state.time) {
    formError.textContent = "Pick a time that works best ⏰";
    return;
  }

  formError.textContent = "";

  ticketPlanEl.textContent = planText;
  if (hasMovieSelected()) {
    ticketTheatreRow.classList.remove("hidden");
    ticketTheatreEl.textContent = state.selectedTheatre;
  } else {
    ticketTheatreRow.classList.add("hidden");
  }

  ticketDateEl.textContent = formatReadableDate(state.date);
  ticketTimeEl.textContent = formatReadableTime(state.time);

  if (state.note.trim()) {
    ticketNoteRow.classList.remove("hidden");
    ticketNoteEl.textContent = state.note.trim();
  } else {
    ticketNoteRow.classList.add("hidden");
  }

  const encodedMsg = encodeURIComponent(buildInviteMessage());
  whatsappBtn.href = waNumber
    ? `https://wa.me/${waNumber}?text=${encodedMsg}`
    : `https://wa.me/?text=${encodedMsg}`;

  const btnRect = confirmPlanBtn.getBoundingClientRect();
  spawnHeartBurst(btnRect.left + btnRect.width / 2, btnRect.top, 20);
  showScreen("screen-ticket");
});

function fallbackCopyText(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(ta);
  return ok;
}

copyBtn.addEventListener("click", async () => {
  const msg = buildInviteMessage();
  let copied = false;
  try {
    await navigator.clipboard.writeText(msg);
    copied = true;
  } catch {
    copied = fallbackCopyText(msg);
  }
  copyBtn.textContent = copied ? "Copied! ✓" : "Tap & hold text to copy";
  setTimeout(() => {
    copyBtn.textContent = "📋 Copy Invite";
  }, 2000);
});

editPlanBtn.addEventListener("click", () => {
  showScreen("screen-planner");
});

// Download cute Ticket PNG generated locally via Canvas
function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  return lines;
}

saveTicketBtn.addEventListener("click", () => {
  const canvas = document.createElement("canvas");
  canvas.width = 760;
  const measureCtx = canvas.getContext("2d");
  measureCtx.font = "bold 21px sans-serif";

  const rows = [
    ["THE PLAN:", getSelectedPlanSummary()],
    ...(hasMovieSelected() ? [["CINEMA:", state.selectedTheatre]] : []),
    ["DATE:", formatReadableDate(state.date)],
    ["TIME:", formatReadableTime(state.time)],
    ...(state.note.trim() ? [["NOTE:", state.note.trim()]] : []),
  ];

  const preparedRows = rows.map(([label, val]) => {
    const wrapped = wrapText(measureCtx, val, 495).slice(0, 3);
    const height = Math.max(44, wrapped.length * 27 + 16);
    return { label, wrapped, height };
  });

  const rowsTotalHeight = preparedRows.reduce((sum, r) => sum + r.height, 0);
  const footerLineY = Math.max(368, 132 + rowsTotalHeight + 18);
  canvas.height = footerLineY + 92;

  const ctx = canvas.getContext("2d");

  // Outer pastel pink background
  ctx.fillStyle = "#fcebf0";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Ticket card
  ctx.fillStyle = "#fffdfb";
  ctx.fillRect(28, 28, 704, canvas.height - 56);
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#cf5c58";
  ctx.strokeRect(28, 28, 704, canvas.height - 56);

  // Top header bar
  ctx.fillStyle = "#f3d1d9";
  ctx.fillRect(31, 31, 698, 58);
  ctx.fillStyle = "#cf5c58";
  ctx.fillRect(28, 88, 704, 4);

  ctx.fillStyle = "#9e3936";
  ctx.font = "bold 24px monospace";
  ctx.fillText("ADMIT TWO  ♥  DATE TICKET", 54, 68);
  ctx.fillText("ITANAGAR", 590, 68);

  // Rows
  let y = 142;
  preparedRows.forEach(({ label, wrapped, height }) => {
    ctx.fillStyle = "#844857";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(label, 54, y);

    ctx.fillStyle = "#4a101d";
    ctx.font = "bold 21px sans-serif";
    wrapped.forEach((ln, idx) => {
      ctx.fillText(ln, 185, y + idx * 27);
    });
    y += height;
  });

  // Footer
  ctx.fillStyle = "#f3d1d9";
  ctx.fillRect(54, footerLineY, 652, 2);
  ctx.fillStyle = "#44a862";
  ctx.font = "bold 22px monospace";
  ctx.fillText("STATUS: CONFIRMED ✓", 54, footerLineY + 37);

  ctx.fillStyle = "#cf5c58";
  ctx.textAlign = "right";
  ctx.fillText(ticketGuestsEl.textContent, 706, footerLineY + 37);
  ctx.textAlign = "left";

  const link = document.createElement("a");
  link.download = "itanagar-date-ticket.png";
  link.href = canvas.toDataURL("image/png");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

// Initialize
renderPlaces();
renderTheatres();
buildQuickDates();
buildQuickTimes();
updatePickedUI();
syncMusicUI();
