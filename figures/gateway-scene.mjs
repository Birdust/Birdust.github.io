// 긴급차 3편의 장면 그림이 같이 쓰는 도구: 서버 / 게이트웨이 기록 / 신호등
import { box, text, link, C, S, MUTED, INK } from "./lib.mjs";

export const FW = 250, FH = 178, GAP = 32;
export const width = (t, size) => [...t].reduce((a, c) => a + (c === " " ? 0.35 : 0.92), 0) * size;

// 서버와 게이트웨이 기록과 신호등이 있는 한 장면
// o: lock 락 잡힘 / wait 끊김 처리 대기 / reject 명령 거부 / dead 서버 끊김 / cmd 명령 화살표 / mail 도착 중인 명령 / rec 기록 있음 / look 찾는 중 / pin 고정 / send 신호등으로 전송
export function scene(x, y, cap, o, tone) {
  const els = [];
  const put = (...e) => els.push(...e);
  put(box(x, y, FW, FH, "", { bg: tone ? C[tone] : C.white, stroke: tone ? S[tone] : MUTED, sw: tone ? 2 : 1 }));
  put(text(x + FW / 2 - width(cap, 17) / 2, y + 10, cap, { size: 17, color: tone ? S[tone] : INK }));
  // 서버
  const sy = y + 74;
  put(box(x + 10, sy, 54, 46, "서버", { size: 15, bg: o.dead ? C.gray : C.blue, stroke: o.dead ? MUTED : S.blue, color: o.dead ? MUTED : INK, dash: o.dead }));
  if (o.dead) put(link(x + 14, sy - 4, x + 60, sy + 50, { line: true, color: S.red, sw: 4 }), link(x + 60, sy - 4, x + 14, sy + 50, { line: true, color: S.red, sw: 4 }));
  // 게이트웨이와 기록
  put(box(x + 100, y + 44, 80, 98, "", { bg: C.gray }));
  put(text(x + 103, y + 148, "게이트웨이", { size: 14, color: MUTED }));
  put(box(x + 114, y + 56, 52, 72, o.rec ? "고정\n기록" : "", { size: 15, bg: o.rec ? C.yellow : C.white, dash: !o.rec, sw: 1.5 }));
  if (o.look) {
    const c = o.rec ? S.green : S.red;
    put(box(x + 134, y + 74, 40, 40, o.rec ? "" : "?", { shape: "ellipse", size: 22, color: c, bg: "transparent", stroke: c, sw: 4 }));
    put(link(x + 169, y + 109, x + 186, y + 130, { line: true, color: c, sw: 6 }));
  }
  if (o.cmd) put(link(x + 67, sy + 23, x + 97, sy + 23, { color: S.blue, sw: 3 }));
  if (o.mail) put(box(x + 68, sy + 10, 28, 22, "", { bg: C.yellow, sw: 1.5 }), link(x + 68, sy + 10, x + 82, sy + 23, { line: true, sw: 1.5 }), link(x + 96, sy + 10, x + 82, sy + 23, { line: true, sw: 1.5 }));
  // 신호등
  const lx = x + 208;
  put(box(lx, y + 44, 28, 74, "", { bg: INK, round: true }));
  put(link(lx + 14, y + 118, lx + 14, y + 142, { line: true, sw: 4 }));
  [0, 1, 2].forEach((i) => {
    const on = i === 2 && o.pin;
    put(box(lx + 6, y + 49 + i * 22, 16, 16, "", { shape: "ellipse", bg: on ? "#40c057" : "#868e96", stroke: on ? S.green : MUTED, sw: 1 }));
  });
  put(text(lx - 2, y + 148, o.pin ? "고정" : "평소", { size: 15, color: o.pin ? S.green : MUTED }));
  if (o.send) put(link(x + 183, y + 64, x + 205, y + 64, { color: S.green, sw: 3 }));
  // 자물쇠
  if (o.lock) {
    put(box(x + 91, y + 98, 16, 20, "", { shape: "ellipse", bg: "transparent", stroke: S.orange, sw: 3 }));
    put(box(x + 86, y + 109, 26, 20, "", { bg: C.orange, stroke: S.orange }));
  }
  if (o.wait) put(text(x + 20, y + 128, "대기", { size: 16, color: S.orange }));
  if (o.reject) {
    put(link(x + 97, sy - 6, x + 66, sy - 6, { color: S.red, sw: 4 }));
    put(text(x + 66, sy - 32, "거부", { size: 16, color: S.red }));
  }
  return els;
}

// 왼쪽에서 오른쪽으로 이어지는 장면 줄
export const strip = (y, frames) => frames.flatMap(([cap, o, tone], i) => {
  const x = i * (FW + GAP);
  const next = i ? [link(x - GAP + 4, y + FH / 2, x - 4, y + FH / 2, { sw: 3 })] : [];
  return [...scene(x, y, cap, o, tone), ...next];
});
