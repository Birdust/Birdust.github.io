// 깊이 Z는 카메라 정면 방향의 거리라서 화면 가장자리 점에서는 카메라에서 점까지 거리와 다르다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const cx = 100, cy = 40, gy = 300, px = 420;
export default [
  box(cx - 40, cy - 36, 80, 32, "카메라", { bg: C.gray, size: 16 }),
  link(0, gy, 520, gy, { line: true, sw: 3 }),
  link(cx, cy, cx, gy, { line: true, color: S.blue, sw: 3 }),
  text(cx - 76, (cy + gy) / 2 - 10, "깊이 Z", { size: 18, color: S.blue }),
  link(cx, gy + 18, px, gy + 18, { line: true, color: MUTED, sw: 2 }),
  text((cx + px) / 2 - 10, gy + 26, "X", { size: 18, color: MUTED }),
  link(cx, cy, px, gy, { line: true, color: S.red, sw: 3 }),
  text(280, 130, "거리 √(X² + Y² + Z²)", { size: 18, color: S.red }),
  box(px - 8, gy - 8, 16, 16, "", { shape: "ellipse", bg: C.red, stroke: S.red }),
  text(px - 30, gy - 40, "가장자리 점", { size: 16, color: S.red }),
];
