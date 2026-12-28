// 경로 전체 조합은 너무 많아 결함이 숨을 수 있는 단계마다 따로 테스트: 방향 계산 / 교차로 / 경로 / 명령 바이트 (4편 3절)
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";
const els = [];
const RH = 120, SX = 190, RX = 810;
const row = (i, name, res) => {
  const y = i * RH;
  els.push(box(0, y, 160, 90, name, { size: 17, bg: C.gray }));
  els.push(box(RX, y + 20, 200, 50, res, { size: 16, bg: C.green, stroke: S.green }));
  return y;
};
const chip = (x, y, t, w, o = {}) => els.push(box(x, y, w, 36, t, { size: 14, bg: o.bg || C.white, stroke: o.stroke || INK, sw: 1.5 }));
// 1. 방향 계산
let y = row(0, "방향 계산", "통과");
chip(SX, y + 6, "정방위", 90); chip(SX + 100, y + 6, "무작위 600건", 130); chip(SX + 240, y + 6, "같은 좌표", 110);
chip(SX, y + 48, "고치기 전 로직과 비교", 230, { bg: C.violet });
// 2. 교차로 하나에 4방위로 들어옴
y = row(1, "교차로", "전부 통과");
const cx = SX + 60, cy = y + 45;
els.push(box(cx - 22, cy - 22, 44, 44, "", { bg: C.yellow }));
els.push(link(cx, cy - 58, cx, cy - 26, { sw: 1.5 }));
els.push(link(cx, cy + 58, cx, cy + 26, { sw: 1.5 }));
els.push(link(cx - 62, cy, cx - 26, cy, { sw: 1.5 }));
els.push(link(cx + 62, cy, cx + 26, cy, { sw: 1.5 }));
chip(SX + 150, y + 6, "4방위 진입", 120); chip(SX + 280, y + 6, "3방향 진출", 120);
chip(SX + 150, y + 48, "기울임", 90); chip(SX + 250, y + 48, "정방위", 90);
// 3. 경로: 교차로 여러 곳 연속 통과
y = row(2, "경로", "968/968");
for (let k = 0; k < 5; k++) {
  const bx = SX + k * 56;
  els.push(box(bx, y + 30, 30, 30, "", { bg: C.yellow }));
  if (k < 4) els.push(link(bx + 32, y + 45, bx + 54, y + 45, { sw: 1.5 }));
}
chip(SX + 300, y + 6, "2~8곳 연속", 120);
chip(SX + 300, y + 48, "따로 만든 오라클", 170, { bg: C.violet });
// 4. 명령 바이트
y = row(3, "명령 바이트", "진입 방위 불일치 0");
const steps = ["경로", "방향", "고정 명령"];
steps.forEach((t, k) => {
  const bx = SX + k * 150;
  els.push(box(bx, y + 20, 110, 50, t, { size: 15, bg: k === 2 ? C.orange : C.white }));
  if (k < 2) els.push(link(bx + 114, y + 45, bx + 146, y + 45));
});
chip(SX + 428, y + 27, "실제 코드로 모든 조합", 168);
// 범례
els.push(box(SX, 4 * RH, 22, 22, "", { bg: C.violet }));
els.push(text(SX + 30, 4 * RH, "정답 비교 기준", { size: 15, color: INK }));
export default els;
