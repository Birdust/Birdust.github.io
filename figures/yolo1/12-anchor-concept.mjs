// 416 입력 13×13 격자의 가운데 칸(32화소) 중심에 YOLOv2 VOC 앵커 다섯 개를 실제 비율로 겹쳐 그린다 (6절 앵커 상자)
// 앵커 크기는 darknet yolo-voc 설정의 격자 단위 값 × 32화소 (본문 6절 숫자). 1화소 = 그림 1단위
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const IN = 416, N = 13, K = 32, TOP = 40;
const CX = IN / 2, CY = TOP + IN / 2;

const grid = [box(0, TOP, IN, IN, "", { bg: C.gray, stroke: MUTED, sw: 2 })];
for (let i = 1; i < N; i++) {
  grid.push(link(i * K, TOP, i * K, TOP + IN, { line: true, color: MUTED, sw: 1, rough: 0 }));
  grid.push(link(0, TOP + i * K, IN, TOP + i * K, { line: true, color: MUTED, sw: 1, rough: 0 }));
}
grid.push(box(6 * K, TOP + 6 * K, K, K, "", { bg: C.orange, stroke: S.orange, sw: 3, rough: 0 }));

// [폭 높이 이름표 위치(중심 기준 dx dy)]
const A = [
  [42, 55, 0, 32],
  [102, 128, -46, -61],
  [162, 259, -76, -126],
  [303, 155, -146, -74],
  [360, 320, -174, -157],
];
const anchors = A.flatMap(([w, h, dx, dy]) => [
  box(CX - w / 2, CY - h / 2, w, h, "", { bg: "transparent", stroke: S.blue, sw: 2, dash: true, rough: 0 }),
  text(CX + dx + (w === 42 ? -26 : 0), CY + dy, `${w}×${h}`, { size: 16, color: S.blue }),
]);

const LX = IN + 40;
export default [
  text(120, 0, "416 입력 13×13", { size: 20 }),
  ...grid,
  ...anchors,
  box(LX, 170, 32, 32, "", { bg: C.orange, stroke: S.orange, sw: 3, rough: 0 }),
  text(LX + 44, 174, "한 칸 32화소", { size: 18 }),
  box(LX, 240, 40, 28, "", { bg: "transparent", stroke: S.blue, sw: 2, dash: true, rough: 0 }),
  text(LX + 52, 242, "앵커 5개", { size: 18, color: S.blue }),
];
