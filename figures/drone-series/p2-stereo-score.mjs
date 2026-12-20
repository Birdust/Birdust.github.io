// 스테레오 착륙 지점 논문(Chatzikalymnios 2022)의 처리 순서
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 0, 200, 60, "스테레오 영상 두 장", { bg: C.blue, size: 16 }),
  box(0, 90, 200, 60, "IMU + ORB-SLAM2\n드론 자세", { bg: C.gray, size: 15 }),
  link(205, 30, 265, 60), link(205, 120, 265, 90),
  box(270, 45, 180, 60, "3차원 장면", { bg: C.violet, size: 17 }),
  link(455, 75, 515, 75),

  box(520, -40, 220, 44, "깊이 경계까지 거리", { bg: C.yellow, size: 15 }),
  box(520, 14, 220, 44, "깊이 흩어진 정도", { bg: C.yellow, size: 15 }),
  box(520, 68, 220, 44, "표면 기울기", { bg: C.yellow, size: 15 }),
  box(520, 122, 220, 44, "가파름", { bg: C.yellow, size: 15 }),
  text(540, -72, "땅을 보는 지표", { size: 15, color: MUTED }),

  link(745, 70, 805, 70),
  box(810, 40, 200, 60, "점수 지도\n0 ~ 1", { bg: C.orange, size: 16 }),
  link(910, 105, 910, 160),
  box(810, 165, 200, 60, "0.5 넘는 점만", { bg: C.orange, size: 16 }),
  link(910, 230, 910, 285),
  box(810, 290, 200, 60, "법선 비슷한 점끼리\n묶기", { bg: C.green, size: 15 }),
  link(805, 320, 705, 320),
  box(460, 290, 240, 60, "가장 큰 묶음의 중심", { bg: C.green, size: 16, stroke: S.green, sw: 4 }),
];
