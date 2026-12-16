// GIN: 값 하나가 그 값을 가진 행 목록을 가리키는 역색인
import { box, link, C } from "../lib.mjs";

export default [
  box(0, 0, 150, 56, "인덱스", { bg: C.violet }),
  box(0, 86, 150, 56, "트리", { bg: C.violet }),
  box(240, 0, 330, 56, "문서 1 / 문서 4 / 문서 9", { size: 18 }),
  box(240, 86, 330, 56, "문서 4 / 문서 7", { size: 18 }),
  link(154, 28, 236, 28), link(154, 114, 236, 114),
];
