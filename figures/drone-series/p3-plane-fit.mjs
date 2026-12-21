// 옆에서 본 1m 칸 하나. 잡음 섞인 점들에 평면을 맞추고 기울기를 8도와 비교한다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const off = [6, -9, 3, 11, -5, -12, 8, 1, -7, 10, -3, 5, -10, 7, -2, 12, -8, 4];
const panel = (ox, slopeDeg, color, label) => {
  const W = 300, base = 200, t = Math.tan((slopeDeg * Math.PI) / 180);
  const els = [];
  off.forEach((o, i) => {
    const x = 10 + (i * (W - 20)) / (off.length - 1);
    const y = base - x * t + o;
    els.push(box(ox + x - 4, y - 4, 8, 8, "", { shape: "ellipse", bg: MUTED, stroke: MUTED }));
  });
  els.push(link(ox, base, ox + W, base - W * t, { line: true, color, sw: 3, rough: 0 }));
  els.push(link(ox, base + 30, ox + W, base + 30, { both: true, color: MUTED, sw: 1 }));
  els.push(text(ox + W / 2 - 14, base + 38, "1m", { size: 14, color: MUTED }));
  els.push(text(ox, 80, label, { size: 18, color }));
  return els;
};
export default [
  ...panel(0, 0, S.green, "평지 칸"),
  text(0, 260, "맞춘 평면 0도 → 안전", { size: 16, color: S.green }),
  ...panel(380, 15, S.red, "비탈 칸"),
  text(380, 260, "맞춘 평면 15도 → 위험", { size: 16, color: S.red }),
  text(720, 200, "기준 8도", { size: 16 }),
  box(720, 236, 14, 14, "", { shape: "ellipse", bg: MUTED, stroke: MUTED }),
  text(742, 234, "깊이로 잰 점", { size: 14, color: MUTED }),
];
