// 분할 모델 후보 셋. 곱셈과 덧셈 횟수(5021억 = 400px)와 Cityscapes 검증 mIoU(100% = 250px)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const els = [
  text(200, 0, "곱셈과 덧셈", { size: 17 }),
  text(800, 0, "mIoU", { size: 17 }),
  box(0, 40, 170, 50, "PASCAL VOC\nDeepLab", { bg: C.gray, size: 15 }),
  text(200, 54, "땅 이름 없음", { size: 16, color: MUTED }),
  box(0, 110, 170, 50, "Cityscapes\nMobileNetV2", { bg: C.blue, size: 15 }),
  box(0, 180, 170, 50, "Cityscapes\nXception-71", { bg: C.violet, size: 15 }),
];
const bar = (y, ops, miou, bg, st) => {
  const w = (ops / 5021) * 400;
  els.push(box(200, y + 10, Math.max(w, 4), 30, "", { bg, stroke: st }));
  els.push(text(200 + Math.max(w, 4) + 10, y + 14, `약 ${ops}억 번`, { size: 16, color: st }));
  const m = miou * 2.5;
  els.push(box(800, y + 10, m, 30, "", { bg, stroke: st }));
  els.push(text(800 + m + 10, y + 14, `${miou}%`, { size: 16, color: st }));
};
bar(110, 213, 70.71, C.blue, S.blue);
bar(180, 5021, 80.31, C.violet, S.violet);
els.push(link(200, 34, 200, 240, { line: true, color: MUTED, sw: 1 }));
els.push(link(800, 34, 800, 240, { line: true, color: MUTED, sw: 1 }));
els.push(box(1130, 0, 10, 10, "", { bg: "transparent", stroke: "transparent" }));
export default els;
