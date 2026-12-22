// 시그모이드 곡선 (YOLO 2편 1절 상자 중심이 칸 밖으로 도망가지 않게 아래 시그모이드가 뭔가요?)
// 어떤 점수든 0과 1 사이로 눌러 담는 S자 곡선. -4 / 0 / 4 세 점을 찍는다
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const els = [];
const sig = (z) => 1 / (1 + Math.exp(-z));

// ---------- 왼쪽: 곡선 ----------
const OX = 40, OY = 40, W = 380, H = 240, ZMIN = -6, ZMAX = 6;
const X = (z) => OX + ((z - ZMIN) / (ZMAX - ZMIN)) * W;
const Y = (p) => OY + (1 - p) * H;

// 축
els.push(link(OX, Y(0), OX + W + 10, Y(0), { line: true, color: MUTED }));
els.push(link(X(0), OY - 10, X(0), Y(0), { line: true, color: MUTED }));
els.push(link(OX, Y(1), OX + W, Y(1), { line: true, color: MUTED, dash: true }));
els.push(link(OX, Y(0.5), OX + W, Y(0.5), { line: true, color: MUTED, dash: true }));
els.push(text(X(0) - 26, Y(1) - 26, "1", { size: 16, color: MUTED }));
els.push(text(X(0) - 44, Y(0.5) - 22, "0.5", { size: 16, color: MUTED }));
els.push(text(X(0) - 26, Y(0) + 4, "0", { size: 16, color: MUTED }));
[-6, -4, -2, 2, 4, 6].forEach((z) => {
  els.push(link(X(z), Y(0) - 5, X(z), Y(0) + 5, { line: true, color: MUTED }));
  els.push(text(X(z) - 8, Y(0) + 10, String(z), { size: 15, color: MUTED }));
});
els.push(text(OX + W - 60, Y(0) + 36, "넣은 점수", { size: 16, color: MUTED }));

// 곡선: 점을 촘촘히 찍어 곧은 선으로 잇는다
const pts = [];
for (let z = ZMIN; z <= ZMAX + 1e-9; z += 0.25) pts.push([X(z) - X(ZMIN), Y(sig(z)) - Y(sig(ZMIN))]);
els.push(arrow(X(ZMIN), Y(sig(ZMIN)), pts.slice(1), { line: true, color: S.blue, sw: 3 }));

// 찍어 본 점 세 개
[[-4, "0.02"], [0, "0.5"], [4, "0.98"]].forEach(([z, lab]) => {
  const cx = X(z), cy = Y(sig(z));
  els.push(box(cx - 6, cy - 6, 12, 12, "", { shape: "ellipse", bg: S.blue, stroke: S.blue }));
  const dy = z < 0 ? -40 : 10;
  const dx = z === 0 ? 14 : z < 0 ? -40 : -40;
  els.push(text(cx + dx, cy + dy, `${z} → ${lab}`, { size: 16, color: S.blue }));
});

export default els;
