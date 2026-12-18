// 게이트웨이에서 제어기로 가는 제어 경로에는 Redis가 없고 상태를 여러 소비자에게 나눠 주는 경로에만 Redis가 있다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 90, 190, 70, "게이트웨이", { bg: C.yellow }),
  text(240, 10, "제어 평면", { size: 18, color: S.red }),
  link(194, 105, 296, 55, { color: S.red }),
  box(300, 30, 200, 50, "제어기", { bg: C.red }),
  text(510, 46, "직접 연결 / 임대", { size: 16, color: S.red }),
  text(240, 172, "데이터 평면", { size: 18, color: S.blue }),
  link(194, 145, 296, 200, { color: S.blue }),
  box(300, 175, 200, 60, "Redis", { bg: C.blue }),
  link(504, 190, 576, 160, { color: S.green }), link(504, 220, 576, 250, { color: S.violet }),
  box(580, 135, 200, 50, "STOMP 중계", { bg: C.green }),
  box(580, 225, 200, 50, "대화형 AI 조회", { bg: C.violet }),
];
