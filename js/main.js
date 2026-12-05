/* =========================================================================
   MAIN.JS – Màn hình mở đầu, Gắn sự kiện HUD/Modal toàn cục & Khởi chạy game
   ========================================================================= */

// ==================== LANDING SCREEN ====================
function renderLandingScreen() {
  const saved = loadState();
  const input = document.getElementById("playerNameInput");
  const freshActions = document.getElementById("landing-actions-fresh");
  const savedActions = document.getElementById("landing-actions-saved");
  const saveInfo = document.getElementById("landing-save-info");

  if (saved && saved.phase !== "landing") {
    input.value = saved.playerName;
    freshActions.classList.add("hidden");
    savedActions.classList.remove("hidden");
    const phaseLabels = {
      cutscene1: "Đoạn mở đầu",
      puzzle1: `Puzzle 1 (Vòng ${Math.min(saved.p1.round + 1, 5)}/5)`,
      cutscene2: "Chuyển tiếp sang Puzzle 2",
      puzzle2: "Puzzle 2 – Căn phòng manh mối",
      cutscene3: "Chuyển tiếp sang Puzzle 3",
      puzzle3: `Puzzle 3 – Giai đoạn ${saved.p3.stage}/4`,
      cutscene4: "Trước Bức Thư Cuối",
      final: "Bức Thư Giáng Sinh"
    };
    saveInfo.innerHTML = `${pixelIcon("scroll", 16)} Tìm thấy tiến trình đã lưu của "<strong>${escapeHtml(saved.playerName)}</strong>" tại: ${phaseLabels[saved.phase] || saved.phase}`;
    saveInfo.classList.remove("hidden");
  } else {
    freshActions.classList.remove("hidden");
    savedActions.classList.add("hidden");
    saveInfo.classList.add("hidden");
  }
}

function startNewJourney() {
  const name = document.getElementById("playerNameInput").value.trim();
  const err = document.getElementById("landing-error");
  if (!name) {
    err.textContent = "Vui lòng nhập tên của bạn trước khi mở bức thư nhé!";
    AudioEngine.wrong();
    return;
  }
  err.textContent = "";
  AudioEngine.unlock();
  AudioEngine.openLetter();
  AudioEngine.startBGM(false);
  state = createInitialState(name);
  saveState();
  goToPhase("cutscene1");
}

document.getElementById("btn-start-game").addEventListener("click", startNewJourney);
document.getElementById("landing-envelope-svg").addEventListener("click", () => {
  if (!document.getElementById("landing-actions-saved").classList.contains("hidden")) {
    document.getElementById("btn-continue-game").click();
  } else {
    startNewJourney();
  }
});
document.getElementById("playerNameInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") startNewJourney();
});

document.getElementById("btn-continue-game").addEventListener("click", () => {
  const saved = loadState();
  if (!saved) return;
  AudioEngine.unlock();
  AudioEngine.click();
  AudioEngine.startBGM(saved.phase === "final");
  state = saved;
  goToPhase(state.phase === "landing" ? "cutscene1" : state.phase);
});

document.getElementById("btn-new-game").addEventListener("click", () => {
  showConfirm(
    "Chơi mới từ đầu?",
    "Tiến trình đã lưu trước đó sẽ bị xóa để bắt đầu lại từ đầu. Bạn có chắc chắn muốn tiếp tục?",
    () => {
      clearSaveState();
      startNewJourney();
    }
  );
});

// ==================== HUD & GLOBAL MODAL EVENTS ====================
document.getElementById("btn-open-inventory").addEventListener("click", () => {
  AudioEngine.click();
  renderInventory();
  openModal("modal-inventory");
});

document.getElementById("btn-open-hint").addEventListener("click", () => {
  AudioEngine.click();
  renderHints();
  openModal("modal-hint");
});

function toggleGlobalSound() {
  state.soundEnabled = !state.soundEnabled;
  saveState();
  if (!state.soundEnabled) {
    // Tắt nhạc thủ công -> hủy fade và dừng ngay lập tức
    AudioEngine.stopBgmImmediate();
  } else {
    AudioEngine.unlock();
    if (state.phase !== "puzzle1") {
      // Bật lại ngoài Puzzle 1 -> fade in nhẹ 500ms
      AudioEngine.fadeInBGM(undefined, 500);
    }
    AudioEngine.click();
  }
  updateHUD();
}

document.getElementById("btn-toggle-sound").addEventListener("click", toggleGlobalSound);
const btnSoundCorner = document.getElementById("btn-sound-corner");
if (btnSoundCorner) {
  btnSoundCorner.addEventListener("click", toggleGlobalSound);
}

document.getElementById("btn-open-menu").addEventListener("click", () => {
  AudioEngine.click();
  document.getElementById("menu-player-name").textContent = state.playerName || "—";
  openModal("modal-menu");
});

document.getElementById("btn-menu-resume").addEventListener("click", () => closeModal("modal-menu"));
document.getElementById("btn-menu-title").addEventListener("click", () => {
  closeModal("modal-menu");
  stopYouTubePlayback();
  document.getElementById("screen-game").classList.add("hidden");
  document.getElementById("screen-final").classList.add("hidden");
  document.getElementById("btn-admin-corner").classList.remove("hidden");
  const sc = document.getElementById("btn-sound-corner");
  if (sc) sc.classList.remove("hidden");
  AudioEngine.syncBgmForPhase("landing");
  renderLandingScreen();
  document.getElementById("screen-landing").classList.remove("hidden");
});
document.getElementById("btn-menu-reset").addEventListener("click", () => {
  closeModal("modal-menu");
  showConfirm(
    "Xóa dữ liệu & Chơi lại?",
    "Toàn bộ tiến trình hiện tại sẽ bị xóa. Bạn có chắc chắn muốn chơi lại từ đầu?",
    () => {
      clearSaveState();
      state = createInitialState();
      goToPhase("landing");
    }
  );
});

document.getElementById("btn-confirm-ok").addEventListener("click", () => {
  closeModal("modal-confirm");
  if (typeof confirmCallback === "function") confirmCallback();
  confirmCallback = null;
});
["btn-confirm-cancel", "btn-confirm-cancel-x"].forEach((id) => {
  document.getElementById(id).addEventListener("click", () => {
    closeModal("modal-confirm");
    confirmCallback = null;
  });
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
});
document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop && backdrop.id !== "modal-confirm") {
      backdrop.classList.add("hidden");
    }
  });
});

// ==================== INITIALIZE APP ====================
(function init() {
  hydrateStaticPixelIcons();
  const titleEl = document.getElementById("landing-title-bitmap");
  if (titleEl) {
    titleEl.innerHTML = pixelTextSVG("CHRISTMAS LETTER", {
      pixelSize: 5,
      color: "#b81d2c",
      shadow: "#e3ac36",
      gap: 1
    });
  }
  updateHUD();
  renderLandingScreen();
  document.getElementById("screen-landing").classList.remove("hidden");
  document.getElementById("btn-admin-corner").classList.remove("hidden");
  const sc = document.getElementById("btn-sound-corner");
  if (sc) sc.classList.remove("hidden");

  // Unlock & start Undertale "Home" BGM on the user's very first interaction (autoplay-safe)
  const onFirstInteract = () => {
    AudioEngine.unlock();
    document.removeEventListener("click", onFirstInteract, true);
    document.removeEventListener("keydown", onFirstInteract, true);
  };
  document.addEventListener("click", onFirstInteract, true);
  document.addEventListener("keydown", onFirstInteract, true);
})();
