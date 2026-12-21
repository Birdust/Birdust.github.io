// 지금 YOLO에서 보는 것이 v1 / v2 / v3 중 어디서 처음 나왔는지 (8절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const COLS = [
  ["v1", C.yellow, S.orange, ["한 번만 통과시키는 신경망", "격자 칸이 물체를 책임", "신뢰도 / IOU / NMS", "학습률 워밍업", "색과 크기 바꾸기 증강"]],
  ["v2", C.blue, S.blue, ["배치 정규화", "완전 연결층 없는 구조", "32의 배수 입력", "여러 크기로 학습"]],
  ["v3", C.green, S.green, ["P3 / P4 / P5 세 크기 출력", "키워서 이어 붙이는 넥", "종류마다 시그모이드", "지름길이 있는 백본"]],
];

const W = 310, H = 50, GAP = 14, CX = 350, HEAD = 56;
const els = [];

COLS.forEach(([name, bg, st, items], c) => {
  const x = c * CX;
  els.push(box(x, 0, W, HEAD, name, { bg: st, stroke: st, size: 26, color: "#ffffff" }));
  items.forEach((it, i) => {
    els.push(box(x, HEAD + 20 + i * (H + GAP), W, H, it, { bg, stroke: st, size: 18 }));
  });
});

// 아래: 셋이 모여 지금의 YOLO
const yb = HEAD + 20 + 5 * (H + GAP) + 30;
COLS.forEach((_, c) => {
  const x = c * CX + W / 2;
  els.push(link(x, yb - 20, CX + W / 2, yb + 40, { color: MUTED }));
});
els.push(box(CX - 40, yb + 44, W + 80, 60, "지금의 YOLO", { bg: C.gray, stroke: MUTED, size: 24 }));

export default els;
