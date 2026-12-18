// 기존 방송은 웹에 그대로 두고 같은 루프가 Redis에도 써서 새 소비자만 STOMP 중계로 옮긴다. 두 경로를 바이트 단위로 대조한다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 80, 180, 70, "게이트웨이 1초 루프", { bg: C.yellow, size: 18 }),
  link(184, 95, 256, 45, { color: MUTED }),
  box(260, 15, 200, 60, "기존 방송", { bg: C.gray }),
  link(464, 45, 536, 45, { color: MUTED }),
  box(540, 15, 180, 60, "웹 관제 화면", { bg: C.gray }),
  link(184, 135, 256, 185, { color: S.blue }),
  box(260, 155, 200, 60, "Redis", { bg: C.blue }),
  text(270, 221, "기본 꺼짐 / 약 70줄", { size: 16, color: S.blue }),
  link(464, 185, 536, 185, { color: S.green }),
  box(540, 155, 180, 60, "STOMP 중계", { bg: C.green }),
  text(550, 221, "새 소비자", { size: 16, color: S.green }),
  link(630, 79, 630, 151, { both: true, dash: true, color: S.orange }),
  text(640, 100, "바이트 대조", { size: 16, color: S.orange }),
];
