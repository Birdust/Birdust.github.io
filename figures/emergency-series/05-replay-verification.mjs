// 실제 출동 기록을 규칙 셋에 똑같이 다시 태워 조기 해제 수를 비교한다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 90, 190, 70, "실제 출동 기록", { bg: C.yellow }),
  text(10, 166, "원본 좌표 그대로", { size: 16, color: MUTED }),
  link(194, 110, 266, 40), link(194, 125, 266, 125), link(194, 140, 266, 210),
  box(270, 10, 280, 60, "기존 규칙", { bg: C.white }),
  box(270, 95, 280, 60, "거리만 넓힘", { bg: C.white }),
  box(270, 180, 280, 60, "멀어졌는지까지 봄", { bg: C.white }),
  link(554, 40, 606, 40), link(554, 125, 606, 125), link(554, 210, 606, 210),
  box(610, 10, 160, 60, "a건", { bg: C.gray }),
  box(610, 95, 160, 60, "b건 늘어남", { bg: C.red }),
  box(610, 180, 160, 60, "c건 줄어듦", { bg: C.green }),
  text(610, 250, "도착 전 해제", { size: 16, color: MUTED }),
];
