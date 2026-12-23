// 위도 36도에서 실제 방향마다 위경도를 그대로 쓴 각도(빨강)와 평면 좌표 각도(초록)를 겹쳐 보이고 오른쪽에 100m가 얼마로 잡히는지 막대로 보인다
// 값: notes/emergency-series.md 의 측정값
import { box, text, link, arrow, C, S, MUTED, INK } from "../lib.mjs";

const els = [];
// 왼쪽 나침반: 원점에서 북쪽이 위 동쪽이 오른쪽
const ox = 20, oy = 330, L = 280;
els.push(link(ox, oy, ox, oy - L - 30, { color: MUTED, sw: 1.5 }));
els.push(link(ox, oy, ox + L + 30, oy, { color: MUTED, sw: 1.5 }));
els.push(text(ox - 12, oy - L - 64, "북 0°", { size: 18, color: MUTED }));
els.push(text(ox + L + 40, oy - 12, "동 90°", { size: 18, color: MUTED }));
const dirs = [[15, 18.3], [30, 35.4], [45, 50.9], [60, 64.9]];
const rad = (d) => (d * Math.PI) / 180;
for (const [t, r] of dirs) {
  els.push(arrow(ox, oy, [[L * Math.sin(rad(t)), -L * Math.cos(rad(t))]], { color: S.green, sw: 2.5 }));
  els.push(arrow(ox, oy, [[L * Math.sin(rad(r)), -L * Math.cos(rad(r))]], { color: S.red, sw: 2.5, dash: true }));
  const lx = ox + (L + 18) * Math.sin(rad(r)), ly = oy - (L + 18) * Math.cos(rad(r));
  els.push(text(lx, ly - 12, `${t}° → ${r}°`, { size: 17, color: INK }));
}

// 오른쪽 막대: 실제 100m 를 방향마다 얼마로 재는가
const bx = 520, by = 30, unit = 9, base = 80; // 80m 부터 그린다
const dist = [[0, 100.3], [15, 102.0], [30, 106.6], [45, 112.5], [60, 118.1], [90, 123.5]];
els.push(text(bx, by - 6, "실제 100m를 잰 거리", { size: 18 }));
dist.forEach(([t, d], i) => {
  const y = by + 40 + i * 46;
  els.push(text(bx, y + 6, `${t}°`, { size: 17, color: MUTED }));
  const w = (d - base) * unit;
  els.push(box(bx + 50, y, w, 30, "", { bg: C.red, stroke: S.red, sw: 1.5 }));
  els.push(text(bx + 60 + w, y + 6, `${d}m`, { size: 17 }));
});
const x100 = bx + 50 + (100 - base) * unit;
els.push(link(x100, by + 30, x100, by + 40 + 6 * 46, { color: S.green, sw: 2.5, dash: true, line: true }));
els.push(text(x100 - 40, by + 48 + 6 * 46, "실제 100m", { size: 17, color: S.green }));

// 범례
const gy = 380;
els.push(link(20, gy, 60, gy, { color: S.green, sw: 2.5, line: true }));
els.push(text(70, gy - 11, "평면 좌표", { size: 17 }));
els.push(link(190, gy, 230, gy, { color: S.red, sw: 2.5, dash: true, line: true }));
els.push(text(240, gy - 11, "위경도 그대로", { size: 17 }));
export default els;
