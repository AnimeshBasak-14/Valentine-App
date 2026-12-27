// Curated Ziro Valley places to visit, restaurants & New Year vibes (30 Dec 2026 – 1 Jan 2027)
const TRIP_DATE_RANGE = "30 Dec 2026 – 1 Jan 2027 (New Year)";

const DAYS = [
  {
    key: "day1",
    shortTitle: "Day 1 · 30 Dec",
    ticketLabel: "DAY 1 · 30 DEC",
    subtitle: "Arrival & Cozy Start",
    fallback: "Scenic drive, check-in & cozy evening",
  },
  {
    key: "day2",
    shortTitle: "Day 2 · 31 Dec",
    ticketLabel: "DAY 2 · 31 DEC",
    subtitle: "Explore & NYE",
    fallback: "Explore Ziro Valley & New Year’s Eve celebration",
  },
  {
    key: "day3",
    shortTitle: "Day 3 · 1 Jan",
    ticketLabel: "DAY 3 · 1 JAN",
    subtitle: "New Year & Return",
    fallback: "New Year morning & relaxed drive back",
  },
];

const PLACES = [
  // Places to Visit in Ziro
  {
    id: "kile-pakho",
    category: "visit",
    emoji: "🏔️",
    name: "Kile Pakho Viewpoint",
    area: "Ridge · ~7 km from Hapoli",
    desc: "Panoramic views of Ziro paddy fields on one side & Himalayan snow peaks on the other",
    badge: "Viewpoint",
  },
  {
    id: "ziro-putu",
    category: "visit",
    emoji: "🌅",
    name: "Ziro Putu (Myoko Hill)",
    area: "Near Hapoli",
    desc: "Peaceful historic hillock famous for golden sunrise & misty valley views",
    badge: "Sunrise",
  },
  {
    id: "siikhe-lake",
    category: "visit",
    emoji: "🌲",
    name: "Siikhe Lake & Pine Grove",
    area: "Near Hapoli",
    desc: "Quiet forest lake framed by towering pines — ideal for slow walks & photos",
    badge: "Nature",
  },
  {
    id: "apatani-villages",
    category: "visit",
    emoji: "🏡",
    name: "Hong & Hari Apatani Villages",
    area: "Ziro Plateau",
    desc: "Walk through bamboo groves, wooden stilt houses & heritage paddy-fish fields",
    badge: "Heritage",
  },
  {
    id: "meghna-cave",
    category: "visit",
    emoji: "🌿",
    name: "Meghna Cave Temple",
    area: "~5,000 ft Hilltop",
    desc: "Ancient hillside cave surrounded by dense bamboo woods & valley views",
    badge: "Scenic",
  },
  {
    id: "kardo-hills",
    category: "visit",
    emoji: "⛰️",
    name: "Kardo Hills Shiva Linga",
    area: "~5 km from Hapoli",
    desc: "Famous 25-ft natural rock formation nestled inside tranquil pine hills",
    badge: "Landmark",
  },
  {
    id: "zmf-grounds",
    category: "visit",
    emoji: "🎶",
    name: "Ziro Festival Grounds",
    area: "Biiri · Old Ziro",
    desc: "Open misty meadows backed by pine ridges — a breezy afternoon stroll",
    badge: "Meadow",
  },
  {
    id: "pange-talley",
    category: "visit",
    emoji: "🍃",
    name: "Pange / Talley Valley Edge",
    area: "~25 km from Ziro",
    desc: "Lush silver-fir & bamboo trail for crisp winter air & quiet mountain scenery",
    badge: "Forest Trail",
  },

  // Restaurants, Cafés & Local Food in Ziro
  {
    id: "naara-aaba",
    category: "food",
    emoji: "🍷",
    name: "Naara Aaba Winery",
    area: "Hong Village, Ziro",
    desc: "India’s first organic kiwi winery — cozy tasting session & vineyard views",
    badge: "Must-Try ✨",
  },
  {
    id: "ziro-degree",
    category: "food",
    emoji: "☕",
    name: "Ziro Degree",
    area: "MG Road, Hapoli",
    desc: "Popular cozy café hangout with hot coffee, comfort food & great music",
    badge: "Café",
  },
  {
    id: "bliss-bistro",
    category: "food",
    emoji: "🥐",
    name: "Bliss Bistro",
    area: "MG Road, Hapoli",
    desc: "Warm little bistro for hot beverages, quick bites & winter town strolls",
    badge: "Cozy",
  },
  {
    id: "good-vibes-cafe",
    category: "food",
    emoji: "🫖",
    name: "Good Vibes Cafe",
    area: "MG Road, Hapoli",
    desc: "Laid-back coffee spot to warm up, talk & watch the town go by",
    badge: "Chill",
  },
  {
    id: "hotel-zimin",
    category: "food",
    emoji: "🍲",
    name: "Hotel Zimin Restaurant",
    area: "NH-13, Hapoli",
    desc: "Sit-down dinner spot for steaming Thukpa, North Indian classics & local dishes",
    badge: "Dinner",
  },
  {
    id: "blue-pine",
    category: "food",
    emoji: "🥟",
    name: "Blue Pine Restaurant",
    area: "Hapoli Town",
    desc: "Local favourite for piping hot momos, noodles & comforting mountain meals",
    badge: "Momos",
  },
  {
    id: "apatani-kitchen",
    category: "food",
    emoji: "🍛",
    name: "Apatani Kitchen & Homestay",
    area: "Old Ziro / Hong",
    desc: "Authentic woodfire Apatani meal — bamboo shoots, local herbs & organic rice",
    badge: "Local Food",
  },
  {
    id: "siiro-resort-dining",
    category: "food",
    emoji: "🌲",
    name: "Siiro Resort Valley Dining",
    area: "Siiro Village",
    desc: "Peaceful lunch or early dinner overlooking pine trees & misty rice fields",
    badge: "Scenic Food",
  },

  // NYE & Cozy Vibes
  {
    id: "bonfire-night",
    category: "vibe",
    emoji: "🔥",
    name: "Bonfire & Acoustic Night",
    area: "Resort / Homestay",
    desc: "Crackling woodfire, warm drinks & New Year’s Eve music under the stars",
    badge: "NYE Special",
  },
  {
    id: "kiwi-wine-evening",
    category: "vibe",
    emoji: "🥂",
    name: "Kiwi Wine & Cozy Dinner",
    area: "Ziro Valley",
    desc: "Slow winter evening sipping local kiwi or plum wine wrapped in blankets",
    badge: "Romantic",
  },
  {
    id: "first-sunrise-2027",
    category: "vibe",
    emoji: "✨",
    name: "First Sunrise of 2027",
    area: "Ziro Putu / Kile Pakho",
    desc: "Catching Jan 1’s first morning light over the misty valley together",
    badge: "Jan 1",
  },
  {
    id: "hapoli-market-walk",
    category: "vibe",
    emoji: "🧣",
    name: "Hapoli Market & Shawl Hunt",
    area: "Hapoli Town",
    desc: "Browsing handwoven Apatani shawls, bamboo crafts & hot tea stalls",
    badge: "Stroll",
  },
];

const SUGGESTED_PLAN = {
  day1: ["siikhe-lake", "ziro-degree", "bonfire-night"],
  day2: ["kile-pakho", "apatani-villages", "naara-aaba", "apatani-kitchen", "kiwi-wine-evening"],
  day3: ["first-sunrise-2027", "ziro-putu", "bliss-bistro"],
};

const QUICK_TIMES = [
  { value: "06:30", label: "6:30 AM · Early Sunrise" },
  { value: "08:30", label: "8:30 AM · Road Trip" },
  { value: "10:30", label: "10:30 AM · Relaxed Start" },
  { value: "13:00", label: "1:00 PM · Afternoon Drive" },
];

const STAY_OPTIONS = [
  "Pine View Resort 🌲",
  "Apatani Homestay 🏡",
  "Bonfire Cottage 🔥",
  "Surprise Me 💖",
];

const NYE_OPTIONS = [
  "Bonfire & Stargazing 🔥✨",
  "Kiwi Wine & Slow Music 🍷🎶",
  "Cozy Cuddles & Countdown 🥂💖",
  "Town Stroll & Lights 🎆",
];

const DODGE_LINES = [
  "Wait—wrong button, Rosgulla! 👉",
  "Nice try, Ipshita 😭",
  "That button refuses to miss New Year 💨",
  "My No button is too cold for winter 🥺",
  "Okay now you're just chasing it 😂",
  "Just tap Yes — Ziro is waiting for you! 💖",
];

// State
const state = {
  activeDay: "day1",
  filter: "all",
  itinerary: {
    day1: [],
    day2: [],
    day3: [],
  },
  departureTime: "",
  stayVibe: STAY_OPTIONS[0],
  nyeVibe: NYE_OPTIONS[0],
  note: "",
  dodges: 0,
  lastTouchDodgeAt: 0,
};

// Optional URL customization: ?to=Name&from=YourName&wa=91XXXXXXXXXX
const DEFAULT_WA_NUMBER = "917005770872";
const DEFAULT_TO_NAME = "Ipshita";
const DEFAULT_NICKNAME = "Rosgulla";
const params = new URLSearchParams(window.location.search);
const customTo = (params.get("to") || "").trim();
const toName = customTo || DEFAULT_TO_NAME;
const nickname = customTo ? "" : DEFAULT_NICKNAME;
const fromName = (params.get("from") || "").trim();
const waNumber = (params.get("wa") || DEFAULT_WA_NUMBER).replace(/\D/g, "");

const SONGS = [
  {
    id: "zubeen-moiu-tumar",
    videoId: "praIr5Dlc9c",
    title: "Tumi Mor Moiu Tumar",
    artist: "Zubeen Garg",
    chipLabel: "Zubeen · Tumi Mor Moiu Tumar",
  },
  {
    id: "tanmoy-moi-tumar",
    videoId: "Nt8sZLso98I",
    title: "Moi Tumar",
    artist: "Tanmoy Saikia",
    chipLabel: "Tanmoy · Moi Tumar",
  },
];

const musicState = {
  currentTrack: SONGS[0],
  wantPlay: false,
  isPlaying: false,
  ytReady: false,
  player: null,
};

// DOM
const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");
const musicDrawer = document.getElementById("music-drawer");
const musicTrackTitle = document.getElementById("music-track-title");
const musicCloseBtn = document.getElementById("music-close-btn");
const musicTracksEl = document.getElementById("music-tracks");

const openEnvelopeBtn = document.getElementById("open-envelope-btn");
const askArena = document.getElementById("ask-arena");
const askTitle = document.getElementById("ask-title");
const askEyebrow = document.getElementById("ask-eyebrow");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const dodgeNote = document.getElementById("dodge-note");

const pickedCount = document.getElementById("picked-count");
const activeDayBanner = document.getElementById("active-day-banner");
const suggestPlanBtn = document.getElementById("suggest-plan-btn");
const clearPlanBtn = document.getElementById("clear-plan-btn");
const placesGrid = document.getElementById("places-grid");
const customPlaceLabel = document.getElementById("custom-place-label");
const customPlaceInput = document.getElementById("custom-place");
const addCustomBtn = document.getElementById("add-custom-btn");
const itineraryDaysEl = document.getElementById("itinerary-days");

const quickTimesEl = document.getElementById("quick-times");
const timeInput = document.getElementById("time-input");
const stayChipsEl = document.getElementById("stay-chips");
const nyeChipsEl = document.getElementById("nye-chips");
const noteInput = document.getElementById("note-input");
const formError = document.getElementById("form-error");
const confirmPlanBtn = document.getElementById("confirm-plan-btn");

const ticketDepartureEl = document.getElementById("ticket-departure");
const yayHeadingEl = document.getElementById("yay-heading");
const ticketHeadingEl = document.getElementById("ticket-heading");
const ticketStayEl = document.getElementById("ticket-stay");
const ticketDay1El = document.getElementById("ticket-day1");
const ticketDay2El = document.getElementById("ticket-day2");
const ticketDay3El = document.getElementById("ticket-day3");
const ticketNyeEl = document.getElementById("ticket-nye");
const ticketNoteRow = document.getElementById("ticket-note-row");
const ticketNoteEl = document.getElementById("ticket-note");
const ticketGuestsEl = document.getElementById("ticket-guests");
const whatsappBtn = document.getElementById("whatsapp-btn");
const copyBtn = document.getElementById("copy-btn");
const saveTicketBtn = document.getElementById("save-ticket-btn");
const editPlanBtn = document.getElementById("edit-plan-btn");

// Apply name personalization
if (customTo) {
  askEyebrow.textContent = `Hey ${toName}, Ziro New Year Escape 🏔️`;
  askTitle.textContent = `Will you come on 30/12/26 till 1st Jan to celebrate New Year?`;
  if (yayHeadingEl) yayHeadingEl.textContent = `Yippeeee, ${toName}! 💖`;
  if (ticketHeadingEl) ticketHeadingEl.textContent = `Ziro with ${toName}! 💖`;
} else {
  askEyebrow.textContent = `Hey ${toName} (my ${nickname}) · Ziro Valley 🏔️`;
}

if (customTo && fromName) {
  ticketGuestsEl.textContent = `${toName.toUpperCase()} & ${fromName.toUpperCase()}`;
} else if (customTo) {
  ticketGuestsEl.textContent = `${toName.toUpperCase()} & ME`;
} else if (fromName) {
  ticketGuestsEl.textContent = `${nickname.toUpperCase()} & ${fromName.toUpperCase()}`;
} else {
  ticketGuestsEl.textContent = `${toName.toUpperCase()} (${nickname.toUpperCase()}) & ME`;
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

// Music Control (Official YouTube IFrame API: Zubeen Garg / Moi Tumar)
function renderMusicTracks() {
  if (!musicTracksEl) return;
  musicTracksEl.innerHTML = "";
  SONGS.forEach((song) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `music-track-chip${musicState.currentTrack.id === song.id ? " active" : ""}`;
    btn.textContent = song.chipLabel;
    btn.addEventListener("click", () => switchTrack(song));
    musicTracksEl.appendChild(btn);
  });
}

function syncMusicUI() {
  const active = musicState.isPlaying || musicState.wantPlay;
  musicToggle.classList.toggle("playing", musicState.isPlaying);
  musicToggle.setAttribute("aria-pressed", String(active));

  if (musicState.isPlaying) {
    musicLabel.textContent = `♪ ${musicState.currentTrack.title}`;
  } else if (musicState.wantPlay) {
    musicLabel.textContent = "♪ Song: Ready";
  } else {
    musicLabel.textContent = "Song: Off";
  }

  if (musicTrackTitle) {
    musicTrackTitle.textContent = `♪ ${musicState.currentTrack.title} · ${musicState.currentTrack.artist}`;
  }
  if (musicDrawer) {
    musicDrawer.classList.toggle("is-standby", !active);
  }
}

function startMusic() {
  musicState.wantPlay = true;
  if (musicState.ytReady && musicState.player) {
    try {
      musicState.player.unMute();
      musicState.player.setVolume(70);
      musicState.player.playVideo();
    } catch {
      // Fallback: drawer remains visible so user can tap play directly
    }
  }
  syncMusicUI();
}

function pauseMusic() {
  musicState.wantPlay = false;
  musicState.isPlaying = false;
  if (musicState.ytReady && musicState.player) {
    try {
      musicState.player.pauseVideo();
    } catch {
      // Ignore if player not initialized
    }
  }
  syncMusicUI();
}

function tryStartMusic() {
  if (musicState.isPlaying || musicState.wantPlay) return;
  startMusic();
}

function switchTrack(song) {
  musicState.currentTrack = song;
  musicState.wantPlay = true;
  renderMusicTracks();
  if (musicState.ytReady && musicState.player) {
    try {
      musicState.player.loadVideoById({ videoId: song.videoId });
      musicState.player.unMute();
      musicState.player.setVolume(70);
    } catch {
      // Ignore
    }
  }
  syncMusicUI();
}

function initYouTubePlayer() {
  if (musicState.player || !window.YT || !window.YT.Player) return;
  musicState.player = new window.YT.Player("yt-player", {
    width: "220",
    height: "124",
    videoId: musicState.currentTrack.videoId,
    playerVars: {
      autoplay: 0,
      controls: 1,
      playsinline: 1,
      rel: 0,
      modestbranding: 1,
      loop: 1,
      playlist: musicState.currentTrack.videoId,
    },
    events: {
      onReady: (event) => {
        musicState.ytReady = true;
        try {
          event.target.setVolume(70);
          if (musicState.wantPlay) {
            event.target.unMute();
            event.target.playVideo();
          }
        } catch {
          // Ignore mobile autoplay restriction; drawer stays accessible
        }
        syncMusicUI();
      },
      onStateChange: (event) => {
        const YTState = window.YT && window.YT.PlayerState;
        if (!YTState) return;
        if (event.data === YTState.PLAYING) {
          musicState.isPlaying = true;
          musicState.wantPlay = true;
          syncMusicUI();
        } else if (event.data === YTState.PAUSED) {
          musicState.isPlaying = false;
          syncMusicUI();
        } else if (event.data === YTState.ENDED) {
          try {
            event.target.playVideo();
          } catch {
            // Ignore
          }
        }
      },
      onError: () => {
        musicState.isPlaying = false;
        if (musicTrackTitle) {
          musicTrackTitle.textContent = "♪ Tap switch song or play on YouTube";
        }
      },
    },
  });
}

window.onYouTubeIframeAPIReady = initYouTubePlayer;

musicToggle.addEventListener("click", () => {
  if (musicState.isPlaying || musicState.wantPlay) {
    pauseMusic();
  } else {
    startMusic();
  }
});

if (musicCloseBtn) {
  musicCloseBtn.addEventListener("click", pauseMusic);
}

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

yesBtn.addEventListener("click", () => {
  const rect = yesBtn.getBoundingClientRect();
  spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
  tryStartMusic();
  showScreen("screen-planner");
});

// Step 3: Itinerary Helpers & Rendering
function getDayMeta(dayKey) {
  return DAYS.find((d) => d.key === dayKey) || DAYS[0];
}

function getSpotById(id) {
  return PLACES.find((p) => p.id === id);
}

function getItemLabel(item) {
  if (item.type === "spot") {
    const spot = getSpotById(item.id);
    return spot ? spot.name : item.id;
  }
  return item.text;
}

function getTotalStopCount() {
  return DAYS.reduce((sum, d) => sum + state.itinerary[d.key].length, 0);
}

function getDaysContainingSpot(spotId) {
  return DAYS.filter((d) =>
    state.itinerary[d.key].some((item) => item.type === "spot" && item.id === spotId)
  );
}

function toggleSpotForActiveDay(spotId) {
  const list = state.itinerary[state.activeDay];
  const idx = list.findIndex((item) => item.type === "spot" && item.id === spotId);
  if (idx >= 0) {
    list.splice(idx, 1);
  } else {
    list.push({ type: "spot", id: spotId });
  }
  formError.textContent = "";
  renderAllPlanner();
}

function addCustomSpot(rawText) {
  const clean = rawText.trim();
  if (!clean) return false;
  const list = state.itinerary[state.activeDay];
  const duplicate = list.some(
    (item) => item.type === "custom" && item.text.toLowerCase() === clean.toLowerCase()
  );
  if (!duplicate) {
    list.push({ type: "custom", text: clean });
  }
  customPlaceInput.value = "";
  formError.textContent = "";
  renderAllPlanner();
  return true;
}

function setActiveDay(dayKey) {
  state.activeDay = dayKey;
  document.querySelectorAll(".day-tab").forEach((tab) => {
    const active = tab.dataset.day === dayKey;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  renderAllPlanner();
}

function updatePickedUI() {
  const total = getTotalStopCount();
  if (total === 0) {
    pickedCount.textContent = "Pick 1 or more";
    pickedCount.classList.remove("has-picks");
  } else {
    pickedCount.textContent = `${total} stop${total === 1 ? "" : "s"} picked ✓`;
    pickedCount.classList.add("has-picks");
  }

  clearPlanBtn.classList.toggle("hidden", total === 0);

  DAYS.forEach((d) => {
    const badge = document.getElementById(`count-${d.key}`);
    if (badge) {
      badge.textContent = String(state.itinerary[d.key].length);
    }
  });

  const activeMeta = getDayMeta(state.activeDay);
  activeDayBanner.textContent = `Adding to ${activeMeta.shortTitle} (${activeMeta.subtitle})`;
  customPlaceLabel.textContent = `✨ Add a custom place, food or note to ${activeMeta.shortTitle}`;
}

function renderPlaces() {
  const visible = PLACES.filter(
    (item) => state.filter === "all" || item.category === state.filter
  );

  placesGrid.innerHTML = "";
  visible.forEach((place) => {
    const daysWithSpot = getDaysContainingSpot(place.id);
    const onActiveDay = daysWithSpot.some((d) => d.key === state.activeDay);
    const otherDay = daysWithSpot.find((d) => d.key !== state.activeDay);

    const card = document.createElement("button");
    card.type = "button";
    card.className = `place-card${onActiveDay ? " selected" : ""}${!onActiveDay && otherDay ? " picked-other" : ""}`;
    card.setAttribute("aria-pressed", String(onActiveDay));

    const top = document.createElement("div");
    top.className = "place-top";

    const emoji = document.createElement("span");
    emoji.className = "place-emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = place.emoji;

    const tag = document.createElement("span");
    tag.className = "place-tag";
    if (onActiveDay) {
      tag.textContent = `${getDayMeta(state.activeDay).shortTitle.split("·")[0].trim()} ✓`;
    } else if (otherDay) {
      tag.textContent = `On ${otherDay.shortTitle.split("·")[0].trim()}`;
    } else {
      tag.textContent = place.badge;
    }

    top.append(emoji, tag);

    const name = document.createElement("div");
    name.className = "place-name";
    name.textContent = place.name;

    const area = document.createElement("div");
    area.className = "place-area";
    area.textContent = place.area;

    const desc = document.createElement("div");
    desc.className = "place-desc";
    desc.textContent = place.desc;

    card.append(top, name, area, desc);
    card.addEventListener("click", () => toggleSpotForActiveDay(place.id));
    placesGrid.appendChild(card);
  });
}

function renderItineraryPreview() {
  itineraryDaysEl.innerHTML = "";

  DAYS.forEach((dayMeta) => {
    const items = state.itinerary[dayMeta.key];
    const row = document.createElement("div");
    row.className = `itinerary-day-row${state.activeDay === dayMeta.key ? " active" : ""}`;

    const headerBtn = document.createElement("button");
    headerBtn.type = "button";
    headerBtn.className = "itinerary-day-head";
    headerBtn.addEventListener("click", () => setActiveDay(dayMeta.key));

    const titleSpan = document.createElement("span");
    titleSpan.className = "itinerary-day-name";
    titleSpan.textContent = `${dayMeta.shortTitle} · ${dayMeta.subtitle}`;

    const statusSpan = document.createElement("span");
    statusSpan.className = "itinerary-day-action";
    statusSpan.textContent = state.activeDay === dayMeta.key ? "Editing ▾" : "Edit";

    headerBtn.append(titleSpan, statusSpan);
    row.appendChild(headerBtn);

    const listWrap = document.createElement("div");
    listWrap.className = "itinerary-chips";

    if (items.length === 0) {
      const empty = document.createElement("span");
      empty.className = "itinerary-empty";
      empty.textContent = `No stops yet — tap cards above to add to ${dayMeta.shortTitle.split("·")[0].trim()}`;
      listWrap.appendChild(empty);
    } else {
      items.forEach((item, index) => {
        const chip = document.createElement("span");
        chip.className = "itinerary-chip";

        const label = document.createElement("span");
        label.textContent = getItemLabel(item);

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "itinerary-remove";
        removeBtn.setAttribute("aria-label", `Remove ${getItemLabel(item)} from ${dayMeta.shortTitle}`);
        removeBtn.textContent = "×";
        removeBtn.addEventListener("click", () => {
          state.itinerary[dayMeta.key].splice(index, 1);
          renderAllPlanner();
        });

        chip.append(label, removeBtn);
        listWrap.appendChild(chip);
      });
    }

    row.appendChild(listWrap);
    itineraryDaysEl.appendChild(row);
  });
}

function renderAllPlanner() {
  updatePickedUI();
  renderPlaces();
  renderItineraryPreview();
}

// Day Tab clicks
document.querySelectorAll(".day-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    setActiveDay(tab.dataset.day);
  });
});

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

// Suggest & Clear Plan controls
suggestPlanBtn.addEventListener("click", () => {
  DAYS.forEach((d) => {
    const customOnly = state.itinerary[d.key].filter((item) => item.type === "custom");
    const suggested = (SUGGESTED_PLAN[d.key] || []).map((id) => ({ type: "spot", id }));
    state.itinerary[d.key] = [...suggested, ...customOnly];
  });

  if (!state.departureTime) {
    state.departureTime = "08:30";
    timeInput.value = "08:30";
    syncTimeChips();
  }
  formError.textContent = "";
  renderAllPlanner();
});

clearPlanBtn.addEventListener("click", () => {
  DAYS.forEach((d) => {
    state.itinerary[d.key] = [];
  });
  formError.textContent = "";
  renderAllPlanner();
});

// Custom spot additions
addCustomBtn.addEventListener("click", () => {
  addCustomSpot(customPlaceInput.value);
});

customPlaceInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addCustomSpot(customPlaceInput.value);
  }
});

noteInput.addEventListener("input", () => {
  state.note = noteInput.value;
});

// Departure Time, Stay & NYE Preference Chips
function formatReadableTime(hhmm) {
  if (!hhmm) return "";
  const [hStr, mStr] = hhmm.split(":");
  const h24 = Number(hStr);
  const period = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 || 12;
  return `${h12}:${mStr} ${period}`;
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
      state.departureTime = value;
      timeInput.value = value;
      formError.textContent = "";
      syncTimeChips();
    });
    quickTimesEl.appendChild(chip);
  });
}

function syncTimeChips() {
  quickTimesEl.querySelectorAll(".choice-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.time === state.departureTime);
  });
}

function renderChoiceChips(container, options, currentVal, onSelect) {
  container.innerHTML = "";
  options.forEach((opt) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `choice-chip${currentVal === opt ? " active" : ""}`;
    chip.textContent = opt;
    chip.addEventListener("click", () => onSelect(opt));
    container.appendChild(chip);
  });
}

function renderStayChips() {
  renderChoiceChips(stayChipsEl, STAY_OPTIONS, state.stayVibe, (val) => {
    state.stayVibe = val;
    renderStayChips();
  });
}

function renderNyeChips() {
  renderChoiceChips(nyeChipsEl, NYE_OPTIONS, state.nyeVibe, (val) => {
    state.nyeVibe = val;
    renderNyeChips();
  });
}

timeInput.addEventListener("change", () => {
  state.departureTime = timeInput.value;
  formError.textContent = "";
  syncTimeChips();
});

// Build Summary + Ticket
function getDaySummary(dayKey) {
  const items = state.itinerary[dayKey];
  if (!items.length) {
    return getDayMeta(dayKey).fallback;
  }
  return items.map(getItemLabel).join(" → ");
}

function buildInviteMessage() {
  const depTime = formatReadableTime(state.departureTime);
  const whoLabel = nickname ? `${toName} (${nickname})` : toName;
  const lines = [
    `Yes! ${whoLabel} is coming to Ziro for New Year! 💖🏔️`,
    `📅 Dates: ${TRIP_DATE_RANGE}`,
    `🚗 Leave (30 Dec): ${depTime}`,
    `🏡 Stay Vibe: ${state.stayVibe}`,
    `✨ Day 1 (30 Dec): ${getDaySummary("day1")}`,
    `🎆 Day 2 (31 Dec): ${getDaySummary("day2")}`,
    `🌅 Day 3 (1 Jan): ${getDaySummary("day3")}`,
    `🥂 NYE Midnight: ${state.nyeVibe}`,
  ];
  if (state.note.trim()) {
    lines.push(`💌 Note: ${state.note.trim()}`);
  }
  return lines.join("\n");
}

confirmPlanBtn.addEventListener("click", () => {
  // Commit any typed custom spot before validating
  if (customPlaceInput.value.trim()) {
    addCustomSpot(customPlaceInput.value);
  }

  if (getTotalStopCount() === 0) {
    formError.textContent = "Pick at least one place, restaurant or custom stop in Ziro 💖";
    return;
  }
  if (!state.departureTime) {
    formError.textContent = "Pick what time we should leave on 30 Dec 🚗";
    return;
  }

  formError.textContent = "";

  ticketDepartureEl.textContent = `${formatReadableTime(state.departureTime)} (30 Dec)`;
  ticketStayEl.textContent = state.stayVibe;
  ticketDay1El.textContent = getDaySummary("day1");
  ticketDay2El.textContent = getDaySummary("day2");
  ticketDay3El.textContent = getDaySummary("day3");
  ticketNyeEl.textContent = state.nyeVibe;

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
    copyBtn.textContent = "📋 Copy Itinerary";
  }, 2000);
});

editPlanBtn.addEventListener("click", () => {
  showScreen("screen-planner");
});

// Download cute Ziro Itinerary Pass PNG generated locally via Canvas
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
  measureCtx.font = "bold 20px sans-serif";

  const rows = [
    ["DATES:", TRIP_DATE_RANGE],
    ["LEAVE:", `${formatReadableTime(state.departureTime)} (30 Dec)`],
    ["STAY VIBE:", state.stayVibe],
    ["DAY 1 (30 DEC):", getDaySummary("day1")],
    ["DAY 2 (31 DEC):", getDaySummary("day2")],
    ["DAY 3 (1 JAN):", getDaySummary("day3")],
    ["NYE NIGHT:", state.nyeVibe],
    ...(state.note.trim() ? [["NOTE:", state.note.trim()]] : []),
  ];

  const preparedRows = rows.map(([label, val]) => {
    const wrapped = wrapText(measureCtx, val, 465).slice(0, 5);
    const height = Math.max(40, wrapped.length * 26 + 16);
    return { label, wrapped, height };
  });

  const rowsTotalHeight = preparedRows.reduce((sum, r) => sum + r.height, 0);
  const footerLineY = Math.max(420, 134 + rowsTotalHeight + 18);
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
  ctx.font = "bold 23px monospace";
  ctx.fillText("ADMIT TWO  ♥  ZIRO PASS", 52, 68);
  ctx.textAlign = "right";
  ctx.fillText("30 DEC – 1 JAN", 706, 68);
  ctx.textAlign = "left";

  // Rows
  let y = 138;
  preparedRows.forEach(({ label, wrapped, height }) => {
    ctx.fillStyle = "#844857";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText(label, 50, y);

    ctx.fillStyle = "#4a101d";
    ctx.font = "bold 20px sans-serif";
    wrapped.forEach((ln, idx) => {
      ctx.fillText(ln, 224, y + idx * 26);
    });
    y += height;
  });

  // Footer
  ctx.fillStyle = "#f3d1d9";
  ctx.fillRect(52, footerLineY, 656, 2);
  ctx.fillStyle = "#44a862";
  ctx.font = "bold 22px monospace";
  ctx.fillText("STATUS: CONFIRMED ✓", 52, footerLineY + 37);

  ctx.fillStyle = "#cf5c58";
  ctx.textAlign = "right";
  ctx.fillText(ticketGuestsEl.textContent, 706, footerLineY + 37);
  ctx.textAlign = "left";

  const link = document.createElement("a");
  link.download = "ziro-new-year-itinerary.png";
  link.href = canvas.toDataURL("image/png");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

// Initialize
renderAllPlanner();
buildQuickTimes();
renderStayChips();
renderNyeChips();
renderMusicTracks();
syncMusicUI();
if (window.YT && window.YT.Player) {
  initYouTubePlayer();
}
