// 다중 차량 교차로 점유(참조 카운트) 상태 변화
import { box, text, link, C, S } from "../lib.mjs";

const els = [

  box(20, 75, 160, 72, "점유 0\n평시", { bg: C.gray, round: true, size: 16 }),
  link(180, 111, 240, 111, { color: S.blue }),

  box(240, 70, 190, 82, "1대 진입 0 → 1\n고정 명령", { bg: C.blue, stroke: S.blue, size: 15 }),
  link(430, 111, 490, 111, { color: S.violet }),

  box(490, 70, 190, 82, "2대째 진입 1 → 2\n명령 없음", { bg: C.violet, stroke: S.violet, size: 15 }),
  link(680, 111, 740, 111, { color: S.orange }),

  box(740, 70, 180, 82, "1대 통과 2 → 1\n유지", { bg: C.yellow, stroke: S.orange, size: 15 }),

  // 하단: 마지막 차량 통과
  link(830, 152, 830, 200, { color: S.green }),
  box(670, 200, 250, 72, "마지막 통과 1 → 0\n해제 명령", { bg: C.green, stroke: S.green, size: 15 }),
];

export default els;
