// 왼쪽: AI 조회가 게이트웨이와 운영 DB에 바로 붙으면 몰릴 때 제어 경로까지 같이 막힌다
// 오른쪽: AI 조회는 Redis 스냅샷에서 끝나고 제어 경로와 칸이 나뉜다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  text(0, 0, "격실 없음", { size: 20, color: S.red }),
  box(0, 40, 150, 60, "AI 조회 몰림", { bg: C.violet }),
  box(0, 140, 150, 60, "긴급차 제어", { bg: C.blue }),
  box(230, 40, 170, 60, "운영 DB 연결", { bg: C.red }),
  box(230, 140, 170, 60, "게이트웨이", { bg: C.red }),
  link(154, 65, 226, 65, { color: S.red }), link(154, 80, 226, 160, { color: S.red }),
  link(154, 170, 226, 170, { dash: true, color: MUTED }),
  text(230, 210, "같이 밀림", { size: 16, color: S.red }),

  text(500, 0, "격실 나눔", { size: 20, color: S.green }),
  box(500, 40, 150, 60, "AI 조회 몰림", { bg: C.violet }),
  box(730, 40, 170, 60, "Redis 스냅샷", { bg: C.yellow }),
  link(654, 70, 726, 70, { color: S.violet }),
  link(500, 115, 900, 115, { line: true, dash: true, color: S.green, sw: 3 }),
  box(500, 140, 150, 60, "긴급차 제어", { bg: C.blue }),
  box(730, 140, 170, 60, "게이트웨이", { bg: C.green }),
  link(654, 170, 726, 170, { color: S.green }),
  link(815, 136, 815, 104, { dash: true, color: MUTED }),
  text(822, 112, "매초 씀", { size: 14, color: MUTED }),
];
