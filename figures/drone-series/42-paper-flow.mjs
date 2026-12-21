// 학부 논문 그림 1의 흐름을 다시 그린 것
import { box, link, text, C, S, MUTED } from "../lib.mjs";

export default [
  box(-30, -6, 260, 56, "착륙 지점 정하기 시작", { shape: "ellipse", bg: C.gray, size: 15 }),
  link(100, 52, 100, 82),
  box(0, 86, 200, 50, "YOLOv3 장애물 탐지", { bg: C.blue, size: 16 }),
  link(100, 138, 100, 168),
  box(0, 172, 200, 100, "지금 자리에 내려도 되나", { shape: "diamond", bg: C.yellow, size: 15 }),
  link(100, 274, 100, 304),
  text(110, 280, "예", { size: 16, color: S.green }),
  box(0, 308, 200, 50, "SLZ에 착륙", { shape: "ellipse", bg: C.green, size: 16 }),
  link(204, 222, 290, 222),
  text(225, 195, "아니오", { size: 16, color: S.red }),
  box(294, 186, 210, 72, "신뢰도 점수로 가까운 SLZ 찾기", { bg: C.orange, size: 15 }),
  link(400, 184, 400, 111, { line: true }),
  link(400, 111, 204, 111),
];
