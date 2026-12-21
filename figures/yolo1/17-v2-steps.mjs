// YOLOv2 논문 표 2: v1에서 하나씩 고칠 때 VOC 2007 mAP (6절)
// 막대 길이는 60부터 잰다. 앵커만 넣은 줄은 내려갔고(빨강) 군집화와 위치 예측에서 가장 크게 올랐다(초록)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const rows = [
  ["YOLOv1", 63.4],
  ["배치 정규화", 65.8],
  ["448로 미리 미세 조정", 69.5],
  ["완전 연결층 빼고 앵커 상자", 69.2, "down"],
  ["새 백본 Darknet-19", 69.6],
  ["앵커 군집화 + 위치 예측 변경", 74.4, "up"],
  ["앞쪽 세밀한 특징 이어 붙이기", 75.4],
  ["여러 크기로 학습", 76.8],
  ["큰 입력 544로 검출", 78.6],
];

const LW = 330, H = 44, GAP = 14, X0 = LW + 30, K = 26, BASE = 60;
const els = [];

rows.forEach(([name, v, mark], i) => {
  const y = i * (H + GAP);
  const bg = mark === "down" ? C.red : mark === "up" ? C.green : C.blue;
  const st = mark === "down" ? S.red : mark === "up" ? S.green : S.blue;
  els.push(box(0, y, LW, H, name, { bg: C.gray, stroke: MUTED, size: 18 }));
  els.push(box(X0, y + 4, (v - BASE) * K, H - 8, "", { bg, stroke: st }));
  els.push(text(X0 + (v - BASE) * K + 12, y + 10, v.toFixed(1), { size: 20, color: st }));
});

// 아래 눈금: 60 / 70 / 80
const yb = rows.length * (H + GAP) + 4;
els.push(link(X0, yb, X0 + 20 * K, yb, { line: true, color: MUTED }));
[60, 70, 80].forEach((t) => {
  const x = X0 + (t - BASE) * K;
  els.push(link(x, yb - 6, x, yb + 6, { line: true, color: MUTED }));
  els.push(text(x - 10, yb + 10, String(t), { size: 16, color: MUTED }));
});
els.push(text(X0 + 20 * K + 16, yb - 10, "mAP", { size: 18, color: MUTED }));

export default els;
