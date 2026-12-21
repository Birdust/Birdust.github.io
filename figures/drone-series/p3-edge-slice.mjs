// 화면 끝 20화소 안의 점: 창 시작 위치가 음수가 되어 빈 창이 되고 검사를 통과한다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  text(0, 0, "화면 왼쪽 위 끝", { size: 18 }),
  box(60, 60, 260, 170, "", { bg: C.red, rough: 0, sw: 1 }),
  text(150, 190, "모두 장애물", { size: 14, color: S.red }),
  box(30, 30, 80, 80, "", { bg: "transparent", stroke: S.blue, dash: true, rough: 0 }),
  box(64, 64, 12, 12, "", { shape: "ellipse", bg: S.blue, stroke: S.blue }),
  text(118, 70, "점 (5 / 5)", { size: 14, color: S.blue }),
  text(0, 116, "−15", { size: 14, color: S.blue }),
  text(104, 116, "25", { size: 14, color: S.blue }),

  text(380, 0, "한 줄 480칸 배열에서", { size: 18 }),
  box(380, 60, 40, 40, "0", { bg: C.red, rough: 0, sw: 1, size: 14 }),
  box(420, 60, 40, 40, "...", { bg: C.red, rough: 0, sw: 1, size: 14 }),
  box(460, 60, 40, 40, "25", { bg: C.red, rough: 0, sw: 1, size: 14 }),
  box(500, 60, 80, 40, "...", { bg: C.red, rough: 0, sw: 1, size: 14 }),
  box(580, 60, 50, 40, "465", { bg: C.red, rough: 0, sw: 1, size: 14 }),
  box(630, 60, 40, 40, "...", { bg: C.red, rough: 0, sw: 1, size: 14 }),
  box(670, 60, 50, 40, "479", { bg: C.red, rough: 0, sw: 1, size: 14 }),
  link(605, 120, 605, 104, { color: S.blue }),
  text(560, 126, "시작 −15 = 465", { size: 14, color: S.blue }),
  link(480, 120, 480, 104, { color: S.blue }),
  text(458, 126, "끝 25", { size: 14, color: S.blue }),
  text(380, 160, "465부터 25까지 = 0칸", { size: 16, color: S.blue }),
  link(380, 226, 430, 226),
  box(440, 206, 120, 40, "빈 창", { bg: C.white, size: 16 }),
  link(566, 226, 616, 226),
  box(626, 206, 110, 40, "안전", { bg: C.green, size: 16 }),
];
