// 영상 한 장이 상자 목록이 되기까지
import { box, link, C, S } from "../lib.mjs";

const steps = [
  ["원본 영상", C.gray], ["416 x 416\n화소 ÷ 255", C.blue], ["YOLOv3\n한 번", C.violet],
  ["상자 후보\n1만 개 넘게", C.yellow], ["이름 점수\n0.5 넘음", C.orange], ["원래 크기\n상자 목록", C.red],
];
const W = 130, GAP = 40;
const els = [];
steps.forEach(([t, bg], i) => {
  const x = i * (W + GAP);
  els.push(box(x, 0, W, 80, t, { bg, size: 16, round: true }));
  if (i < steps.length - 1) els.push(link(x + W + 4, 40, x + W + GAP - 4, 40));
});
export default els;
