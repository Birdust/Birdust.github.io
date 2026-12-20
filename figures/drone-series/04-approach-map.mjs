// 착륙 지점을 찾는 길의 갈래와 처음 고른 길
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(330, 0, 220, 54, "착륙 지점 찾기", { bg: C.yellow, size: 20 }),
  link(440, 60, 160, 110), link(440, 60, 640, 110),
  box(40, 116, 240, 54, "마커 있음", { bg: C.gray, size: 18 }),
  text(40, 178, "정해진 표식을 찾아 내림", { size: 15, color: MUTED }),
  box(520, 116, 240, 54, "마커 없음", { bg: C.blue, size: 18 }),
  link(640, 176, 160, 240), link(640, 176, 400, 240), link(640, 176, 640, 240), link(640, 176, 880, 240),
  box(50, 246, 220, 70, "라이다\n포인트 클라우드", { bg: C.orange, size: 16 }),
  box(290, 246, 220, 70, "스테레오 깊이\nSLAM", { bg: C.violet, size: 16 }),
  box(530, 246, 220, 70, "단안 카메라\nSfM 깊이 추정", { bg: C.gray, size: 16 }),
  box(770, 246, 220, 70, "영상 인식\n객체 탐지 / 분할", { bg: C.green, size: 16, stroke: S.green, sw: 4 }),
  text(800, 326, "YOLO로 시작", { size: 18, color: S.green }),
];
