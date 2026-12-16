// 커버링 인덱스: 필요한 컬럼이 인덱스에 다 있으면 표(힙)에 가지 않는다
import { box, text, link, C, MUTED } from "../lib.mjs";

export default [
  box(0, 0, 320, 80, "인덱스 (지점 / 시각)\nINCLUDE (값)", { bg: C.blue, size: 18 }),
  box(500, 0, 180, 80, "테이블 (힙)", { bg: C.gray, dash: true, stroke: MUTED, color: MUTED }),
  link(326, 40, 494, 40, { dash: true, color: MUTED }),
  text(380, 4, "안 감", { size: 18, color: MUTED }),
];
