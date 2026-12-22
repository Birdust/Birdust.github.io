// YOLOv3 논문 표 2: 백본 네 개의 ImageNet 상위 5개 정확도 / 계산량 / 1초에 처리하는 장수 (YOLO 2편 2절)
// Darknet-53은 ResNet-152와 정확도가 같고(93.8) 계산은 더 적고 2배 빠르다. Darknet-53만 초록으로 칠한다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const rows = [
  // 이름 / 상위 5개 / 계산(십억 번) / 1초에 처리
  ["Darknet-19", 91.8, 7.29, 171],
  ["ResNet-101", 93.7, 19.7, 53],
  ["ResNet-152", 93.8, 29.4, 37],
  ["Darknet-53", 93.8, 18.7, 78, true],
];

// 판마다 [제목 / 막대가 시작하는 값 / 1당 길이 / 눈금 / 숫자 모양]
const panels = [
  ["상위 5개 정확도 %", 90, 60, [90, 92, 94], (v) => v.toFixed(1)],
  ["계산 십억 번", 0, 8, [0, 10, 20, 30], (v) => String(v)],
  ["1초에 처리하는 장수", 0, 1.4, [0, 50, 100, 150], (v) => String(v)],
];

const LW = 170, H = 44, GAP = 14, PW = 330, X0 = LW + 30, TOP = 44;
const els = [];

rows.forEach(([name, , , , hi], i) => {
  const y = TOP + i * (H + GAP);
  els.push(box(0, y, LW, H, name, { bg: hi ? C.green : C.gray, stroke: hi ? S.green : MUTED, size: 18 }));
});

panels.forEach(([title, base, k, ticks, fmt], p) => {
  const px = X0 + p * PW;
  els.push(text(px, 6, title, { size: 18, color: MUTED }));
  rows.forEach((r, i) => {
    const v = r[p + 1], hi = r[4];
    const y = TOP + i * (H + GAP);
    const w = (v - base) * k;
    els.push(box(px, y + 4, w, H - 8, "", { bg: hi ? C.green : C.blue, stroke: hi ? S.green : S.blue }));
    els.push(text(px + w + 10, y + 10, fmt(v), { size: 18, color: hi ? S.green : S.blue }));
  });
  const yb = TOP + rows.length * (H + GAP) + 4;
  const end = (ticks[ticks.length - 1] - base) * k;
  els.push(link(px, yb, px + end, yb, { line: true, color: MUTED }));
  ticks.forEach((t) => {
    const x = px + (t - base) * k;
    els.push(link(x, yb - 6, x, yb + 6, { line: true, color: MUTED }));
    els.push(text(x - 8, yb + 10, String(t), { size: 15, color: MUTED }));
  });
});

export default els;
