// 10도 기울여 들어오는 차와 정확히 북쪽에서 들어오는 차. 두 좌표 차이가 모두 0이 아니어야 계산하는 결함 코드는 정방위에서 방위를 못 구해 고정을 생략한다 (4편 2절)
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";
const els = [];
const LX = 170, CW = 300;
const scene = (x0, tilt) => {
  const cx = x0 + CW / 2, cy = 200;
  // 도로 십자
  els.push(box(cx - 30, 40, 60, 280, "", { bg: C.gray, stroke: MUTED, sw: 1 }));
  els.push(box(x0 + 10, cy - 30, CW - 20, 60, "", { bg: C.gray, stroke: MUTED, sw: 1 }));
  els.push(box(cx - 30, cy - 30, 60, 60, "", { bg: C.yellow, sw: 1.5 }));
  if (tilt) {
    els.push(link(cx + 24, 46, cx + 4, cy - 36, { color: S.blue, sw: 3.5 }));
    els.push(link(cx, 46, cx, 110, { color: MUTED, dash: true, line: true }));
    els.push(text(cx + 34, 70, "10°", { size: 16, color: S.blue }));
  } else {
    els.push(link(cx, 46, cx, cy - 36, { color: S.blue, sw: 3.5 }));
    els.push(text(cx + 40, 70, "경도 차 0", { size: 16, color: S.red }));
  }
  els.push(text(cx - 10, 4, "북", { size: 16, color: MUTED }));
};
scene(LX, true);
scene(LX + CW + 40, false);
els.push(text(LX + 70, 330, "10° 기울인 진입", { size: 17 }));
els.push(text(LX + CW + 40 + 90, 330, "정방위 진입", { size: 17 }));
const rows = [
  ["결함 코드", [["4/4 맞음", C.green, S.green], ["0/4 고정 생략", C.red, S.red]]],
  ["고친 뒤", [["4/4 맞음", C.green, S.green], ["4/4 맞음", C.green, S.green]]],
];
rows.forEach(([name, cells], i) => {
  const y = 380 + i * 80;
  els.push(box(0, y, 150, 60, name, { size: 17, bg: C.gray }));
  cells.forEach(([t, bg, st], k) => els.push(box(LX + k * (CW + 40), y, CW, 60, t, { size: 18, bg, stroke: st, sw: bg === C.red ? 3 : 1.5 })));
});
export default els;
