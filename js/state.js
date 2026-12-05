/* =========================================================================
   STATE.JS – Quản lý State, LocalStorage (Lưu/Tải/Xóa) & Router chuyển màn
   ========================================================================= */

// ==================== STATE MANAGEMENT ====================
function createInitialState(playerName = "") {
  return {
    playerName,
    phase: "landing",
    soundEnabled: true,
    p1: { round: 0, choices: [], score: 0, completed: false },
    p2: { readDesk: false, clues: { star: false, snowflake: false, bell: false, tree: false }, solved: false },
    p3: { stage: 1, drawerUnlocked: false, musicBoxSolved: false, numbers: { star: false, snowflake: false, bell: false, tree: false }, giftUnlocked: false },
    finalEnvelopeOpened: false,
    inventory: [],
    hintsUnlocked: {}
  };
}

let state = loadState() || createInitialState();

function saveState() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }
  catch (e) { console.warn("Không thể lưu LocalStorage:", e); }
}

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.playerName) return null;
    return Object.assign(createInitialState(parsed.playerName), parsed);
  } catch (e) { return null; }
}

function clearSaveState() {
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
}

function goToPhase(phase) {
  state.phase = phase;
  saveState();

  document.getElementById("screen-landing").classList.add("hidden");
  document.getElementById("screen-game").classList.add("hidden");
  document.getElementById("screen-final").classList.add("hidden");
  document.getElementById("view-puzzle1").classList.add("hidden");
  document.getElementById("view-room").classList.add("hidden");
  stopYouTubePlayback();

  const showCornerBtns = phase === "landing" || phase === "final";
  document.getElementById("btn-admin-corner").classList.toggle("hidden", !showCornerBtns);
  const soundCorner = document.getElementById("btn-sound-corner");
  if (soundCorner) soundCorner.classList.toggle("hidden", !showCornerBtns);

  // Sync Undertale "Home" BGM (auto-pauses on puzzle1, auto-resumes elsewhere)
  AudioEngine.syncBgmForPhase(phase);

  updateHUD();

  if (phase === "landing") {
    SnowEngine.setHeavy(false);
    renderLandingScreen();
    document.getElementById("screen-landing").classList.remove("hidden");
  } else if (phase.startsWith("cutscene")) {
    CutsceneEngine.start(phase);
  } else if (phase === "puzzle1") {
    SnowEngine.setHeavy(false);
    document.getElementById("screen-game").classList.remove("hidden");
    document.getElementById("view-puzzle1").classList.remove("hidden");
    renderPuzzle1();
  } else if (phase === "puzzle2" || phase === "puzzle3") {
    SnowEngine.setHeavy(false);
    document.getElementById("screen-game").classList.remove("hidden");
    document.getElementById("view-room").classList.remove("hidden");
    renderRoomState(true);
  } else if (phase === "final") {
    SnowEngine.setHeavy(true);
    document.getElementById("screen-final").classList.remove("hidden");
    renderFinalScreen();
  }
}
