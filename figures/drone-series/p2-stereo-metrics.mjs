// 스테레오 착륙 지점 논문(Chatzikalymnios 2022)이 땅을 보는 지표. 옆에서 본 모양
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const G = 140; // 땅 높이
const dot = (x, y, bg) => box(x - 5, y - 5, 10, 10, "", { shape: "ellipse", bg, stroke: bg === C.red ? S.red : S.green, sw: 1, rough: 0 });

// 1 깊이 경계까지 거리
const p1 = (() => {
  const x = 0;
  const els = [
    text(x, 0, "깊이 경계까지 거리", { size: 18 }),
    link(x, G, x + 200, G, { line: true, sw: 3 }),
    link(x + 200, G, x + 200, G - 70, { line: true, sw: 3 }),
    link(x + 200, G - 70, x + 280, G - 70, { line: true, sw: 3 }),
    text(x + 210, G - 105, "계단 / 차 옆", { size: 14, color: MUTED }),
  ];
  for (let i = 0; i < 9; i++) {
    const px = x + 15 + i * 21;
    els.push(dot(px, G - 8, px > x + 140 ? C.red : C.green));
  }
  els.push(link(x + 195, G + 25, x + 20, G + 25, { color: S.blue }));
  els.push(text(x + 40, G + 35, "멀수록 점수 높음", { size: 15, color: S.blue }));
  els.push(text(x + 140, G - 45, "위험", { size: 15, color: S.red }));
  return els;
})();

// 2 깊이 흩어진 정도
const p2 = (() => {
  const x = 360;
  const els = [
    text(x, 0, "깊이 흩어진 정도", { size: 18 }),
    link(x, G, x + 120, G, { line: true, sw: 3 }),
    link(x + 160, G, x + 290, G, { line: true, sw: 3, dash: true, color: MUTED }),
  ];
  for (let i = 0; i < 6; i++) els.push(dot(x + 10 + i * 20, G - 8, C.green));
  const ys = [30, 8, 55, 20, 70, 12, 45];
  ys.forEach((d, i) => els.push(dot(x + 165 + i * 19, G - 8 - d, C.red)));
  els.push(text(x + 10, G + 20, "고른 바닥\n작음", { size: 15, color: S.green }));
  els.push(text(x + 175, G + 20, "덤불 / 풀숲\n큼", { size: 15, color: S.red }));
  return els;
})();

// 3 표면 법선으로 본 기울기와 가파름
const p3 = (() => {
  const x = 720;
  return [
    text(x, 0, "표면 법선", { size: 18 }),
    link(x, G, x + 110, G, { line: true, sw: 3 }),
    link(x + 55, G - 4, x + 55, G - 90, { color: S.green, sw: 3 }),
    text(x + 10, G + 20, "평평\n똑바로 위", { size: 15, color: S.green }),
    link(x + 160, G, x + 290, G - 90, { line: true, sw: 3 }),
    link(x + 225, G - 47, x + 175, G - 120, { color: S.red, sw: 3 }),
    text(x + 190, G + 20, "비탈\n그만큼 눕는다", { size: 15, color: S.red }),
  ];
})();

export default [...p1, ...p2, ...p3];
