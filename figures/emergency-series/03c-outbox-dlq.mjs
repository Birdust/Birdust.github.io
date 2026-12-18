// 아웃박스: 보내기 전에 로컬 저장소에 먼저 확정하고 워커가 순서대로 보낸다
// (Head-of-Line Blocking과 dead-letter는 03e-hol-dlq로 나눔. 그림 안 줄글과 제목은 뺌)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 20, 170, 70, "출동 종료", { bg: C.white }),
  text(10, 96, "이력마다 고유 키", { size: 16, color: MUTED }),
  link(174, 55, 236, 55),
  box(240, 10, 200, 90, "로컬 아웃박스", { bg: C.yellow }),
  text(250, 106, "보내기 전에 디스크에 확정", { size: 16, color: S.orange }),
  link(444, 55, 506, 55),
  box(510, 20, 150, 70, "전송 워커", { bg: C.blue }),
  text(520, 96, "순서대로 / 재시도", { size: 16, color: S.blue }),
  link(664, 55, 726, 55, { color: S.green }),
  box(730, 20, 150, 70, "외부 API", { bg: C.green }),
  text(740, 96, "고유 키로 중복 거름", { size: 16, color: S.green }),
];
