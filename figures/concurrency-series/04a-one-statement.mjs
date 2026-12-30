// 쿼리 하나로 합쳐도 안에서 읽는 때와 쓰는 때가 달라 두 쿼리가 겹친다 (1편 6절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
export default [
  box(0, 24, 110, 56, "요청 A", { bg: C.blue }),
  box(150, 14, 330, 76, "", { bg: C.white, dash: true }),
  box(160, 24, 150, 56, "MAX 10 읽음", { bg: C.yellow }),
  box(320, 24, 150, 56, "11 저장", { bg: C.green }),
  box(0, 134, 110, 56, "요청 B", { bg: C.violet }),
  box(220, 124, 330, 76, "", { bg: C.white, dash: true }),
  box(230, 134, 150, 56, "MAX 10 읽음", { bg: C.yellow }),
  box(390, 134, 150, 56, "11 저장", { bg: C.red }),
  text(492, 40, "쿼리 하나", { size: 18, color: MUTED }),
  text(562, 150, "번호 중복으로 실패", { size: 18, color: S.red }),
];
