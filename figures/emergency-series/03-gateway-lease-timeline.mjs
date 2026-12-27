// 게이트웨이가 교차로별 임대를 쥐고 서버가 사라지면 직접 해제한다. 프로세스 사망은 FIN으로 0.3초 / 네트워크 단절은 하트비트로 약 10초
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 0, 180, 60, "제어 서버", { bg: C.blue }),
  link(184, 30, 256, 30),
  box(260, 0, 220, 60, "게이트웨이", { bg: C.yellow }),
  text(270, 66, "교차로별 임대", { size: 16, color: S.orange }),
  link(484, 30, 556, 30, { color: S.green }),
  box(560, 0, 160, 60, "제어기", { bg: C.green }),

  box(0, 130, 330, 50, "프로세스 강제 종료", { bg: C.blue }),
  link(334, 155, 396, 155, { color: S.blue }),
  text(340, 126, "FIN", { size: 16, color: S.blue }),
  box(400, 130, 200, 50, "해제 0.3초", { bg: C.green }),

  box(0, 210, 330, 50, "네트워크 단절 / 장비 사망", { bg: C.red }),
  link(334, 235, 396, 235, { dash: true, color: S.red }),
  text(340, 206, "하트비트 초과", { size: 16, color: S.red }),
  box(400, 210, 200, 50, "해제 9.9초", { bg: C.green }),
];
