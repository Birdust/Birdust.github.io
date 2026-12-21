// 시리즈 전체 흐름에서 실제로 만든 것과 연결하지 못한 것
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 0, 150, 70, "GPS로\n배송지 근처", { bg: C.gray, size: 17 }),
  link(152, 35, 188, 35),
  box(190, 0, 170, 70, "카메라 분할\n격자 점수", { bg: C.blue, size: 17 }),
  link(362, 35, 398, 35, { dash: true, color: MUTED }),
  box(400, 0, 150, 70, "비행 제어기\n착륙", { bg: C.white, size: 17, dash: true, stroke: MUTED, color: MUTED }),
  link(552, 35, 588, 35, { dash: true, color: MUTED }),
  box(590, 0, 170, 70, "라이다 2.0m\n5초 판단", { bg: C.green, size: 17 }),
  link(762, 35, 798, 35, { dash: true, color: MUTED }),
  box(800, 0, 120, 70, "이륙", { bg: C.white, size: 17, dash: true, stroke: MUTED, color: MUTED }),
  text(400, 90, "연결 코드 없음", { size: 16, color: MUTED }),
];
