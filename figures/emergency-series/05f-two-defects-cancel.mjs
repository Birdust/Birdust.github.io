// 좌회전하는 차가 진출 계산과 매핑을 거쳐 받는 현시. 둘 다 반대면 맞고 계산만 고치면 우회전 현시가 나간다 (4편 4절)
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";
const els = [];
const RH = 100;
const bad = { bg: C.red, stroke: S.red };
const ok = { bg: C.green, stroke: S.green };
const rows = [
  ["두 결함 그대로", ["계산 반대로", bad], "우회전", ["매핑 반대로", bad], ["좌회전 현시", ok]],
  ["계산만 고침", ["계산 고침", ok], "좌회전", ["매핑 반대로", bad], ["우회전 현시", { bg: C.red, stroke: S.red, sw: 4 }]],
  ["같은 기준으로 통일", ["계산 고침", ok], "좌회전", ["매핑 고침", ok], ["좌회전 현시", { bg: C.blue, stroke: S.blue, sw: 4 }]],
];
const X = [0, 230, 380, 570, 700, 890];
const Wd = [200, 110, 150, 90, 150, 160];
els.push(text(X[2] + 10, -36, "진출 방향 계산", { size: 15, color: MUTED }));
els.push(text(X[3] - 6, -36, "읽은 방향", { size: 15, color: MUTED }));
els.push(text(X[4] + 10, -36, "방향 매핑", { size: 15, color: MUTED }));
els.push(text(X[5] + 10, -36, "나간 신호", { size: 15, color: MUTED }));
rows.forEach(([name, calc, read, map, res], i) => {
  const y = i * RH;
  els.push(box(X[0], y, Wd[0], 60, name, { size: 16, bg: C.gray }));
  els.push(box(X[1], y, Wd[1], 60, "좌회전 차", { size: 16, bg: C.yellow }));
  els.push(box(X[2], y, Wd[2], 60, calc[0], { size: 15, sw: 1.5, ...calc[1] }));
  els.push(box(X[3], y + 10, Wd[3], 40, read, { size: 15, bg: C.white, sw: 1.5, dash: true }));
  els.push(box(X[4], y, Wd[4], 60, map[0], { size: 15, sw: 1.5, ...map[1] }));
  els.push(box(X[5], y, Wd[5], 60, res[0], { size: 16, sw: 1.5, ...res[1] }));
  for (let k = 1; k < 5; k++) els.push(link(X[k] + Wd[k] + 4, y + 30, X[k + 1] - 4, y + 30));
});
export default els;
