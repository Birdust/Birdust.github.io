// 3×3 512를 바로 걸면 236만 / 1×1 256으로 줄이고 3×3 512를 걸면 131만 (2절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const H = 64, R1 = 30, R2 = 220;
const ch = (x, y, n, w = 110) => box(x, y, w, H, `${n}채널`, { bg: C.gray, stroke: MUTED, size: 20 });
const conv = (x, y, s, w = 130) => box(x, y, w, H, s, { bg: C.blue, stroke: S.blue, size: 20 });
const go = (x1, x2, y) => link(x1 + 4, y + H / 2, x2 - 4, y + H / 2, {});
const num = (x, y, s, o = {}) => text(x, y, s, { size: 20, color: S.blue, ...o });

export default [
  text(0, 0, "바로 3×3", { size: 20 }),
  ch(0, R1 + 14, 512),
  go(110, 170, R1 + 14),
  conv(170, R1 + 14, "3×3 512"),
  go(300, 360, R1 + 14),
  ch(360, R1 + 14, 512),
  num(200, R1 + 14 + H + 10, "236만", { size: 22, color: S.red }),

  text(0, R2 - 30, "1×1로 먼저 줄이기", { size: 20 }),
  ch(0, R2 + 14, 512),
  go(110, 150, R2 + 14),
  conv(150, R2 + 14, "1×1 256", 110),
  go(260, 300, R2 + 14),
  ch(300, R2 + 14, 256),
  go(410, 450, R2 + 14),
  conv(450, R2 + 14, "3×3 512"),
  go(580, 620, R2 + 14),
  ch(620, R2 + 14, 512),
  num(170, R2 + 14 + H + 10, "13만"),
  num(480, R2 + 14 + H + 10, "118만"),
  text(260, R2 + 14 + H + 56, "13만 + 118만 = 131만", { size: 22, color: S.green }),
];
