// 분류는 사진 전체에 이름 하나 / 검출은 물체마다 상자와 이름 (1절)
import { box, text, link, C, S } from "../lib.mjs";
import { scene, BOX, SIZE } from "./_scene.mjs";

const L = 0, R = 450, TOP = 50;

function det(name, [x1, y1, x2, y2], inside = false) {
  const ty = inside ? y1 : y1 - 30;
  return [
    box(R + x1, TOP + y1, x2 - x1, y2 - y1, "", { bg: "transparent", stroke: S.blue, sw: 3 }),
    box(R + x1, TOP + ty, name.length * 20 + 20, 30, name, { bg: S.blue, stroke: S.blue, color: "#ffffff", size: 18 }),
  ];
}

export default [
  text(L + 150, 0, "분류", { size: 24 }),
  ...scene(L, TOP),
  link(L + SIZE / 2, TOP + SIZE + 8, L + SIZE / 2, TOP + SIZE + 48, {}),
  box(L + SIZE / 2 - 50, TOP + SIZE + 54, 100, 44, "개", { bg: C.yellow, size: 22, round: true }),

  text(R + 150, 0, "검출", { size: 24 }),
  ...scene(R, TOP),
  ...det("자전거", BOX.bike),
  ...det("자동차", BOX.car),
  ...det("개", BOX.dog, true),
  text(R + 90, TOP + SIZE + 62, "상자 3개 / 이름 3개", { size: 20, color: S.blue }),
];
