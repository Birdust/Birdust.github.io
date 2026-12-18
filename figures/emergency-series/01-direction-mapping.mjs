// 개편 전: 소방서에서 특정 병원까지 고정 경로 하나 / 개편 후: 임의 경로 → 교차로 선정 → 방위 → 매핑 테이블 → 현시
import { box, text, arrow, link, C, S, MUTED } from "../lib.mjs";

export default [
  text(0, 0, "개편 전", { size: 20, color: S.red }),
  box(0, 40, 130, 54, "소방서", { bg: C.gray, round: true, size: 18 }),
  link(134, 67, 196, 67, { color: S.gray }),
  box(200, 40, 130, 54, "특정 병원", { bg: C.gray, round: true, size: 18 }),
  box(0, 130, 330, 54, "좌회전 예외 2곳은 코드 분기", { bg: C.red, size: 17 }),
  text(0, 196, "다른 목적지면 우선신호 없음", { size: 16, color: S.red }),

  arrow(370, 0, [[0, 330]], { line: true, dash: true, color: MUTED }),

  text(410, 0, "개편 후", { size: 20, color: S.blue }),
  box(410, 40, 200, 54, "임의 주행 경로", { bg: C.white, size: 18 }),
  link(614, 67, 666, 67),
  box(670, 40, 220, 54, "평면 좌표로 투영", { bg: C.white, size: 18 }),
  link(780, 98, 780, 126),
  box(670, 130, 220, 54, "45m 안 교차로", { bg: C.blue, size: 18 }),
  link(666, 157, 614, 157),
  box(410, 130, 200, 54, "진입 / 진출 방위", { bg: C.blue, size: 18 }),
  link(510, 188, 510, 216),
  box(410, 220, 200, 54, "매핑 테이블 432행", { bg: C.yellow, size: 18 }),
  link(614, 247, 666, 247, { color: S.green }),
  box(670, 220, 220, 54, "현시 번호", { bg: C.green, size: 18 }),
];
