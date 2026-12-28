// 신호 대기 줄에 선 긴급차를 기존 규칙은 지나간 것으로 보고 도착 전에 해제하고 새 규칙은 멀어질 때까지 고정을 유지한다 (4편 7절)
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";
import { width } from "../gateway-scene.mjs";

const els = [];
const put = (...e) => els.push(...e);
const FW = 280, FH = 176, GAP = 34, ROW = 236;

const car = (x, y, em) => {
  put(box(x, y, 38, 20, "", { bg: em ? C.white : "#ced4da", stroke: em ? S.red : MUTED, sw: em ? 2.5 : 1.5, round: true }));
  if (em) put(link(x + 19, y + 4, x + 19, y + 16, { line: true, color: S.red, sw: 3 }), link(x + 13, y + 10, x + 25, y + 10, { line: true, color: S.red, sw: 3 }));
  [8, 24].forEach((d) => put(box(x + d, y + 17, 8, 8, "", { shape: "ellipse", bg: INK, sw: 1 })));
};
// o: at 긴급차 위치 / queue 앞에 선 차 / pin 고정 / go 움직임
const frame = (x, y, cap, o, tone) => {
  put(box(x, y, FW, FH, "", { bg: C.white, stroke: tone ? S[tone] : MUTED, sw: tone ? 3 : 1 }));
  put(text(x + FW / 2 - width(cap, 17) / 2, y + 10, cap, { size: 17, color: tone ? S[tone] : INK }));
  const ry = y + 112;
  put(box(x + 8, ry, FW - 16, 44, "", { bg: C.gray, stroke: MUTED, sw: 1 }));
  put(box(x + 172, ry, 44, 44, "", { bg: C.yellow, sw: 1.5 }));
  // 신호등
  put(box(x + 146, y + 42, 22, 56, "", { bg: INK, round: true }), link(x + 157, y + 98, x + 157, y + 112, { line: true, sw: 4 }));
  [0, 1, 2].forEach((i) => put(box(x + 151, y + 46 + i * 16, 12, 12, "", { shape: "ellipse", bg: i === 2 && o.pin ? "#40c057" : "#868e96", stroke: MUTED, sw: 1 })));
  put(text(x + 176, y + 62, o.pin ? "고정" : "해제", { size: 16, color: o.pin ? S.green : MUTED }));
  if (o.queue) [82, 126].forEach((d) => car(x + d, ry + 9, false));
  car(x + o.at, ry + 9, true);
  if (o.go) put(link(x + o.at - 2, ry - 10, x + o.at + 40, ry - 10, { color: S.blue, sw: 3 }));
};
const rows = [
  ["기존 규칙", [
    ["교차로로 다가옴", { at: 24, pin: true, go: true }],
    ["앞차 뒤에 멈춤", { at: 38, queue: true, pin: true }],
    ["지나간 것으로 봄", { at: 38, queue: true }, "red"]]],
  ["멀어졌는지까지 보는 규칙", [
    ["교차로로 다가옴", { at: 24, pin: true, go: true }],
    ["앞차 뒤에 멈춤", { at: 38, queue: true, pin: true }],
    ["지나서 멀어짐", { at: 228, go: false }, "green"]]],
];
rows.forEach(([name, frames], r) => {
  const y = r * ROW;
  put(text(0, y, name, { size: 19 }));
  frames.forEach(([cap, o, tone], i) => {
    const x = i * (FW + GAP);
    if (i) put(link(x - GAP + 4, y + 34 + FH / 2, x - 4, y + 34 + FH / 2, { sw: 3 }));
    frame(x, y + 34, cap, o, tone);
  });
});
export default els;
