// 라이다 비상 착륙 논문(Loureiro 2021)의 처리 순서
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const steps = [
  ["IMU + GPS\n드론 자세와 위치", C.gray],
  ["라이다 점을\n드론 좌표로", C.blue],
  ["다운샘플링", C.blue],
  ["평면 찾기", C.yellow],
  ["경사 / 크기 / 거리\n평가", C.orange],
  ["착륙 후보 등록", C.green],
];
const out = [];
steps.forEach(([t, bg], i) => {
  const x = 0 + (i % 3) * 260;
  const y = i < 3 ? 0 : 150;
  out.push(box(x, y, 200, 70, t, { bg, size: 16 }));
});
out.push(link(205, 35, 255, 35), link(465, 35, 515, 35));
out.push(arrow(620, 75, [[0, 30], [-520, 30], [-520, 70]], { color: INKC() }));
out.push(link(205, 185, 255, 185), link(465, 185, 515, 185));
out.push(arrow(620, 222, [[0, 40], [-260, 40], [-260, 2]], { color: S.green, dash: true }));
out.push(text(390, 270, "주기적으로 다시 평가", { size: 14, color: S.green }));
out.push(text(0, 320, "입력 약 10Hz / 한 번 처리 100ms 안", { size: 15, color: MUTED }));
function INKC() { return "#1e1e1e"; }
export default out;
