// 시험 흐름에서 거짓 통과가 숨은 세 자리: 무엇을 넣었나 / 무엇을 보고 판정했나 / 무엇과 비교했나 (4편 6절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const W = 160, G = 50, Y = 0, H = 60;
const xs = [0, W + G, 2 * (W + G), 3 * (W + G), 4 * (W + G)];
els.push(box(xs[0], Y, W, H, "시험 입력", { bg: C.yellow }));
els.push(box(xs[1], Y, W, H, "서버", { bg: C.blue, stroke: S.blue }));
els.push(box(xs[2], Y, W, H, "결과", { bg: C.white }));
els.push(box(xs[3], Y, W, H, "판정", { bg: C.gray }));
els.push(box(xs[4], Y, W, H, "오라클", { bg: C.violet }));
els.push(link(xs[0] + W + 4, Y + 30, xs[1] - 4, Y + 30));
els.push(link(xs[1] + W + 4, Y + 30, xs[2] - 4, Y + 30));
els.push(link(xs[2] + W + 4, Y + 30, xs[3] - 4, Y + 30));
els.push(link(xs[4] - 4, Y + 30, xs[3] + W + 4, Y + 30));
const flaw = (x, q, t) => {
  els.push(link(x + W / 2, Y + H + 6, x + W / 2, Y + H + 50, { color: S.red, dash: true, line: true }));
  els.push(text(x - 10, Y + H + 58, q, { size: 15, color: MUTED }));
  els.push(box(x - 10, Y + H + 86, W + 20, 56, t, { size: 16, bg: C.red, stroke: S.red }));
};
flaw(xs[0], "무엇을 넣었나", "결함 경로를 피함");
flaw(xs[2], "무엇을 보고 판정했나", "서버 안 변수만 봄");
flaw(xs[4], "무엇과 비교했나", "서버와 같은 규약");
export default els;
