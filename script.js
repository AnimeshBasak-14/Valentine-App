const DODGE_LINES = [
  "Wait—don’t press No, Rosgulla! 🥺",
  "I’m really, truly sorry 😭",
  "Nope, not letting you walk away mad 💨",
  "My No button refuses to let you go 💔",
  "Please accept my sorry? Look how sorry I am 👉💖",
  "Still holding on until you forgive me! 🥺✨",
  "You can chase No all day, I’m not letting go 🫂💖",
];

// State
const state = {
  dodges: 0,
  lastTouchDodgeAt: 0,
  replyNote: "",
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

// DOM
const music = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");

const openEnvelopeBtn = document.getElementById("open-envelope-btn");
const askArena = document.getElementById("ask-arena");
const askEyebrow = document.getElementById("ask-eyebrow");
const askTitle = document.getElementById("ask-title");
const askSubtitle = document.getElementById("ask-subtitle");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const noSlot = document.getElementById("no-slot");
const dodgeNote = document.getElementById("dodge-note");

const forgivenHeading = document.getElementById("forgiven-heading");
const sorryLetter = document.getElementById("sorry-letter");
const cardGuests = document.getElementById("card-guests");
const replyNoteInput = document.getElementById("reply-note-input");
const whatsappBtn = document.getElementById("whatsapp-btn");
const copyBtn = document.getElementById("copy-btn");
const replayBtn = document.getElementById("replay-btn");

const defaultSubtitle = askSubtitle.textContent;

// Apply name personalization
if (customTo) {
  askEyebrow.textContent = `Hey ${toName} 🥺`;
  if (forgivenHeading) forgivenHeading.textContent = `Thank you, ${toName}! 💖`;
  if (sorryLetter) {
    sorryLetter.textContent = `I’m truly sorry for upsetting you, ${toName}. You mean way too much to me to ever let you stay hurt. Thank you for forgiving me — big tight hug pending! 🤍✨`;
  }
} else {
  askEyebrow.textContent = `Hey ${toName} (my ${nickname}) 🥺`;
}

if (customTo && fromName) {
  cardGuests.textContent = `${toName.toUpperCase()} & ${fromName.toUpperCase()}`;
} else if (customTo) {
  cardGuests.textContent = `${toName.toUpperCase()} & ME`;
} else if (fromName) {
  cardGuests.textContent = `${nickname.toUpperCase()} & ${fromName.toUpperCase()}`;
} else {
  cardGuests.textContent = `${toName.toUpperCase()} (${nickname.toUpperCase()}) & ME`;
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
let pausedByUser = false;
let audioPlaying = false;
let playInFlight = false;

function syncMusicUI() {
  const isPlaying = audioPlaying || !music.paused;
  musicToggle.classList.toggle("playing", isPlaying);
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  if (isPlaying) {
    musicLabel.textContent = "Tumi Mur Mathu Mur";
  } else {
    musicLabel.textContent = pausedByUser ? "Song: Off" : "Tap for Song";
  }
}

function removeAutoStartListeners() {
  document.removeEventListener("click", handleFirstInteraction, true);
  document.removeEventListener("touchend", handleFirstInteraction, true);
  document.removeEventListener("keydown", handleFirstInteraction, true);
}

function tryStartMusic(overrideUserPause = false) {
  if (audioPlaying) return;
  if (pausedByUser && !overrideUserPause) return;

  music.muted = false;
  music.volume = 0.9;
  playInFlight = true;

  const playPromise = music.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => {
        playInFlight = false;
        audioPlaying = true;
        removeAutoStartListeners();
        syncMusicUI();
      })
      .catch(() => {
        playInFlight = false;
        audioPlaying = false;
        syncMusicUI();
      });
  } else {
    playInFlight = false;
    audioPlaying = !music.paused;
    syncMusicUI();
  }
}

function handleFirstInteraction(event) {
  const target = event && event.target;
  if (target && typeof target.closest === "function" && target.closest("#music-toggle")) {
    removeAutoStartListeners();
    return;
  }
  tryStartMusic(false);
}

document.addEventListener("click", handleFirstInteraction, true);
document.addEventListener("touchend", handleFirstInteraction, true);
document.addEventListener("keydown", handleFirstInteraction, true);

music.addEventListener("playing", () => {
  audioPlaying = true;
  removeAutoStartListeners();
  syncMusicUI();
});
music.addEventListener("play", syncMusicUI);
music.addEventListener("pause", () => {
  audioPlaying = false;
  syncMusicUI();
});

musicToggle.addEventListener("click", () => {
  removeAutoStartListeners();
  if (!audioPlaying && music.paused) {
    pausedByUser = false;
    tryStartMusic(true);
  } else {
    pausedByUser = true;
    audioPlaying = false;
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
  tryStartMusic(false);
  showScreen("screen-ask");
});

// Step 2: Runaway "No" Button inside #ask-arena (never lets her leave on No)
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
  const subRect = askSubtitle.getBoundingClientRect();
  const titleRect = askTitle.getBoundingClientRect();
  const btnW = noBtn.offsetWidth || 100;
  const btnH = noBtn.offsetHeight || 55;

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

    if (overlapsRect(candidateViewportRect, yesRect, 16)) {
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

  if (state.dodges >= 3) {
    const targetName = nickname || toName;
    askSubtitle.textContent = `I’m not letting go of my ${targetName} until you forgive me 🥺💖`;
  }

  // Grow Yes and shrink No gently as she tries to refuse
  const yesScale = Math.min(1 + state.dodges * 0.06, 1.38);
  const noScale = Math.max(1 - state.dodges * 0.04, 0.76);
  yesBtn.style.transform = `scale(${yesScale})`;
  noBtn.style.transform = `scale(${noScale})`;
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

// Step 3: Forgiven Screen & Reply Actions
function buildReplyMessage() {
  const whoLabel = nickname ? `${toName} (${nickname})` : toName;
  const lines = [
    `Okay silly, I accept your sorry! 💖🫂`,
    `— Your ${whoLabel} 🥺✨`,
  ];
  if (state.replyNote.trim()) {
    lines.push(`💌 Note: ${state.replyNote.trim()}`);
  }
  return lines.join("\n");
}

function syncReplyLinks() {
  const encodedMsg = encodeURIComponent(buildReplyMessage());
  whatsappBtn.href = waNumber
    ? `https://wa.me/${waNumber}?text=${encodedMsg}`
    : `https://wa.me/?text=${encodedMsg}`;
}

yesBtn.addEventListener("click", () => {
  const rect = yesBtn.getBoundingClientRect();
  spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
  tryStartMusic(false);
  syncReplyLinks();
  showScreen("screen-forgiven");
});

replyNoteInput.addEventListener("input", () => {
  state.replyNote = replyNoteInput.value;
  syncReplyLinks();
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
  const msg = buildReplyMessage();
  let copied = false;
  try {
    await navigator.clipboard.writeText(msg);
    copied = true;
  } catch {
    copied = fallbackCopyText(msg);
  }
  copyBtn.textContent = copied ? "Copied! ✓" : "Tap & hold text to copy";
  setTimeout(() => {
    copyBtn.textContent = "📋 Copy Reply";
  }, 2000);
});

replayBtn.addEventListener("click", () => {
  state.dodges = 0;
  noBtn.classList.remove("is-running");
  noBtn.style.left = "";
  noBtn.style.top = "";
  noBtn.style.transform = "";
  noSlot.style.width = "";
  noSlot.style.height = "";
  yesBtn.style.transform = "";
  dodgeNote.textContent = "";
  dodgeNote.classList.remove("visible");
  askSubtitle.textContent = defaultSubtitle;
  showScreen("screen-envelope");
});

// Initialize
syncReplyLinks();
syncMusicUI();
tryStartMusic();
