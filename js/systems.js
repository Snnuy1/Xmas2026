/* =========================================================================
   SYSTEMS.JS – Túi đồ (Inventory), Gợi ý 3 cấp (Hint System) & Cập nhật HUD
   ========================================================================= */

// ==================== INVENTORY SYSTEM (PIXEL ART SPRITES) ====================
const ITEM_CATALOG = {
  music_memory: {
    sprite: "music",
    name: "Music Memory",
    getDetail: () => {
      const lines = state.p1.choices.map((opt, idx) => {
        const r = PUZZLE1_SONGS_CONFIG[idx];
        const s = r.songs.find((x) => x.option === opt);
        return `• Vòng ${idx + 1} (${r.topic}): <strong>${opt}</strong> – ${s ? s.title : ""}`;
      });
      return `
        <div style="display:flex; align-items:center; gap:8px; font-family:var(--font-pixel); font-size:17px; font-weight:700; color:var(--red-main); margin-bottom:6px;">
          ${pixelIcon("music", 20)}<span>Music Memory (Từ Puzzle 1)</span>
        </div>
        <div style="margin-bottom:8px;">Ghi nhớ chính xác chuỗi 5 lựa chọn giai điệu của bạn (Điểm hiểu nhau: <strong>${state.p1.score}/5</strong>):</div>
        <div style="background:var(--cream-main); padding:10px 12px; border:2px solid var(--border-dark);">${lines.join("<br>")}</div>
      `;
    }
  },
  p2_note: {
    sprite: "scroll",
    name: "Ghi chú bàn viết",
    getDetail: () => `
      <div style="display:flex; align-items:center; gap:8px; font-family:var(--font-pixel); font-size:17px; font-weight:700; color:var(--red-main); margin-bottom:6px;">
        ${pixelIcon("scroll", 20)}<span>Ghi chú trên bàn viết thư</span>
      </div>
      <p style="font-style:italic; margin-bottom:8px;">"Món quà của bạn đang được cất ở một nơi rất gần. Nhưng trước tiên, hãy tìm đủ những gì tôi đã để lại..."</p>
      <p style="font-weight:700; color:var(--pine-main);">Chỉ dẫn thứ tự: "Hãy bắt đầu từ vật trang trí trên cây thông (mang biểu tượng ngôi sao), tiếp theo là bông tuyết, sau đó là tiếng chuông và cuối cùng là cây thông."</p>
    `
  },
  clue_star: {
    sprite: "star",
    name: "Manh mối: Vật trang trí",
    getDetail: () => `<div style="display:flex; align-items:center; gap:8px; font-family:var(--font-pixel); font-size:17px; font-weight:700; color:var(--red-main); margin-bottom:6px;">${pixelIcon("star", 20)}<span>Mảnh giấy trong vật trang trí trên cây thông</span></div><p>Tìm thấy bên trong <strong>vật trang trí đặc biệt trên cây thông</strong> (khắc biểu tượng ngôi sao nhỏ) — Ký tự ghi trên giấy: <strong style="font-family:var(--font-pixel); font-size:22px; color:var(--pine-main);">N</strong></p>`
  },
  clue_snowflake: {
    sprite: "snowflake",
    name: "Manh mối: Bông tuyết",
    getDetail: () => `<div style="display:flex; align-items:center; gap:8px; font-family:var(--font-pixel); font-size:17px; font-weight:700; color:var(--red-main); margin-bottom:6px;">${pixelIcon("snowflake", 20)}<span>Mảnh giấy trong chiếc tất lò sưởi</span></div><p>Biểu tượng: <strong>Bông tuyết</strong> — Ký tự ghi trên giấy: <strong style="font-family:var(--font-pixel); font-size:22px; color:var(--pine-main);">O</strong></p>`
  },
  clue_bell: {
    sprite: "bell",
    name: "Manh mối: Chiếc chuông",
    getDetail: () => `<div style="display:flex; align-items:center; gap:8px; font-family:var(--font-pixel); font-size:17px; font-weight:700; color:var(--red-main); margin-bottom:6px;">${pixelIcon("bell", 20)}<span>Mảnh giấy bên kính tuyết cửa sổ</span></div><p>Biểu tượng: <strong>Chiếc chuông</strong> — Ký tự ghi trên giấy: <strong style="font-family:var(--font-pixel); font-size:22px; color:var(--pine-main);">E</strong></p>`
  },
  clue_tree: {
    sprite: "tree",
    name: "Manh mối: Cây thông",
    getDetail: () => `<div style="display:flex; align-items:center; gap:8px; font-family:var(--font-pixel); font-size:17px; font-weight:700; color:var(--red-main); margin-bottom:6px;">${pixelIcon("tree", 20)}<span>Mảnh giấy trong quyển sách trên kệ</span></div><p>Biểu tượng: <strong>Cây thông</strong> — Ký tự ghi trên giấy: <strong style="font-family:var(--font-pixel); font-size:22px; color:var(--pine-main);">L</strong></p>`
  },
  christmas_clue: {
    sprite: "letter_heart",
    name: "Christmas Clue (NOEL)",
    getDetail: () => `
      <div style="display:flex; align-items:center; gap:8px; font-family:var(--font-pixel); font-size:17px; font-weight:700; color:var(--red-main); margin-bottom:6px;">
        ${pixelIcon("letter_heart", 20)}<span>Mảnh thư thứ hai & Mật mã NOEL</span>
      </div>
      <p style="font-style:italic; margin-bottom:8px;">"Nếu bạn đã tìm được lá thư này, có nghĩa là bạn không chỉ biết cách nhìn mà còn biết cách kết nối những điều tưởng chừng chẳng liên quan đến nhau. Thứ bạn cần tìm tiếp theo không nằm ngay trước mắt. Nó nằm trong chính những điều bạn đã khám phá."</p>
      <p>Mật mã đã giải: <strong style="font-family:var(--font-pixel); color:var(--pine-main); font-size:18px;">NOEL</strong></p>
    `
  },
  music_box: {
    sprite: "musicbox",
    name: "Hộp Nhạc Cổ Điển",
    getDetail: () => `
      <div style="display:flex; align-items:center; gap:8px; font-family:var(--font-pixel); font-size:17px; font-weight:700; color:var(--red-main); margin-bottom:6px;">
        ${pixelIcon("musicbox", 20)}<span>Chiếc Hộp Nhạc Cổ Điển</span>
      </div>
      <p>Tìm thấy bên trong ngăn kéo bị khóa bằng mật mã phản chiếu <strong>LEON</strong>. Có 5 nút điều khiển để tua ngược 5 giai điệu từ Vòng 5 về Vòng 1.</p>
      <p style="margin-top:6px; font-weight:700; color:var(--pine-main);">${state.p3.musicBoxSolved ? "✓ Đã mở thành công và nhận được Tấm thẻ bí mật!" : "Trạng thái: Chưa khởi động đúng giai điệu tua ngược."}</p>
    `
  },
  secret_card: {
    sprite: "card",
    name: "Tấm thẻ bí mật",
    getDetail: () => `
      <div style="display:flex; align-items:center; gap:8px; font-family:var(--font-pixel); font-size:17px; font-weight:700; color:var(--red-main); margin-bottom:6px;">
        ${pixelIcon("card", 20)}<span>Tấm thẻ bí mật từ Hộp Nhạc</span>
      </div>
      <p style="font-style:italic; margin-bottom:8px;">"Những con số thật không bao giờ hiện rõ ngay lập tức. Hãy tự tìm bốn con số ẩn sau bốn biểu tượng quen thuộc trong căn phòng này."</p>
      <p style="font-weight:700; color:var(--pine-main);">Quy tắc giải mã: "Khi sắp xếp chúng theo thứ tự cũ (Ngôi sao → Bông tuyết → Chiếc chuông → Cây thông), hãy trừ đi số thứ tự vị trí của nó (-1, -2, -3, -4) để giải mã dãy số cuối cùng."</p>
    `
  },
  num_star: {
    sprite: "star",
    badge: "6",
    name: "Số gốc: Ngôi sao",
    getDetail: () => `<div style="display:flex; align-items:center; gap:8px; font-family:var(--font-pixel); font-size:17px; font-weight:700; color:var(--red-main); margin-bottom:6px;">${pixelIcon("star", 20)}<span>Con số gốc sau Ngôi sao trên cây thông</span></div><p>Phát hiện chữ số gốc (vị trí 1): <strong style="font-family:var(--font-pixel); font-size:24px; color:var(--pine-main);">6</strong></p>`
  },
  num_snowflake: {
    sprite: "snowflake",
    badge: "5",
    name: "Số gốc: Bông tuyết",
    getDetail: () => `<div style="display:flex; align-items:center; gap:8px; font-family:var(--font-pixel); font-size:17px; font-weight:700; color:var(--red-main); margin-bottom:6px;">${pixelIcon("snowflake", 20)}<span>Con số gốc sau Bông tuyết gần lò sưởi</span></div><p>Phát hiện chữ số gốc (vị trí 2): <strong style="font-family:var(--font-pixel); font-size:24px; color:var(--pine-main);">5</strong></p>`
  },
  num_bell: {
    sprite: "bell",
    badge: "5",
    name: "Số gốc: Chiếc chuông",
    getDetail: () => `<div style="display:flex; align-items:center; gap:8px; font-family:var(--font-pixel); font-size:17px; font-weight:700; color:var(--red-main); margin-bottom:6px;">${pixelIcon("bell", 20)}<span>Con số gốc sau Chiếc chuông trên cửa sổ</span></div><p>Phát hiện chữ số gốc (vị trí 3): <strong style="font-family:var(--font-pixel); font-size:24px; color:var(--pine-main);">5</strong></p>`
  },
  num_tree: {
    sprite: "tree",
    badge: "4",
    name: "Số gốc: Cây thông nhỏ",
    getDetail: () => `<div style="display:flex; align-items:center; gap:8px; font-family:var(--font-pixel); font-size:17px; font-weight:700; color:var(--red-main); margin-bottom:6px;">${pixelIcon("tree", 20)}<span>Con số gốc sau Cây thông nhỏ trên kệ sách</span></div><p>Phát hiện chữ số gốc (vị trí 4): <strong style="font-family:var(--font-pixel); font-size:24px; color:var(--pine-main);">4</strong></p>`
  }
};

function addItem(itemId, toastLabel) {
  if (!state.inventory.includes(itemId)) {
    state.inventory.push(itemId);
    saveState();
    updateHUD();
    if (toastLabel) showToast(`Đã thu thập: ${toastLabel}`);
  }
}

function renderInventory(autoSelectId = null) {
  const grid = document.getElementById("inventory-grid");
  const detail = document.getElementById("inventory-detail");
  grid.innerHTML = "";
  if (state.inventory.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; color:var(--ink-muted); padding:18px;">Túi đồ đang trống. Hãy khám phá và vượt qua các thử thách!</div>`;
    detail.innerHTML = "Chưa có vật phẩm nào để xem.";
    return;
  }

  const selectedId = autoSelectId && state.inventory.includes(autoSelectId)
    ? autoSelectId
    : state.inventory[state.inventory.length - 1];

  state.inventory.forEach((id) => {
    const meta = ITEM_CATALOG[id];
    if (!meta) return;
    const card = document.createElement("div");
    card.className = "inv-item" + (id === selectedId ? " selected" : "");
    card.innerHTML = `
      <div class="inv-icon">${pixelIcon(meta.sprite, 30)}${meta.badge ? pixelTextSVG(meta.badge, { pixelSize: 3, color: "#b81d2c", shadow: "#ffe680" }) : ""}</div>
      <div class="inv-name">${meta.name}</div>
    `;
    card.onclick = () => {
      AudioEngine.click();
      grid.querySelectorAll(".inv-item").forEach((x) => x.classList.remove("selected"));
      card.classList.add("selected");
      detail.innerHTML = meta.getDetail();
    };
    grid.appendChild(card);
  });

  const activeMeta = ITEM_CATALOG[selectedId];
  if (activeMeta) detail.innerHTML = activeMeta.getDetail();
}

// ==================== 3-LEVEL HINT SYSTEM ====================
const HINTS_DATA = {
  puzzle1: {
    label: "Puzzle 1 – The Melody of Christmas",
    levels: [
      "Hãy lắng nghe cảm xúc và nhịp điệu của từng bài hát trước khi chọn. Bạn có thể nghe thử lại không giới hạn.",
      "Người viết thư thường nghiêng về những giai điệu ấm áp, sâu lắng, trầm tĩnh và giàu hoài niệm hơn là nhạc tiệc tùng sôi động.",
      "Bạn cần trả lời đúng ít nhất 3/5 câu để mở cánh cửa bước vào căn phòng Giáng sinh (nếu chưa đủ 3/5, bạn hoàn toàn có thể bấm Thử lại Puzzle 1)."
    ]
  },
  puzzle2: {
    label: "Puzzle 2 – The Missing Christmas Clues",
    levels: [
      "Có 4 mảnh giấy ẩn trong căn phòng và 1 tờ ghi chú chỉ dẫn thứ tự. Hãy rà chuột qua các đồ vật nổi bật để tìm điểm tương tác.",
      "Hãy kiểm tra đủ 5 vị trí: Vật trang trí đặc biệt trên Cây thông, Chiếc tất bên Lò sưởi, Kính tuyết Cửa sổ, Quyển sách đỏ trên Kệ sách và Bàn viết thư.",
      "Ghép 4 chữ cái tìm được theo đúng thứ tự trên tờ ghi chú ở bàn viết: Vật trang trí (N) → Bông tuyết (O) → Chiếc chuông (E) → Cây thông (L), sau đó bấm nút Giải mã ở thanh bên dưới."
    ]
  },
  p3_s1: {
    label: "Puzzle 3 (Giai đoạn 1) – Ngăn kéo phản chiếu",
    levels: [
      "Hãy đọc thật kỹ câu đố khắc trên ngăn kéo: 'Tấm gương mùa đông luôn phản chiếu ngược lại những gì bạn vừa khám phá.'",
      "Mật mã 4 chữ cái bạn vừa tìm ra ở cuối Puzzle 2 là NOEL — hãy thử viết ngược nó lại như khi soi gương!",
      "Đảo ngược NOEL sẽ cho ra mật mã mở ngăn kéo: L - E - O - N."
    ]
  },
  p3_s2: {
    label: "Puzzle 3 (Giai đoạn 2) – Hộp nhạc tua ngược ký ức",
    levels: [
      "Hãy đọc kỹ yêu cầu của Hộp Nhạc: bạn cần tua NGƯỢC lại 5 lựa chọn của chính mình ở Puzzle 1.",
      "Mở Túi đồ → Music Memory để xem danh sách 5 lựa chọn A/B/C của bạn từ Vòng 1 đến Vòng 5, sau đó đọc ngược từ Vòng 5 về Vòng 1.",
      "Nhập lần lượt lựa chọn của bạn theo đúng thứ tự: Vòng 5 (One Last Song) → Vòng 4 (On Repeat) → Vòng 3 (Late Night Memories) → Vòng 2 (My World) → Vòng 1 (My Vibe)."
    ]
  },
  p3_s3: {
    label: "Puzzle 3 (Giai đoạn 3) – Bốn con số ẩn giấu",
    levels: [
      "Ở giai đoạn này, các đồ vật sẽ KHÔNG phát sáng sẵn nữa. Hãy nhớ lại 4 biểu tượng quen thuộc từng xuất hiện trong tờ ghi chú ở Puzzle 2.",
      "Hãy tự tìm và nhấp vào 4 đồ vật trang trí trong phòng: Ngôi sao trên đỉnh cây thông, Khung Bông tuyết trên lò sưởi, Chiếc chuông vàng trên cửa sổ và Cây thông nhỏ trên kệ sách.",
      "Bốn con số gốc ẩn giấu lần lượt là: Ngôi sao = 6, Bông tuyết = 5, Chiếc chuông = 5, Cây thông nhỏ = 4."
    ]
  },
  p3_s4: {
    label: "Puzzle 3 (Giai đoạn 4) – Giải mã ổ khóa cuối cùng",
    levels: [
      "Đừng nhập trực tiếp 4 con số gốc (6554)! Hãy mở Túi đồ và đọc kỹ quy tắc tính trên Tấm Thẻ Bí Mật.",
      "Sắp xếp 4 số gốc theo thứ tự biểu tượng cũ (Ngôi sao → Bông tuyết → Chiếc chuông → Cây thông: 6, 5, 5, 4), sau đó trừ lần lượt đi số thứ tự vị trí (-1, -2, -3, -4).",
      "Tính từng vị trí: 6 - 1 = 5, 5 - 2 = 3, 5 - 3 = 2, 4 - 4 = 0 → Mật mã mở hộp quà là 5320."
    ]
  }
};

function getCurrentHintKey() {
  if (state.phase === "puzzle1") return "puzzle1";
  if (state.phase === "puzzle2") return "puzzle2";
  if (state.phase === "puzzle3") return `p3_s${state.p3.stage}`;
  return "puzzle1";
}

function renderHints() {
  const key = getCurrentHintKey();
  const data = HINTS_DATA[key];
  document.getElementById("hint-context-label").textContent = `Gợi ý cho: ${data.label}`;
  const unlocked = state.hintsUnlocked[key] || 0;
  const container = document.getElementById("hint-levels-container");
  container.innerHTML = "";

  const titles = ["Cấp độ 1 – Gợi mở chung", "Cấp độ 2 – Khu vực cần chú ý", "Cấp độ 3 – Hướng dẫn chi tiết"];
  data.levels.forEach((text, i) => {
    const lvl = i + 1;
    const isUnlocked = lvl <= unlocked;
    const canUnlock = lvl === unlocked + 1;
    const box = document.createElement("div");
    box.className = "hint-level";
    box.innerHTML = `
      <div class="hint-level-head">
        <strong style="font-family:var(--font-pixel); font-size:15px; color:var(--red-shadow);">${titles[i]}</strong>
        ${isUnlocked
          ? `<span style="font-family:var(--font-pixel); font-size:13px; font-weight:700; color:var(--pine-main);">✓ Đã mở</span>`
          : `<button class="btn btn-sm ${canUnlock ? "btn-primary" : "btn-outline"}" ${canUnlock ? "" : "disabled"} data-unlock-lvl="${lvl}">
              ${canUnlock ? "Mở gợi ý" : "Mở cấp trước đó"}
            </button>`
        }
      </div>
      ${isUnlocked ? `<div class="hint-level-body">${text}</div>` : ""}
    `;
    const btn = box.querySelector("[data-unlock-lvl]");
    if (btn && canUnlock) {
      btn.onclick = () => {
        AudioEngine.click();
        state.hintsUnlocked[key] = lvl;
        saveState();
        renderHints();
      };
    }
    container.appendChild(box);
  });
}

// ==================== PHASE ROUTER & HUD ====================
function updateHUD() {
  document.getElementById("hud-player-name").textContent = state.playerName || "—";
  document.getElementById("hud-inv-count").textContent = state.inventory.length;

  const p1El = document.getElementById("prog-p1");
  const p2El = document.getElementById("prog-p2");
  const p3El = document.getElementById("prog-p3");
  [p1El, p2El, p3El].forEach((el) => el.classList.remove("active", "done"));

  if (state.p1.completed) p1El.classList.add("done");
  if (state.p2.solved) p2El.classList.add("done");
  if (state.p3.giftUnlocked) p3El.classList.add("done");

  if (state.phase === "puzzle1") p1El.classList.add("active");
  if (state.phase === "puzzle2") p2El.classList.add("active");
  if (state.phase === "puzzle3") p3El.classList.add("active");

  const soundBtn = document.getElementById("btn-toggle-sound");
  if (soundBtn) {
    soundBtn.innerHTML = state.soundEnabled
      ? `${pixelIcon("sound_on", 16)}<span>Nhạc: Bật</span>`
      : `${pixelIcon("sound_off", 16)}<span>Nhạc: Tắt</span>`;
    soundBtn.classList.toggle("active-toggle", state.soundEnabled);
  }

  const cornerSoundBtn = document.getElementById("btn-sound-corner");
  if (cornerSoundBtn) {
    cornerSoundBtn.innerHTML = state.soundEnabled
      ? `${pixelIcon("sound_on", 15)}<span>Nhạc: Bật</span>`
      : `${pixelIcon("sound_off", 15)}<span>Nhạc: Tắt</span>`;
    cornerSoundBtn.classList.toggle("muted", !state.soundEnabled);
  }
}
