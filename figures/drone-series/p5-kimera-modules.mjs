// Kimera의 모듈 네 개와 입력. 움직임 추정 / 위치 오차 바로잡기 / 대강의 면 / 이름 쌓기
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 0, 130, 50, "스테레오 영상", { bg: C.gray, size: 16 }),
  box(0, 70, 130, 50, "IMU", { bg: C.gray, size: 16 }),
  link(132, 25, 178, 55),
  link(132, 95, 178, 70),
  box(180, 30, 150, 60, "VIO\n움직임 추정", { bg: C.blue, size: 16 }),
  link(332, 60, 368, 60),
  box(370, 30, 150, 60, "RPGO\n위치 오차 바로잡기", { bg: C.blue, size: 15 }),
  link(522, 60, 558, 60),
  box(560, 30, 150, 60, "Mesher\n대강의 3D 면", { bg: C.blue, size: 16 }),
  box(0, 180, 130, 50, "2D 분할 영상", { bg: C.yellow, size: 16 }),
  link(132, 205, 368, 205),
  arrow(255, 92, [[0, 60], [195, 60], [195, 83]], { color: MUTED }),
  box(370, 175, 150, 60, "Semantics\n이름 쌓기", { bg: C.violet, size: 16 }),
  link(522, 205, 558, 205),
  box(560, 175, 150, 60, "이름 붙은\n3D 지도", { bg: C.green, size: 16 }),
  text(560, 250, "Jetson에서 무리", { size: 16, color: S.red }),
];
