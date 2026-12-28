// 그냥 조회하면 둘 다 1번을 집고 FOR UPDATE는 기다리며 SKIP LOCKED는 2번을 집는다 (3편)
import { kit, box, text, link, C, S, MUTED, INK } from "../deploy-scene.mjs";
const { els, put, mid, panel, cross, check, server, person, tag } = kit();
[["그냥 조회", "red"], ["FOR UPDATE", null], ["SKIP LOCKED", "blue"]].forEach(([cap, tone], i) => {
  const x = i * 292;
  panel(x, 0, 276, 306, cap, tone);
  person(x + 48, 56, S.blue); mid(x + 48, 136, "블루", 16, S.blue);
  person(x + 48, 176, S.green); mid(x + 48, 256, "그린", 16, S.green);
  [1, 2, 3].forEach((n) => put(box(x + 176, 62 + (n - 1) * 66, 74, 48, "작업 " + n, { size: 16, bg: n === 1 || (i === 2 && n === 2) ? C.yellow : C.white })));
  put(link(x + 74, 90, x + 170, 84, { color: S.blue, sw: 3 }));
  if (i) { put(box(x + 243, 50, 16, 18, "", { shape: "ellipse", bg: "transparent", stroke: S.orange, sw: 3 }), box(x + 239, 60, 24, 18, "", { bg: C.orange, stroke: S.orange })); }
  if (i === 0) { put(link(x + 74, 206, x + 170, 98, { color: S.green, sw: 3 })); mid(x + 180, 266, "두 번 보냄", 18, S.red); }
  if (i === 1) { put(link(x + 74, 206, x + 150, 118, { color: MUTED, dash: true, sw: 3 })); mid(x + 180, 266, "줄 서서 대기", 18, S.orange); }
  if (i === 2) { put(link(x + 74, 206, x + 170, 156, { color: S.green, sw: 3 })); mid(x + 180, 266, "하나씩 나눔", 18, S.green); }
});
export default els;
