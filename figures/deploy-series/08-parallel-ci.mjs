// 한 줄로 돌리면 앞의 실패가 뒤를 막고 나눠 돌리면 모든 결과가 보인다. 마지막 판정 하나가 병합을 막는다 (1편 3절)
import { kit, box, text, link, C, S, MUTED, INK } from "../deploy-scene.mjs";
const { els, put, mid, panel, cross, check, server, person, tag } = kit();
panel(0, 0, 860, 126, "한 줄로");
[["단위", "red"], ["구조와 계약"], ["통합"], ["보안"]].forEach(([t, tone], i) => {
  const x = 130 + i * 180;
  put(box(x, 46, 140, 52, t, { size: 18, bg: tone ? C.red : C.gray, stroke: tone ? S.red : MUTED, dash: !tone, color: tone ? INK : MUTED }));
  if (i) put(link(x - 38, 72, x - 4, 72, { color: MUTED, dash: true }));
});
cross(270, 46);
panel(0, 146, 860, 262, "나눠서 동시에", "blue");
[["단위 218개", 60, "11초", "red"], ["구조와 계약 13개", 142, "26초", "green"], ["통합 206개", 360, "66초", "green"]].forEach(([t, w, s, tone], i) => {
  const y = 196 + i * 66;
  put(text(20, y + 10, t, { size: 17 }));
  put(box(180, y, w, 42, "", { bg: C[tone], stroke: S[tone] }));
  put(text(188 + w, y + 10, s, { size: 17 }));
  if (tone === "red") cross(w + 262, y + 21); else check(w + 262, y + 20);
  put(link(w + 290, y + 21, 672, 278, { color: MUTED }));
});
put(box(680, 246, 70, 66, "판정", { size: 19, bg: C.yellow, stroke: S.orange, sw: 3 }));
put(link(752, 279, 796, 279, { line: true, color: MUTED, sw: 3, dash: true }));
cross(774, 279, 11);
put(text(802, 266, "병합", { size: 20, color: S.red }));
export default els;
