// YOLO 상자에서 땅을 칠하는 분할로 옮겨 간 순서
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const steps = [
  ["23.10", "Kimera 시도\nJetson에서 포기", C.gray],
  ["23.12", "그림자를\n사람으로 잡음", C.red],
  ["24.01.16", "세미나\n객체만 탐지", C.yellow],
  ["24.01.19", "YOLO는\n사람 탐지로", C.yellow],
  ["24.01.23", "PASCAL VOC에서\nCityscapes로", C.blue],
  ["24.02.07", "DeepLab으로\n결정", C.blue],
  ["24.03.14", "격자 점수\n첫 코드", C.green],
];
const els = [];
steps.forEach(([d, t, bg], i) => {
  const x = i * 170;
  els.push(text(x + 10, 0, d, { size: 18, color: MUTED }));
  els.push(box(x, 34, 150, 80, t, { bg, size: 17 }));
  if (i < steps.length - 1) els.push(link(x + 152, 74, x + 168, 74));
});
export default els;
