// 각도와 거리로 점 위치 구하기. X=-3.87 Y=0.24 인 점은 센서 뒤쪽 3.87m 왼쪽 0.24m
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const ox = 520, oy = 200, k = 100; // 1m = 100px
const px = ox - 3.87 * k, py = oy - 0.24 * k;
export default [
  link(ox - 440, oy, ox + 150, oy, { color: MUTED, sw: 1 }),
  link(ox, oy + 90, ox, oy - 110, { color: MUTED, sw: 1 }),
  text(ox + 120, oy + 10, "x 앞", { size: 18, color: MUTED }),
  text(ox + 10, oy - 120, "y 왼쪽", { size: 18, color: MUTED }),
  box(ox - 16, oy - 16, 32, 32, "", { shape: "ellipse", bg: C.blue, stroke: S.blue }),
  text(ox - 20, oy + 24, "라이다", { size: 16, color: S.blue }),
  link(ox, oy, px + 6, py + 1, { color: S.red, rough: 0 }),
  box(px - 7, py - 7, 14, 14, "", { shape: "ellipse", bg: S.red, stroke: S.red }),
  text(px - 40, py - 44, "X -3.87 / Y 0.24", { size: 18, color: S.red }),
  text(ox - 250, oy - 50, "거리 3.88m", { size: 18, color: S.red }),
  arrow(ox + 40, oy, [[10, -40], [-30, -50]], { curve: true, color: S.violet, sw: 1 }),
  text(ox + 46, oy - 70, "176도", { size: 18, color: S.violet }),
];
