// 도로 방향이 45° 경계에 가까울수록 GPS 흔들림만으로 네 방향 분류가 뒤집히는 비율이 동전 던지기(50%)에 가까워진다
// 값: notes/emergency-series.md 의 측정값
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const els = [];
const data = [[0, 0.0], [20, 0.3], [35, 12.2], [40, 27.9], [44, 45.4]];
const x0 = 60, y0 = 340, H = 6, bw = 70, gap = 50;
els.push(link(x0 - 10, y0, x0 + data.length * (bw + gap), y0, { color: MUTED, sw: 1.5 }));
data.forEach(([a, r], i) => {
  const x = x0 + i * (bw + gap), h = Math.max(r * H, 3);
  els.push(box(x, y0 - h, bw, h, "", { bg: C.orange, stroke: S.orange, sw: 1.5 }));
  els.push(text(x + 8, r > 40 ? y0 - h + 10 : y0 - h - 30, `${r}%`, { size: 18 }));
  els.push(text(x + 18, y0 + 10, `${a}°`, { size: 18, color: MUTED }));
});
const y50 = y0 - 50 * H;
els.push(link(x0 - 10, y50, x0 + data.length * (bw + gap), y50, { color: MUTED, sw: 2, dash: true, line: true }));
els.push(text(x0 + data.length * (bw + gap) + 10, y50 - 11, "절반 50%", { size: 17, color: MUTED }));
els.push(text(x0, y0 + 46, "도로 방향 (45° 경계에 가까울수록 오른쪽)", { size: 17, color: MUTED }));
els.push(text(x0, y50 - 40, "칸이 바뀐 비율", { size: 18 }));
export default els;
