// 기준 점수 0.5를 낮추거나 높이면 생기는 일
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  text(0, 0, "가장 큰 이름 점수", { size: 18 }),
  box(0, 60, 300, 40, "버림", { bg: C.gray, rough: 0, size: 16, color: MUTED }),
  box(300, 60, 300, 40, "상자로 칠함", { bg: C.red, rough: 0, size: 16 }),
  text(-4, 108, "0", { size: 16 }),
  text(288, 108, "0.5", { size: 16, color: S.red }),
  text(592, 108, "1", { size: 16 }),
  link(300, 40, 300, 104, { line: true, color: S.red, sw: 3 }),
  link(290, 160, 170, 160, { color: S.orange }),
  text(80, 176, "낮추면", { size: 16, color: S.orange }),
  text(20, 202, "애매한 것도 상자", { size: 14, color: MUTED }),
  text(20, 224, "빈 땅이 줄어듦", { size: 14, color: MUTED }),
  link(310, 160, 430, 160, { color: S.blue }),
  text(450, 176, "높이면", { size: 16, color: S.blue }),
  text(420, 202, "진짜 장애물을 놓침", { size: 14, color: MUTED }),
];
