// 남북으로 진입 중인 A와 동서에서 오는 B가 한 교차로에서 겹칠 때 네 방법마다 두 차량이 어떻게 되는지 나란히 그린다 (3편 4절)
// 덮기: A 주행 신호 잃음 B 먼저 받음 A가 교차로 앞에서 멈춤 / 도착 빠른 쪽: 계산에 달림 GPS 오차면 덮기와 같음 / 둘 다 풀기: 둘 다 잃음 평소 신호대로 / 넘겨주기: A 지킴 B 대기 후 받음
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";

const els = [];
const PW = 360, GAP = 40, PH = 340;

function panel(px, py, title, o) {
  els.push(box(px, py, PW, 50, title, { size: 18, bg: o.pick ? C.blue : C.gray, stroke: o.pick ? S.blue : INK, sw: o.pick ? 4 : 2 }));
  // 교차로
  const cx = px + 100, cy = py + 160;
  els.push(box(cx - 26, py + 66, 52, 190, "", { bg: C.gray, stroke: MUTED, sw: 1 }));
  els.push(box(px + 10, cy - 26, 180, 52, "", { bg: C.gray, stroke: MUTED, sw: 1 }));
  els.push(link(cx - 26, cy + 34, cx + 26, cy + 34, { line: true, color: INK, sw: 3 })); // A 쪽 정지선
  // 차량 A 남에서 북으로
  els.push(box(cx - 18, cy + 50, 36, 34, "A", { size: 16, bg: C.yellow }));
  els.push(link(cx, cy + 48, cx, o.aStop ? cy + 37 : cy + 4, { color: o.aColor, sw: 2.5 }));
  // 차량 B 동에서 서로
  els.push(box(cx + 50, cy - 17, 36, 34, "B", { size: 16, bg: C.violet }));
  els.push(link(cx + 48, cy, cx + 6, cy, { color: o.bColor, sw: 2.5 }));
  if (o.mark) o.mark(cx, cy);
  // 두 차량 상태
  els.push(text(px + 210, py + 100, o.a, { size: 16, color: o.aColor }));
  els.push(text(px + 210, py + 160, o.b, { size: 16, color: o.bColor }));
  // 결과
  els.push(box(px, py + 276, PW, 50, o.out, { size: 16, bg: o.outBg, stroke: o.outStroke }));
}

panel(0, 0, "나중 요청으로 덮기", {
  a: "A 주행 신호 잃음", aColor: S.red, b: "B 먼저 받음", bColor: S.green,
  out: "A가 교차로 앞에서 멈춤", outBg: C.red, outStroke: S.red,
  aStop: true,
  mark: (cx, cy) => els.push(text(cx + 32, cy + 38, "멈춤", { size: 15, color: S.red })),
});
panel(PW + GAP, 0, "도착이 빠른 쪽", {
  a: "A 계산에 달림", aColor: S.orange, b: "B 계산에 달림", bColor: S.orange,
  out: "GPS 오차면 덮기와 같음", outBg: C.orange, outStroke: S.orange,
  mark: (cx, cy) => {
    els.push(box(cx - 40, cy + 38, 80, 58, "", { shape: "ellipse", bg: "transparent", stroke: S.orange, dash: true }));
    els.push(text(cx + 44, cy + 56, "GPS 오차", { size: 14, color: S.orange }));
  },
});
panel(0, PH + GAP, "둘 다 풀기", {
  a: "A 우선신호 잃음", aColor: S.orange, b: "B 우선신호 잃음", bColor: S.orange,
  out: "평소 신호대로 기다림", outBg: C.orange, outStroke: S.orange,
  mark: (cx, cy) => els.push(text(cx - 84, cy - 12, "평시", { size: 15, color: MUTED })),
});
panel(PW + GAP, PH + GAP, "먼저 온 차부터 보내고 넘겨주기", {
  pick: true,
  a: "A 먼저 지나감", aColor: S.green, b: "B 대기 후 받음", bColor: S.orange,
  out: "대가는 B의 대기", outBg: C.orange, outStroke: S.orange,
  mark: (cx, cy) => els.push(text(cx + 50, cy - 54, "대기", { size: 15, color: S.orange })),
});
export default els;
