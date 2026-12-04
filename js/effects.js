/* =========================================================================
   EFFECTS.JS – Bitmap Font 5x7, Pixel Sprites, Web Audio, Snow, Toast & Modal
   ========================================================================= */

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* =========================================================================
   BỘ FONT BITMAP 5x7 CHUẨN (0/1 MATRIX – CHỮ C MỞ RỘNG, SỐ 5 & 0-9 SẮC NÉT)
   ========================================================================= */
const PIXEL_BITMAP_5X7 = {
  "0": ["01110","10001","10011","10101","11001","10001","01110"],
  "1": ["00100","01100","00100","00100","00100","00100","01110"],
  "2": ["01110","10001","00001","00110","01000","10000","11111"],
  "3": ["11110","00001","00001","01110","00001","00001","11110"],
  "4": ["00010","00110","01010","10010","11111","00010","00010"],
  "5": ["11111","10000","10000","11110","00001","00001","11110"],
  "6": ["01110","10000","10000","11110","10001","10001","01110"],
  "7": ["11111","00001","00010","00100","01000","01000","01000"],
  "8": ["01110","10001","10001","01110","10001","10001","01110"],
  "9": ["01110","10001","10001","01111","00001","00001","01110"],
  "A": ["01110","10001","10001","11111","10001","10001","10001"],
  "B": ["11110","10001","10001","11110","10001","10001","11110"],
  "C": ["01111","10000","10000","10000","10000","10000","01111"],
  "D": ["11110","10001","10001","10001","10001","10001","11110"],
  "E": ["11111","10000","10000","11110","10000","10000","11111"],
  "F": ["11111","10000","10000","11110","10000","10000","10000"],
  "G": ["01111","10000","10000","10111","10001","10001","01110"],
  "H": ["10001","10001","10001","11111","10001","10001","10001"],
  "I": ["01110","00100","00100","00100","00100","00100","01110"],
  "J": ["00111","00010","00010","00010","10010","10010","01100"],
  "K": ["10001","10010","10100","11000","10100","10010","10001"],
  "L": ["10000","10000","10000","10000","10000","10000","11111"],
  "M": ["10001","11011","10101","10101","10001","10001","10001"],
  "N": ["10001","11001","10101","10011","10001","10001","10001"],
  "O": ["01110","10001","10001","10001","10001","10001","01110"],
  "P": ["11110","10001","10001","11110","10000","10000","10000"],
  "Q": ["01110","10001","10001","10001","10101","10010","01101"],
  "R": ["11110","10001","10001","11110","10100","10010","10001"],
  "S": ["01111","10000","10000","01110","00001","00001","11110"],
  "T": ["11111","00100","00100","00100","00100","00100","00100"],
  "U": ["10001","10001","10001","10001","10001","10001","01110"],
  "V": ["10001","10001","10001","10001","10001","01010","00100"],
  "W": ["10001","10001","10001","10101","10101","11011","10001"],
  "X": ["10001","10001","01010","00100","01010","10001","10001"],
  "Y": ["10001","10001","01010","00100","00100","00100","00100"],
  "Z": ["11111","00001","00010","00100","01000","10000","11111"],
  "/": ["00001","00010","00010","00100","01000","01000","10000"],
  "-": ["00000","00000","00000","11111","00000","00000","00000"],
  " ": ["000","000","000","000","000","000","000"]
};

/**
 * Tự động dựng chữ/số pixel sắc nét từ ma trận bitmap 5x7 chuẩn.
 * Đảm bảo không bao giờ bị lỗi nét thủ công (C mở rộng, số 5 rõ 5 nét, 0-9 phân biệt tuyệt đối).
 */
function pixelTextSVG(text, opts = {}) {
  const str = String(text || "").toUpperCase();
  const pixelSize = opts.pixelSize || 4;
  const color = opts.color || "#ffe680";
  const shadow = opts.shadow || null; // ví dụ "#1d090c" (lệch 1px không đóng kín khe hở chữ C)
  const gap = opts.gap !== undefined ? opts.gap : 1;

  let cursorX = 0;
  const shadowRects = [];
  const fgRects = [];

  for (const ch of str) {
    const glyph = PIXEL_BITMAP_5X7[ch] || PIXEL_BITMAP_5X7[" "];
    const gw = glyph[0].length;
    for (let r = 0; r < glyph.length; r++) {
      for (let c = 0; c < gw; c++) {
        if (glyph[r][c] === "1") {
          const x = cursorX + c;
          const y = r;
          if (shadow) shadowRects.push(`<rect x="${x + 1}" y="${y + 1}" width="1" height="1" fill="${shadow}"/>`);
          fgRects.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="${color}"/>`);
        }
      }
    }
    cursorX += gw + gap;
  }

  const totalW = Math.max(1, cursorX - gap + (shadow ? 1 : 0));
  const totalH = 7 + (shadow ? 1 : 0);
  return `<svg class="px-icon" viewBox="0 0 ${totalW} ${totalH}" width="${totalW * pixelSize}" height="${totalH * pixelSize}" shape-rendering="crispEdges" role="img" aria-label="${escapeHtml(str)}">${shadowRects.join("")}${fgRects.join("")}</svg>`;
}

/* =========================================================================
   HỆ THỐNG ICON PIXEL ART SVG (16x16, shape-rendering="crispEdges", ĐẬM VIỀN)
   ========================================================================= */
const PIXEL_SPRITES = {
  envelope: `
    <rect x="1" y="3" width="14" height="10" fill="#1d090c"/>
    <rect x="2" y="4" width="12" height="8" fill="#b81d2c"/>
    <rect x="2" y="4" width="12" height="2" fill="#e03546"/>
    <rect x="4" y="6" width="8" height="2" fill="#e03546"/>
    <rect x="6" y="7" width="4" height="3" fill="#e3ac36"/>
    <rect x="7" y="8" width="2" height="1" fill="#ffe680"/>`,
  letter_heart: `
    <rect x="1" y="3" width="14" height="10" fill="#1d090c"/>
    <rect x="2" y="4" width="12" height="8" fill="#fbf1de"/>
    <rect x="3" y="5" width="10" height="1" fill="#e8d5b7"/>
    <rect x="5" y="6" width="2" height="2" fill="#e03546"/>
    <rect x="9" y="6" width="2" height="2" fill="#e03546"/>
    <rect x="6" y="7" width="4" height="2" fill="#e03546"/>
    <rect x="7" y="9" width="2" height="2" fill="#b81d2c"/>`,
  bag: `
    <rect x="5" y="2" width="6" height="3" fill="#1d090c"/>
    <rect x="6" y="3" width="4" height="2" fill="#e3ac36"/>
    <rect x="2" y="4" width="12" height="10" fill="#1d090c"/>
    <rect x="3" y="5" width="10" height="8" fill="#703922"/>
    <rect x="3" y="5" width="10" height="4" fill="#965336"/>
    <rect x="7" y="8" width="2" height="3" fill="#ffe680"/>`,
  bulb: `
    <rect x="5" y="1" width="6" height="2" fill="#1d090c"/>
    <rect x="3" y="3" width="10" height="6" fill="#1d090c"/>
    <rect x="4" y="3" width="8" height="6" fill="#ffe680"/>
    <rect x="5" y="2" width="6" height="1" fill="#ffe680"/>
    <rect x="5" y="4" width="2" height="2" fill="#ffffff"/>
    <rect x="5" y="9" width="6" height="4" fill="#1d090c"/>
    <rect x="6" y="10" width="4" height="2" fill="#e3ac36"/>
    <rect x="6" y="13" width="4" height="2" fill="#5c3a3e"/>`,
  sound_on: `
    <rect x="2" y="6" width="3" height="4" fill="#ffffff"/>
    <rect x="5" y="4" width="2" height="8" fill="#ffffff"/>
    <rect x="7" y="2" width="2" height="12" fill="#ffe680"/>
    <rect x="11" y="5" width="1" height="6" fill="#ffe680"/>
    <rect x="13" y="3" width="1" height="10" fill="#ffe680"/>`,
  sound_off: `
    <rect x="1" y="6" width="3" height="4" fill="#5c3a3e"/>
    <rect x="4" y="4" width="2" height="8" fill="#5c3a3e"/>
    <rect x="6" y="2" width="2" height="12" fill="#241013"/>
    <rect x="10" y="5" width="1" height="1" fill="#e03546"/>
    <rect x="14" y="5" width="1" height="1" fill="#e03546"/>
    <rect x="11" y="6" width="1" height="1" fill="#e03546"/>
    <rect x="13" y="6" width="1" height="1" fill="#e03546"/>
    <rect x="12" y="7" width="1" height="2" fill="#e03546"/>
    <rect x="11" y="9" width="1" height="1" fill="#e03546"/>
    <rect x="13" y="9" width="1" height="1" fill="#e03546"/>
    <rect x="10" y="10" width="1" height="1" fill="#e03546"/>
    <rect x="14" y="10" width="1" height="1" fill="#e03546"/>`,
  menu: `
    <rect x="2" y="3" width="12" height="2" fill="#241013"/>
    <rect x="2" y="7" width="12" height="2" fill="#241013"/>
    <rect x="2" y="11" width="12" height="2" fill="#241013"/>`,
  star: `
    <rect x="6" y="0" width="4" height="15" fill="#1d090c"/>
    <rect x="0" y="5" width="16" height="5" fill="#1d090c"/>
    <rect x="3" y="3" width="10" height="10" fill="#1d090c"/>
    <rect x="2" y="10" width="5" height="5" fill="#1d090c"/>
    <rect x="9" y="10" width="5" height="5" fill="#1d090c"/>
    <rect x="7" y="1" width="2" height="12" fill="#e3ac36"/>
    <rect x="1" y="6" width="14" height="3" fill="#e3ac36"/>
    <rect x="4" y="4" width="8" height="8" fill="#ffe680"/>
    <rect x="3" y="11" width="3" height="3" fill="#e3ac36"/>
    <rect x="10" y="11" width="3" height="3" fill="#e3ac36"/>
    <rect x="6" y="5" width="2" height="2" fill="#ffffff"/>`,
  snowflake: `
    <rect x="6" y="0" width="4" height="16" fill="#1e4b7a"/>
    <rect x="0" y="6" width="16" height="4" fill="#1e4b7a"/>
    <rect x="2" y="2" width="4" height="4" fill="#1e4b7a"/>
    <rect x="10" y="2" width="4" height="4" fill="#1e4b7a"/>
    <rect x="2" y="10" width="4" height="4" fill="#1e4b7a"/>
    <rect x="10" y="10" width="4" height="4" fill="#1e4b7a"/>
    <rect x="7" y="1" width="2" height="14" fill="#8fd6ff"/>
    <rect x="1" y="7" width="14" height="2" fill="#8fd6ff"/>
    <rect x="3" y="3" width="2" height="2" fill="#ffffff"/>
    <rect x="11" y="3" width="2" height="2" fill="#ffffff"/>
    <rect x="3" y="11" width="2" height="2" fill="#ffffff"/>
    <rect x="11" y="11" width="2" height="2" fill="#ffffff"/>
    <rect x="5" y="5" width="6" height="6" fill="#d9f3ff"/>
    <rect x="7" y="7" width="2" height="2" fill="#ffffff"/>`,
  bell: `
    <rect x="5" y="0" width="6" height="3" fill="#1d090c"/>
    <rect x="6" y="1" width="4" height="2" fill="#e03546"/>
    <rect x="4" y="3" width="8" height="8" fill="#1d090c"/>
    <rect x="2" y="9" width="12" height="4" fill="#1d090c"/>
    <rect x="5" y="4" width="6" height="6" fill="#e3ac36"/>
    <rect x="3" y="10" width="10" height="2" fill="#e3ac36"/>
    <rect x="6" y="4" width="2" height="5" fill="#ffe680"/>
    <rect x="6" y="13" width="4" height="2" fill="#1d090c"/>
    <rect x="7" y="13" width="2" height="2" fill="#e3ac36"/>`,
  tree: `
    <rect x="6" y="0" width="4" height="3" fill="#1d090c"/>
    <rect x="7" y="1" width="2" height="2" fill="#ffe680"/>
    <rect x="5" y="3" width="6" height="3" fill="#1d090c"/>
    <rect x="3" y="6" width="10" height="3" fill="#1d090c"/>
    <rect x="1" y="9" width="14" height="5" fill="#1d090c"/>
    <rect x="6" y="3" width="4" height="3" fill="#2e7557"/>
    <rect x="4" y="6" width="8" height="3" fill="#1b4d3a"/>
    <rect x="2" y="9" width="12" height="4" fill="#143d2d"/>
    <rect x="6" y="13" width="4" height="3" fill="#703922"/>
    <rect x="6" y="7" width="2" height="2" fill="#e03546"/>
    <rect x="10" y="10" width="2" height="2" fill="#ffe680"/>`,
  pine: `
    <rect x="6" y="1" width="4" height="3" fill="#1d090c"/>
    <rect x="7" y="2" width="2" height="2" fill="#d9f3ff"/>
    <rect x="4" y="4" width="8" height="3" fill="#1d090c"/>
    <rect x="2" y="7" width="12" height="3" fill="#1d090c"/>
    <rect x="1" y="10" width="14" height="4" fill="#1d090c"/>
    <rect x="5" y="4" width="6" height="3" fill="#2e7557"/>
    <rect x="3" y="7" width="10" height="3" fill="#1b4d3a"/>
    <rect x="2" y="10" width="12" height="3" fill="#0e2b20"/>
    <rect x="7" y="13" width="2" height="2" fill="#703922"/>`,
  gift: `
    <rect x="4" y="1" width="8" height="3" fill="#1d090c"/>
    <rect x="5" y="2" width="6" height="2" fill="#ffe680"/>
    <rect x="2" y="4" width="12" height="11" fill="#1d090c"/>
    <rect x="3" y="5" width="10" height="2" fill="#e03546"/>
    <rect x="3" y="8" width="10" height="6" fill="#b81d2c"/>
    <rect x="7" y="5" width="2" height="9" fill="#ffe680"/>
    <rect x="3" y="10" width="10" height="2" fill="#e3ac36"/>`,
  music: `
    <rect x="5" y="1" width="10" height="5" fill="#1d090c"/>
    <rect x="5" y="5" width="4" height="7" fill="#1d090c"/>
    <rect x="11" y="5" width="4" height="6" fill="#1d090c"/>
    <rect x="2" y="9" width="7" height="6" fill="#1d090c"/>
    <rect x="8" y="8" width="7" height="6" fill="#1d090c"/>
    <rect x="6" y="2" width="8" height="3" fill="#ffe680"/>
    <rect x="6" y="5" width="2" height="6" fill="#e3ac36"/>
    <rect x="12" y="5" width="2" height="5" fill="#e3ac36"/>
    <rect x="3" y="10" width="5" height="4" fill="#e03546"/>
    <rect x="9" y="9" width="5" height="4" fill="#e03546"/>
    <rect x="4" y="11" width="2" height="1" fill="#ffffff"/>`,
  musicbox: `
    <rect x="1" y="1" width="14" height="5" fill="#1d090c"/>
    <rect x="2" y="2" width="12" height="4" fill="#e03546"/>
    <rect x="3" y="3" width="10" height="2" fill="#ffe680"/>
    <rect x="1" y="6" width="14" height="9" fill="#1d090c"/>
    <rect x="2" y="7" width="12" height="7" fill="#8c1320"/>
    <rect x="7" y="8" width="2" height="4" fill="#ffe680"/>
    <rect x="9" y="8" width="2" height="1" fill="#ffe680"/>
    <rect x="5" y="11" width="2" height="2" fill="#ffe680"/>`,
  scroll: `
    <rect x="3" y="1" width="10" height="14" fill="#1d090c"/>
    <rect x="4" y="2" width="8" height="12" fill="#fbf1de"/>
    <rect x="2" y="2" width="12" height="2" fill="#e3ac36"/>
    <rect x="2" y="12" width="12" height="2" fill="#e3ac36"/>
    <rect x="5" y="5" width="6" height="1" fill="#703922"/>
    <rect x="5" y="7" width="6" height="1" fill="#703922"/>
    <rect x="5" y="9" width="4" height="1" fill="#b81d2c"/>`,
  card: `
    <rect x="2" y="2" width="12" height="12" fill="#1d090c"/>
    <rect x="3" y="3" width="10" height="10" fill="#e3ac36"/>
    <rect x="4" y="4" width="8" height="8" fill="#fbf1de"/>
    <rect x="7" y="5" width="2" height="6" fill="#b81d2c"/>
    <rect x="5" y="7" width="6" height="2" fill="#b81d2c"/>`,
  lock: `
    <rect x="4" y="1" width="8" height="6" fill="#1d090c"/>
    <rect x="5" y="2" width="6" height="5" fill="#ffe680"/>
    <rect x="6" y="3" width="4" height="4" fill="#1d090c"/>
    <rect x="3" y="7" width="10" height="8" fill="#1d090c"/>
    <rect x="4" y="8" width="8" height="6" fill="#e3ac36"/>
    <rect x="7" y="9" width="2" height="3" fill="#1d090c"/>`,
  unlock: `
    <rect x="7" y="0" width="7" height="7" fill="#1d090c"/>
    <rect x="8" y="1" width="5" height="6" fill="#6ee7b7"/>
    <rect x="9" y="2" width="3" height="4" fill="#1d090c"/>
    <rect x="3" y="7" width="10" height="8" fill="#1d090c"/>
    <rect x="4" y="8" width="8" height="6" fill="#2e7557"/>
    <rect x="7" y="9" width="2" height="3" fill="#ffe680"/>`,
  key: `
    <rect x="1" y="4" width="8" height="8" fill="#1d090c"/>
    <rect x="8" y="6" width="7" height="4" fill="#1d090c"/>
    <rect x="10" y="9" width="5" height="4" fill="#1d090c"/>
    <rect x="2" y="5" width="6" height="6" fill="#ffe680"/>
    <rect x="4" y="7" width="2" height="2" fill="#1d090c"/>
    <rect x="8" y="7" width="6" height="2" fill="#e3ac36"/>
    <rect x="11" y="9" width="1" height="3" fill="#e3ac36"/>
    <rect x="13" y="9" width="1" height="2" fill="#e3ac36"/>`,
  snowman: `
    <rect x="4" y="0" width="8" height="4" fill="#1d090c"/>
    <rect x="4" y="3" width="8" height="1" fill="#e03546"/>
    <rect x="4" y="4" width="8" height="4" fill="#1d090c"/>
    <rect x="3" y="8" width="10" height="7" fill="#1d090c"/>
    <rect x="5" y="4" width="6" height="4" fill="#ffffff"/>
    <rect x="4" y="8" width="8" height="6" fill="#ffffff"/>
    <rect x="6" y="5" width="1" height="1" fill="#1d090c"/>
    <rect x="9" y="5" width="1" height="1" fill="#1d090c"/>
    <rect x="7" y="6" width="3" height="1" fill="#f77f00"/>
    <rect x="5" y="8" width="6" height="1" fill="#e03546"/>`,
  mug: `
    <rect x="5" y="2" width="1" height="2" fill="#ffffff"/>
    <rect x="8" y="1" width="1" height="3" fill="#ffffff"/>
    <rect x="2" y="4" width="10" height="11" fill="#1d090c"/>
    <rect x="3" y="5" width="8" height="9" fill="#e03546"/>
    <rect x="4" y="6" width="6" height="2" fill="#5c2b1a"/>
    <rect x="11" y="6" width="3" height="2" fill="#e03546"/>
    <rect x="13" y="8" width="1" height="3" fill="#e03546"/>
    <rect x="11" y="11" width="3" height="2" fill="#e03546"/>
    <rect x="5" y="10" width="4" height="2" fill="#ffe680"/>`,
  sparkle: `
    <rect x="6" y="0" width="4" height="16" fill="#1d090c"/>
    <rect x="0" y="6" width="16" height="4" fill="#1d090c"/>
    <rect x="4" y="4" width="8" height="8" fill="#1d090c"/>
    <rect x="7" y="1" width="2" height="14" fill="#e3ac36"/>
    <rect x="1" y="7" width="14" height="2" fill="#e3ac36"/>
    <rect x="5" y="5" width="6" height="6" fill="#ffe680"/>
    <rect x="7" y="7" width="2" height="2" fill="#ffffff"/>`,
  holly: `
    <rect x="1" y="5" width="7" height="6" fill="#1d090c"/>
    <rect x="8" y="5" width="7" height="6" fill="#1d090c"/>
    <rect x="2" y="6" width="5" height="4" fill="#1b4d3a"/>
    <rect x="9" y="6" width="5" height="4" fill="#2e7557"/>
    <rect x="4" y="4" width="3" height="2" fill="#2e7557"/>
    <rect x="9" y="10" width="3" height="2" fill="#1b4d3a"/>
    <rect x="6" y="7" width="2" height="2" fill="#e03546"/>
    <rect x="8" y="6" width="2" height="2" fill="#e03546"/>
    <rect x="7" y="9" width="2" height="2" fill="#b81d2c"/>`,
  candle: `
    <rect x="6" y="0" width="4" height="5" fill="#1d090c"/>
    <rect x="7" y="1" width="2" height="4" fill="#ffe680"/>
    <rect x="7" y="3" width="2" height="2" fill="#ff9f1c"/>
    <rect x="4" y="5" width="8" height="9" fill="#1d090c"/>
    <rect x="5" y="5" width="6" height="8" fill="#fff4de"/>
    <rect x="9" y="5" width="2" height="8" fill="#d9c2a3"/>
    <rect x="2" y="13" width="12" height="3" fill="#1d090c"/>
    <rect x="3" y="13" width="10" height="2" fill="#e3ac36"/>`,
  snowcloud: `
    <rect x="3" y="2" width="10" height="7" fill="#1e4b7a"/>
    <rect x="1" y="4" width="14" height="6" fill="#1e4b7a"/>
    <rect x="4" y="3" width="8" height="5" fill="#ffffff"/>
    <rect x="2" y="5" width="12" height="4" fill="#d9f3ff"/>
    <rect x="4" y="11" width="2" height="2" fill="#ffffff"/>
    <rect x="8" y="12" width="2" height="2" fill="#8fd6ff"/>
    <rect x="11" y="10" width="2" height="2" fill="#ffffff"/>`,
  party: `
    <rect x="2" y="10" width="6" height="5" fill="#1d090c"/>
    <rect x="3" y="11" width="4" height="3" fill="#e3ac36"/>
    <rect x="5" y="8" width="4" height="4" fill="#e03546"/>
    <rect x="7" y="5" width="4" height="4" fill="#ffe680"/>
    <rect x="11" y="2" width="2" height="2" fill="#6ee7b7"/>
    <rect x="4" y="3" width="2" height="2" fill="#ff9ca4"/>
    <rect x="12" y="7" width="2" height="2" fill="#8fd6ff"/>`,
  play: `<rect x="4" y="3" width="2" height="10" fill="currentColor"/><rect x="6" y="4" width="2" height="8" fill="currentColor"/><rect x="8" y="5" width="2" height="6" fill="currentColor"/><rect x="10" y="6" width="2" height="4" fill="currentColor"/><rect x="12" y="7" width="1" height="2" fill="currentColor"/>`,
  stop: `<rect x="4" y="4" width="8" height="8" fill="currentColor"/>`,
  check: `<rect x="2" y="8" width="2" height="2" fill="currentColor"/><rect x="4" y="10" width="2" height="2" fill="currentColor"/><rect x="6" y="8" width="2" height="2" fill="currentColor"/><rect x="8" y="6" width="2" height="2" fill="currentColor"/><rect x="10" y="4" width="2" height="2" fill="currentColor"/><rect x="12" y="2" width="2" height="2" fill="currentColor"/>`,
  warn: `<rect x="6" y="1" width="4" height="3" fill="#1d090c"/><rect x="4" y="4" width="8" height="4" fill="#1d090c"/><rect x="2" y="8" width="12" height="6" fill="#1d090c"/><rect x="7" y="2" width="2" height="2" fill="#ffe680"/><rect x="5" y="4" width="6" height="4" fill="#ffe680"/><rect x="3" y="8" width="10" height="5" fill="#e3ac36"/><rect x="7" y="5" width="2" height="4" fill="#1d090c"/><rect x="7" y="10" width="2" height="2" fill="#1d090c"/>`,
  admin: `<rect x="4" y="1" width="8" height="6" fill="#1d090c"/><rect x="5" y="2" width="6" height="5" fill="#ffe680"/><rect x="6" y="3" width="4" height="3" fill="#4a2213"/><rect x="3" y="7" width="10" height="7" fill="#e3ac36"/><rect x="7" y="9" width="2" height="3" fill="#1d090c"/>`,
  refresh: `<rect x="4" y="3" width="7" height="2" fill="currentColor"/><rect x="9" y="1" width="2" height="6" fill="currentColor"/><rect x="11" y="3" width="2" height="2" fill="currentColor"/><rect x="5" y="11" width="7" height="2" fill="currentColor"/><rect x="5" y="9" width="2" height="6" fill="currentColor"/><rect x="3" y="11" width="2" height="2" fill="currentColor"/>`,
  download: `<rect x="7" y="2" width="2" height="7" fill="currentColor"/><rect x="5" y="7" width="6" height="2" fill="currentColor"/><rect x="6" y="9" width="4" height="2" fill="currentColor"/><rect x="3" y="12" width="10" height="2" fill="currentColor"/>`,
  trash: `<rect x="4" y="2" width="8" height="2" fill="currentColor"/><rect x="3" y="4" width="10" height="2" fill="currentColor"/><rect x="4" y="6" width="8" height="8" fill="currentColor"/><rect x="6" y="8" width="1" height="4" fill="#fbf1de"/><rect x="9" y="8" width="1" height="4" fill="#fbf1de"/>`,
  home: `<rect x="7" y="2" width="2" height="2" fill="currentColor"/><rect x="5" y="4" width="6" height="2" fill="currentColor"/><rect x="3" y="6" width="10" height="2" fill="currentColor"/><rect x="4" y="8" width="8" height="6" fill="currentColor"/><rect x="7" y="10" width="2" height="4" fill="#fbf1de"/>`,
  replay: `<rect x="4" y="3" width="8" height="2" fill="currentColor"/><rect x="10" y="5" width="2" height="6" fill="currentColor"/><rect x="4" y="11" width="8" height="2" fill="currentColor"/><rect x="4" y="5" width="2" height="4" fill="currentColor"/><rect x="2" y="3" width="4" height="2" fill="currentColor"/><rect x="4" y="1" width="2" height="2" fill="currentColor"/>`
};

const EMOJI_TO_SPRITE = {
  "🎄": "tree", "❄️": "snowflake", "⛄": "snowman", "🔔": "bell",
  "☕": "mug", "✨": "sparkle", "🌿": "holly", "🎁": "gift",
  "🕯️": "candle", "🌲": "pine", "🎶": "music", "🌨️": "snowcloud",
  "🎉": "party", "🌟": "star", "✉️": "envelope"
};

function pixelIcon(name, size = 20) {
  const key = PIXEL_SPRITES[name] ? name : (EMOJI_TO_SPRITE[name] || "star");
  return `<svg class="px-icon" viewBox="0 0 16 16" width="${size}" height="${size}" shape-rendering="crispEdges">${PIXEL_SPRITES[key]}</svg>`;
}

function hydrateStaticPixelIcons() {
  document.querySelectorAll("[data-px-icon]").forEach((el) => {
    const key = el.dataset.pxIcon;
    const size = Number(el.dataset.pxSize || 18);
    el.innerHTML = pixelIcon(key, size);
  });
}

// ==================== YOUTUBE SHARED UTILITIES & COORDINATOR ====================
function extractYouTubeId(url) {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/
  ];
  for (const p of patterns) {
    const m = trimmed.match(p);
    if (m && m[1]) return m[1];
  }
  return null;
}

const YouTubeManager = (() => {
  const callbacks = [];
  let apiReady = false;

  function notifyReady() {
    if (apiReady) return;
    apiReady = true;
    while (callbacks.length) {
      const fn = callbacks.shift();
      try { fn(); } catch (e) { console.warn("YouTube init callback error:", e); }
    }
  }

  window.onYouTubeIframeAPIReady = notifyReady;

  return {
    onReady(fn) {
      if (apiReady || (window.YT && window.YT.Player)) {
        apiReady = true;
        try { fn(); } catch (e) { console.warn("YouTube init callback error:", e); }
      } else {
        callbacks.push(fn);
      }
    }
  };
})();

// ==================== AUDIO ENGINE (WEB AUDIO SFX + HYBRID BGM "HOME" WITH SMOOTH FADE) ====================
const AudioEngine = (() => {
  let ctx = null;
  let userInteracted = false;

  // Hybrid BGM: supports Local MP3 (`bgmLocalFile`) + YouTube IFrame Player (`#yt-bgm-player`)
  let bgmYtPlayer = null;
  let bgmYtReady = false;
  let bgmYtFailed = false;
  let bgmAudioEl = null;
  let bgmPausedForPuzzle1 = false;

  // Smooth Fade State (zero race conditions via cancelAnimationFrame)
  let fadeRafId = null;
  let currentBgmVol = 0; // 0..100 normalized scale
  let lastSyncedPhase = null;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  function playTone(freq, duration = 0.14, type = "sine", volume = 0.08, delay = 0) {
    if (!state.soundEnabled) return;
    const c = ensureCtx();
    if (!c || !freq) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function getTargetVolume() {
    const v = BGM_CONFIG && typeof BGM_CONFIG.volume === "number" ? BGM_CONFIG.volume : 38;
    return Math.max(0, Math.min(100, v));
  }

  function getBgmLocalPath() {
    if (!BGM_CONFIG) return "";
    return (BGM_CONFIG.bgmLocalFile || BGM_CONFIG.mp3Url || "").trim();
  }

  function getBgmYoutubeUrl() {
    if (!BGM_CONFIG) return "";
    return (BGM_CONFIG.bgmYoutubeUrl || BGM_CONFIG.youtubeUrl || "").trim();
  }

  function cancelFade() {
    if (fadeRafId !== null) {
      cancelAnimationFrame(fadeRafId);
      fadeRafId = null;
    }
  }

  function applyBgmVolume(vol0to100) {
    const clamped = Math.max(0, Math.min(100, vol0to100));
    currentBgmVol = clamped;
    if (bgmAudioEl) {
      try { bgmAudioEl.volume = clamped / 100; } catch (e) {}
      return;
    }
    if (!bgmYtFailed && bgmYtReady && bgmYtPlayer && typeof bgmYtPlayer.setVolume === "function") {
      try { bgmYtPlayer.setVolume(Math.round(clamped)); } catch (e) {}
    }
  }

  function isBgmPlaying() {
    if (bgmAudioEl) return !bgmAudioEl.paused;
    if (!bgmYtFailed && bgmYtReady && bgmYtPlayer && typeof bgmYtPlayer.getPlayerState === "function") {
      try {
        const st = bgmYtPlayer.getPlayerState();
        return st === YT.PlayerState.PLAYING || st === YT.PlayerState.BUFFERING;
      } catch (e) { return false; }
    }
    return false;
  }

  function hardStartBgm() {
    if (bgmAudioEl) {
      bgmAudioEl.play().catch(() => {});
      return;
    }
    if (!bgmYtFailed && bgmYtReady && bgmYtPlayer && typeof bgmYtPlayer.playVideo === "function") {
      try {
        bgmYtPlayer.unMute();
        bgmYtPlayer.playVideo();
      } catch (e) {}
    }
  }

  function hardPauseBgm() {
    if (bgmAudioEl) {
      try { bgmAudioEl.pause(); } catch (e) {}
      return;
    }
    if (bgmYtReady && bgmYtPlayer && typeof bgmYtPlayer.pauseVideo === "function") {
      try { bgmYtPlayer.pauseVideo(); } catch (e) {}
    }
  }

  /**
   * Giảm âm lượng BGM mượt mà về 0 rồi mới pause() (hỗ trợ cả <audio> và YouTube Player).
   */
  function fadeOutBGM(durationMs = 1500) {
    cancelFade();
    if (!isBgmPlaying() && currentBgmVol <= 0.5) {
      applyBgmVolume(0);
      hardPauseBgm();
      return;
    }
    if (durationMs <= 0) {
      applyBgmVolume(0);
      hardPauseBgm();
      return;
    }

    const startVol = currentBgmVol > 0 ? currentBgmVol : getTargetVolume();
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / durationMs);
      // Ease-out quad curve for silky smooth fade down
      const eased = 1 - (1 - progress) * (1 - progress);
      const nextVol = startVol * (1 - eased);
      applyBgmVolume(nextVol);

      if (progress < 1) {
        fadeRafId = requestAnimationFrame(step);
      } else {
        fadeRafId = null;
        applyBgmVolume(0);
        hardPauseBgm();
      }
    }

    fadeRafId = requestAnimationFrame(step);
  }

  /**
   * Đặt âm lượng = 0 (nếu chưa phát), bắt đầu phát rồi tăng mượt lên targetVolume.
   */
  function fadeInBGM(targetVolume = getTargetVolume(), durationMs = 1800) {
    cancelFade();
    if (!userInteracted || !state.soundEnabled || bgmPausedForPuzzle1) return;

    const target = Math.max(0, Math.min(100, targetVolume));
    const alreadyPlaying = isBgmPlaying();
    if (!alreadyPlaying) {
      applyBgmVolume(0);
      hardStartBgm();
    }

    if (durationMs <= 0) {
      applyBgmVolume(target);
      return;
    }

    const startVol = alreadyPlaying ? currentBgmVol : 0;
    if (Math.abs(target - startVol) < 0.5 && alreadyPlaying) {
      applyBgmVolume(target);
      return;
    }

    const startTime = performance.now();

    function step(now) {
      // Abort safely if user muted or entered puzzle1 mid-fade
      if (!state.soundEnabled || bgmPausedForPuzzle1) {
        fadeRafId = null;
        return;
      }
      const progress = Math.min(1, (now - startTime) / durationMs);
      // Smooth ease-in-out quad curve
      const eased = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      const nextVol = startVol + (target - startVol) * eased;
      applyBgmVolume(nextVol);

      if (progress < 1) {
        fadeRafId = requestAnimationFrame(step);
      } else {
        fadeRafId = null;
        applyBgmVolume(target);
      }
    }

    fadeRafId = requestAnimationFrame(step);
  }

  function stopBgmImmediate() {
    cancelFade();
    applyBgmVolume(0);
    hardPauseBgm();
  }

  function initLocalAudio(path) {
    if (!path || bgmAudioEl) return;
    bgmAudioEl = new Audio(path);
    bgmAudioEl.loop = true;
    bgmAudioEl.preload = "auto";
    bgmAudioEl.volume = 0;
  }

  function initBgmPlayer() {
    const localPath = getBgmLocalPath();
    if (localPath) {
      initLocalAudio(localPath);
      return;
    }

    const bgmId = extractYouTubeId(getBgmYoutubeUrl());
    if (!bgmId) return;

    YouTubeManager.onReady(() => {
      if (bgmYtPlayer || !document.getElementById("yt-bgm-player")) return;
      const playerVars = {
        enablejsapi: 1,
        autoplay: 0,
        controls: 0,
        loop: 1,
        playlist: bgmId,
        modestbranding: 1,
        rel: 0,
        playsinline: 1
      };
      if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        playerVars.origin = window.location.origin;
      }

      bgmYtPlayer = new YT.Player("yt-bgm-player", {
        height: "200",
        width: "200",
        videoId: bgmId,
        playerVars,
        events: {
          onReady: (ev) => {
            bgmYtReady = true;
            try {
              ev.target.unMute();
              ev.target.setVolume(0);
            } catch (e) {}
            if (userInteracted && state.soundEnabled && !bgmPausedForPuzzle1) {
              fadeInBGM(getTargetVolume(), 1400);
            }
          },
          onStateChange: (ev) => {
            if (ev.data === YT.PlayerState.ENDED && state.soundEnabled && !bgmPausedForPuzzle1) {
              try {
                ev.target.seekTo(0);
                ev.target.playVideo();
              } catch (e) {}
            }
          },
          onError: () => {
            bgmYtFailed = true;
            const fallbackPath = getBgmLocalPath();
            if (fallbackPath) {
              initLocalAudio(fallbackPath);
              if (userInteracted && state.soundEnabled && !bgmPausedForPuzzle1) {
                fadeInBGM(getTargetVolume(), 1400);
              }
            }
          }
        }
      });
    });
  }

  function syncBgmForPhase(phase) {
    const enteringPuzzle1 = phase === "puzzle1";
    const leavingPuzzle1 = lastSyncedPhase === "puzzle1" && !enteringPuzzle1;
    lastSyncedPhase = phase;
    bgmPausedForPuzzle1 = enteringPuzzle1;

    if (!state.soundEnabled) {
      stopBgmImmediate();
      return;
    }

    if (enteringPuzzle1) {
      // Mượt mà giảm âm lượng BGM xuống 0 trong 1500ms khi bước vào Puzzle 1
      fadeOutBGM(1500);
    } else if (userInteracted) {
      if (leavingPuzzle1 || !isBgmPlaying()) {
        // Vang lên từ từ 1800ms khi rời Puzzle 1 sang Cutscene 2 / Puzzle 2 hoặc khi chưa phát
        fadeInBGM(getTargetVolume(), 1800);
      }
    }
  }

  function unlock() {
    userInteracted = true;
    ensureCtx();
    bgmPausedForPuzzle1 = state.phase === "puzzle1";
    if (state.soundEnabled && !bgmPausedForPuzzle1 && !isBgmPlaying() && fadeRafId === null) {
      fadeInBGM(getTargetVolume(), 1200);
    }
  }

  document.addEventListener("pointerdown", () => {
    userInteracted = true;
    if (state.soundEnabled && state.phase !== "puzzle1" && !isBgmPlaying() && fadeRafId === null) {
      fadeInBGM(getTargetVolume(), 1200);
    }
  }, { passive: true });

  initBgmPlayer();

  return {
    unlock,
    fadeOutBGM,
    fadeInBGM,
    stopBgmImmediate,
    startBGM() {
      userInteracted = true;
      bgmPausedForPuzzle1 = state.phase === "puzzle1";
      if (state.soundEnabled && !bgmPausedForPuzzle1 && !isBgmPlaying()) {
        fadeInBGM(getTargetVolume(), 1400);
      }
    },
    syncBgmForPhase,
    setYouTubeActive(active) {
      if (active) {
        bgmPausedForPuzzle1 = true;
        fadeOutBGM(600);
      } else {
        syncBgmForPhase(state.phase);
      }
    },
    click() { playTone(620, 0.06, "triangle", 0.06); },
    blip() { playTone(380 + Math.random() * 45, 0.045, "square", 0.028); },
    openLetter() {
      playTone(440, 0.12, "triangle", 0.07, 0);
      playTone(554.37, 0.14, "triangle", 0.07, 0.08);
      playTone(659.25, 0.22, "triangle", 0.08, 0.16);
    },
    collect() {
      playTone(587.33, 0.11, "sine", 0.08, 0);
      playTone(880, 0.22, "triangle", 0.09, 0.09);
    },
    correct() {
      playTone(523.25, 0.12, "triangle", 0.08, 0);
      playTone(659.25, 0.12, "triangle", 0.08, 0.09);
      playTone(783.99, 0.24, "triangle", 0.09, 0.18);
    },
    wrong() {
      playTone(230, 0.14, "sawtooth", 0.06, 0);
      playTone(185, 0.22, "sawtooth", 0.06, 0.12);
    },
    puzzleComplete() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playTone(f, 0.28, "triangle", 0.09, i * 0.11);
      });
    }
  };
})();

// ==================== PIXEL SQUARE SNOW CANVAS ====================
const SnowEngine = (() => {
  const canvas = document.getElementById("snowCanvas");
  const ctx = canvas.getContext("2d");
  let flakes = [];
  let heavy = false;
  const SIZES = [2, 2, 3, 3, 4];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    ctx.imageSmoothingEnabled = false;
  }

  function initFlakes(count) {
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: SIZES[Math.floor(Math.random() * SIZES.length)],
      speedY: Math.random() * 0.85 + 0.35,
      speedX: (Math.random() - 0.5) * 0.45,
      alpha: Math.random() * 0.55 + 0.35
    }));
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    for (const f of flakes) {
      f.y += heavy ? f.speedY * 1.85 : f.speedY;
      f.x += f.speedX + Math.sin(f.y * 0.015) * 0.3;
      if (f.y > canvas.height + 6) {
        f.y = -6;
        f.x = Math.random() * canvas.width;
      }
      if (f.x > canvas.width + 6) f.x = -6;
      if (f.x < -6) f.x = canvas.width + 6;
      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
      ctx.fillRect(Math.round(f.x), Math.round(f.y), f.size, f.size);
    }
    requestAnimationFrame(loop);
  }

  resize();
  initFlakes(76);
  window.addEventListener("resize", resize);
  requestAnimationFrame(loop);

  return {
    setHeavy(isHeavy) {
      heavy = isHeavy;
      if (isHeavy && flakes.length < 150) initFlakes(165);
      if (!isHeavy && flakes.length > 90) initFlakes(76);
    }
  };
})();

// ==================== TOAST & CONFIRM HELPERS ====================
function showToast(msg, isError = false) {
  const container = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = "toast" + (isError ? " toast-error" : "");
  el.innerHTML = `${pixelIcon(isError ? "warn" : "sparkle", 18)}<span>${msg}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateX(20px)";
    el.style.transition = "all 0.2s steps(4)";
    setTimeout(() => el.remove(), 220);
  }, 3200);
}

let confirmCallback = null;
function showConfirm(title, message, onOk) {
  document.getElementById("confirm-title").textContent = title;
  document.getElementById("confirm-message").textContent = message;
  confirmCallback = onOk;
  openModal("modal-confirm");
}

function openModal(id) { document.getElementById(id).classList.remove("hidden"); }
function closeModal(id) { document.getElementById(id).classList.add("hidden"); }
