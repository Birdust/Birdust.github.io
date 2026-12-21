// 개 하나에 겹친 상자 셋 중 점수가 가장 높은 0.9만 남기고 IOU가 0.5보다 큰 상자를 지운다 (3절 겹친 상자 지우기)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

// 손그림 개 실루엣. (x y)는 몸통 왼쪽 위
function dog(x, y) {
  const g = { bg: C.gray, stroke: MUTED, sw: 2 };
  return [
    link(x + 30, y + 50, x + 30, y + 110, { line: true, color: MUTED, sw: 4 }),
    link(x + 55, y + 50, x + 55, y + 110, { line: true, color: MUTED, sw: 4 }),
    link(x + 110, y + 50, x + 110, y + 110, { line: true, color: MUTED, sw: 4 }),
    link(x + 135, y + 50, x + 135, y + 110, { line: true, color: MUTED, sw: 4 }),
    link(x + 5, y + 25, x - 20, y - 5, { line: true, color: MUTED, sw: 4 }),
    box(x, y, 160, 70, "", { shape: "ellipse", ...g }),
    box(x + 130, y - 45, 70, 60, "", { shape: "ellipse", ...g }),
    box(x + 140, y - 55, 22, 34, "", { shape: "ellipse", ...g }),
    box(x + 186, y - 22, 28, 22, "", { shape: "ellipse", ...g }),
  ];
}

// 점수 이름표
const tag = (x, y, t, o = {}) => box(x, y, 52, 30, t, { bg: o.bg ?? C.blue, stroke: o.stroke ?? S.blue, size: 18, color: o.color, rough: 0 });

function panel(ox, after) {
  const keep = { bg: "transparent", stroke: S.blue, sw: 3 };
  const drop = after ? { bg: "transparent", stroke: MUTED, sw: 2, dash: true } : { bg: "transparent", stroke: S.blue, sw: 2 };
  const dropTag = after ? { bg: C.gray, stroke: MUTED, color: MUTED } : {};
  const x = ox + 40, y = 110; // 개 몸통 왼쪽 위
  return [
    ...dog(x, y),
    // 0.8 상자: 오른쪽 위로 밀림
    box(ox + 40, 45, 240, 190, "", drop),
    tag(ox + 228, 15, "0.8", dropTag),
    // 0.6 상자: 왼쪽 아래로 밀림
    box(ox, 85, 225, 190, "", drop),
    tag(ox, 281, "0.6", dropTag),
    // 0.9 상자: 개에 딱 맞음
    box(ox + 12, 50, 250, 190, "", keep),
    tag(ox + 12, 15, "0.9"),
  ];
}

const L = 0, R = 470;
export default [
  ...panel(L, false),
  text(L + 95, 330, "겹친 상자 셋", { size: 20 }),

  link(305, 160, 450, 160, { sw: 3 }),
  text(352, 125, "NMS", { size: 20 }),
  box(318, 178, 120, 34, "IOU 기준 0.5", { bg: C.orange, stroke: S.orange, size: 16 }),

  ...panel(R, true),
  text(R + 95, 330, "0.9만 남음", { size: 20, color: S.blue }),
];
