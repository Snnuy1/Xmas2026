/* =========================================================================
   CUTSCENE.JS – Hệ thống Cutscene phong cách Undertale (Thơ mộng & Sâu lắng)
   ========================================================================= */

// ==================== UNDERTALE PIXEL CUTSCENE ENGINE ====================
const CUTSCENES = {
  cutscene1: {
    emblem: `<svg viewBox="0 0 16 16" width="96" height="96" shape-rendering="crispEdges"><rect x="1" y="3" width="14" height="10" fill="#fff"/><rect x="2" y="4" width="12" height="8" fill="#000"/><rect x="2" y="4" width="2" height="2" fill="#fff"/><rect x="4" y="6" width="2" height="2" fill="#fff"/><rect x="12" y="4" width="2" height="2" fill="#fff"/><rect x="10" y="6" width="2" height="2" fill="#fff"/><rect x="6" y="7" width="4" height="3" fill="#e03546"/><rect x="7" y="10" width="2" height="1" fill="#e03546"/></svg>`,
    lines: (name) => [
      `Ngoài khung cửa sổ, tuyết đêm nay rơi thật khẽ... như thể mùa đông cũng đang lắng nghe.`,
      `Dưới ánh đèn vàng ấm áp, một phong bì nhỏ nằm yên trên mặt bàn, đề tên ${name}.`,
      `Cậu khẽ mở lá thư ra. Từng nét chữ mềm mại giống như một lời thì thầm:`,
      `"Chào ${name}... Trước khi mở món quà nhỏ tớ dành riêng cho cậu, hãy ngồi lại bên tớ một chút nhé."`,
      `"Những điều khó nói thành lời, tớ thường gửi gắm trọn vẹn vào những bản nhạc hay nghe lúc khuya muộn."`,
      `"Từ bầu không khí dịu êm yêu thích, thế giới nhỏ trong lòng, cho đến giai điệu cuối cùng trước khi khép lại một ngày dài..."`,
      `"Hãy thử lắng nghe và cảm nhận xem, ${name} cậu nghĩ tớ thích thể loại nhạc nào?"`
    ],
    nextPhase: "puzzle1"
  },
  cutscene2: {
    emblem: `<svg viewBox="0 0 16 16" width="96" height="96" shape-rendering="crispEdges"><rect x="5" y="2" width="8" height="2" fill="#fff"/><rect x="5" y="4" width="2" height="7" fill="#fff"/><rect x="11" y="4" width="2" height="6" fill="#fff"/><rect x="2" y="10" width="5" height="4" fill="#e03546"/><rect x="8" y="9" width="5" height="4" fill="#e03546"/><rect x="3" y="11" width="1" height="1" fill="#fff"/><rect x="9" y="10" width="1" height="1" fill="#fff"/></svg>`,
    lines: (name) => [
      `Nốt nhạc cuối cùng khẽ tan vào thinh không tĩnh lặng, để lại một dư âm ngọt ngào.`,
      `Cảm ơn ${name} vì đã thật sự lắng nghe... Giữa biết bao thanh âm ngoài kia, cậu đã ở lại để hiểu tớ.`,
      `Một mảnh ký ức mang tên [Music Memory] khẽ tỏa ánh sáng ấm rồi nằm gọn trong lòng bàn tay bạn.`,
      `Ngay lúc này, ngọn lửa trong lò sưởi bừng lên dịu nhẹ, soi sáng từng góc nhỏ của căn phòng`,
      `Trên mặt bàn viết cũ, một trang thư bị xé dở vẫn lặng lẽ chờ người đọc nốt phần còn bỏ ngỏ.`,
      `Bốn mảnh ký ức nhỏ đang ẩn mình quanh căn phòng này... Hãy nhẹ nhàng gom nhặt chúng về bên nhau nhé, ${name}.`
    ],
    nextPhase: "puzzle2"
  },
  cutscene3: {
    emblem: `<svg viewBox="0 0 16 16" width="96" height="96" shape-rendering="crispEdges"><rect x="2" y="5" width="6" height="6" fill="#fff"/><rect x="3" y="6" width="4" height="4" fill="#000"/><rect x="4" y="7" width="2" height="2" fill="#e03546"/><rect x="8" y="7" width="6" height="2" fill="#fff"/><rect x="11" y="9" width="1" height="3" fill="#fff"/><rect x="13" y="9" width="1" height="2" fill="#fff"/></svg>`,
    lines: (name) => [
      `"N - O - E - L"... Khi bốn mảnh giấy nhỏ ghép lại tròn vẹn, hơi ấm Giáng sinh như lan tỏa khắp gian phòng.`,
      `Một mẩu thư khác khẽ hiện ra, mang theo nét chữ hơi vội vàng:`,
      `"${name} thật tinh ý... Không phải ai cũng nhận ra những điều lặng lẽ nằm sau vẻ ngoài quen thuộc."`,
      `"Nhưng mùa đông như thể một tấm gương rất kỳ lạ — nó luôn phản chiếu mọi thứ theo chiều ngược lại."`,
      `*Cạch...* Một tiếng động rất khẽ vang lên từ chiếc ngăn kéo nhỏ nơi bàn viết thư.`,
      `Ký ức, chiều thời gian và những con số thật sự đang chờ ${name} ở chặng cuối cùng của đêm nay.`
    ],
    nextPhase: "puzzle3"
  },
  cutscene4: {
    emblem: `<svg viewBox="0 0 16 16" width="96" height="96" shape-rendering="crispEdges"><rect x="3" y="3" width="4" height="2" fill="#e03546"/><rect x="9" y="3" width="4" height="2" fill="#e03546"/><rect x="2" y="5" width="12" height="3" fill="#e03546"/><rect x="3" y="8" width="10" height="2" fill="#e03546"/><rect x="5" y="10" width="6" height="2" fill="#e03546"/><rect x="7" y="12" width="2" height="2" fill="#e03546"/><rect x="4" y="4" width="2" height="2" fill="#ff9ca4"/></svg>`,
    lines: (name) => [
      `*Tách...* Khi bốn con số 5 - 3 - 2 - 0 vừa khớp nhau, ổ khóa cuối cùng khẽ bật mở.`,
      `Ngoài trời, tuyết bắt đầu rơi dày hơn, lấp lánh như hàng ngàn đốm sáng nhỏ dưới ánh trăng.`,
      `Trong chiếc hộp quà dưới gốc cây thông không còn mật mã hay câu đố nào giấu kín nữa...`,
      `Chỉ còn lại một bức thư được gấp thật ngay ngắn, ủ trọn hơi ấm của cả mùa Giáng sinh này để chờ riêng ${name}.`,
      `Hít một hơi thật nhẹ... và mở bức thư cuối cùng ra nhé, ${name}.`
    ],
    nextPhase: "final"
  }
};

const CutsceneEngine = (() => {
  let currentKey = null;
  let lines = [];
  let lineIdx = 0;
  let charIdx = 0;
  let typingTimer = null;
  let isTyping = false;

  const screen = document.getElementById("screen-cutscene");
  const textEl = document.getElementById("cutscene-text");
  const arrowEl = document.getElementById("cutscene-arrow");
  const emblemEl = document.getElementById("cutscene-emblem");
  const progEl = document.getElementById("cutscene-progress");

  function start(key) {
    const cfg = CUTSCENES[key];
    if (!cfg) return;
    currentKey = key;
    lines = cfg.lines(state.playerName || "bạn");
    lineIdx = 0;
    emblemEl.innerHTML = cfg.emblem;
    screen.classList.remove("hidden");
    showLine();
  }

  function showLine() {
    clearInterval(typingTimer);
    const fullText = lines[lineIdx];
    progEl.textContent = `${lineIdx + 1} / ${lines.length}`;
    textEl.textContent = "";
    arrowEl.classList.remove("ready");
    charIdx = 0;
    isTyping = true;

    typingTimer = setInterval(() => {
      charIdx++;
      textEl.textContent = fullText.slice(0, charIdx);
      if (charIdx % 2 === 1 && fullText[charIdx - 1] !== " ") AudioEngine.blip();
      if (charIdx >= fullText.length) finishCurrentLine();
    }, 30);
  }

  function finishCurrentLine() {
    clearInterval(typingTimer);
    textEl.textContent = lines[lineIdx];
    isTyping = false;
    arrowEl.classList.add("ready");
  }

  function advance() {
    if (!currentKey || screen.classList.contains("hidden")) return;
    if (isTyping) { finishCurrentLine(); return; }
    AudioEngine.click();
    lineIdx++;
    if (lineIdx < lines.length) {
      showLine();
    } else {
      const nextPhase = CUTSCENES[currentKey].nextPhase;
      currentKey = null;
      screen.classList.add("hidden");
      goToPhase(nextPhase);
    }
  }

  screen.addEventListener("click", advance);
  document.addEventListener("keydown", (e) => {
    if (!screen.classList.contains("hidden") && (e.code === "Space" || e.code === "Enter")) {
      e.preventDefault();
      advance();
    }
  });

  return { start };
})();
