// 착륙 지점 기준 네 가지 중 상자로 알 수 있는 것은 장애물 하나
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const items = ["경사도", "거칠기", "지점 크기", "장애물"];
const els = items.map((t, i) => box(i * 150, 0, 130, 60, t, { bg: i === 3 ? C.red : C.orange, size: 18, round: true }));
els.push(
  link(0, 80, 430, 80, { line: true, color: S.orange, sw: 2 }),
  link(0, 70, 0, 80, { line: true, color: S.orange, sw: 2 }),
  link(430, 70, 430, 80, { line: true, color: S.orange, sw: 2 }),
  text(150, 92, "땅 높낮이가 있어야 판단", { size: 16, color: S.orange }),
  link(450, 80, 580, 80, { line: true, color: S.red, sw: 2 }),
  link(450, 70, 450, 80, { line: true, color: S.red, sw: 2 }),
  link(580, 70, 580, 80, { line: true, color: S.red, sw: 2 }),
  text(470, 92, "상자로 판단", { size: 16, color: S.red }),
);
export default els;
