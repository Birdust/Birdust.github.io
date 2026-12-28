// 배포 시리즈 장면 그림이 같이 쓰는 도구: 서버 / 문서 / 사람 / DB / 가위표
import { box, text, link, C, S, MUTED, INK } from "./lib.mjs";
import { width } from "./gateway-scene.mjs";

export function kit() {
  const els = [];
  const put = (...e) => els.push(...e);
  const mid = (cx, y, t, size = 17, color = INK) => put(text(cx - width(t, size) / 2, y, t, { size, color }));
  const panel = (x, y, w, h, cap, tone) => {
    put(box(x, y, w, h, "", { stroke: tone ? S[tone] : MUTED, sw: tone ? 3 : 1 }));
    put(text(x + 14, y + 10, cap, { size: 19, color: tone ? S[tone] : INK }));
  };
  const cross = (x, y, r = 13) => put(
    link(x - r, y - r, x + r, y + r, { line: true, color: S.red, sw: 5 }),
    link(x + r, y - r, x - r, y + r, { line: true, color: S.red, sw: 5 }));
  const check = (x, y) => put(link(x - 12, y, x - 3, y + 11, { line: true, color: S.green, sw: 5 }), link(x - 3, y + 11, x + 14, y - 12, { line: true, color: S.green, sw: 5 }));
  // 서버: 줄 두 개와 불이 들어온 상자
  const server = (x, y, t, tone = "blue", o = {}) => {
    put(box(x, y, 120, 84, "", { bg: o.off ? C.gray : C[tone], stroke: o.off ? MUTED : S[tone], dash: o.off }));
    put(link(x, y + 24, x + 120, y + 24, { line: true, color: o.off ? MUTED : S[tone], sw: 1.5 }));
    [12, 28].forEach((d) => put(box(x + d, y + 8, 9, 9, "", { shape: "ellipse", bg: o.off ? C.gray : "#40c057", stroke: MUTED, sw: 1 })));
    mid(x + 60, y + 42, t, 17, o.off ? MUTED : INK);
  };
  const person = (x, y, color = INK) => put(
    box(x - 11, y, 22, 22, "", { shape: "ellipse", stroke: color }),
    link(x, y + 22, x, y + 54, { line: true, color, sw: 3 }), link(x - 17, y + 34, x + 17, y + 34, { line: true, color, sw: 3 }),
    link(x, y + 54, x - 13, y + 76, { line: true, color, sw: 3 }), link(x, y + 54, x + 13, y + 76, { line: true, color, sw: 3 }));
  const tag = (x, y, t, tone, w = 96) => put(box(x, y, w, 32, t, { size: 16, bg: C[tone], stroke: S[tone] || INK }));
  return { els, put, mid, panel, cross, check, server, person, tag };
}
export { box, text, link, C, S, MUTED, INK, width };
