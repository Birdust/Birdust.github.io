// 운영 때는 명령이 제어기까지 가서 신호가 고정되고 시험 때는 가짜 게이트웨이가 기록만 하고 진짜로 가는 길이 끊겨 있다 (4편 8절)
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";
import { width } from "../gateway-scene.mjs";

const els = [];
const put = (...e) => els.push(...e);
const mid = (cx, y, t, size, color) => put(text(cx - width(t, size) / 2, y, t, { size, color }));
const light = (x, y, on) => {
  put(box(x, y, 34, 86, "", { bg: on ? INK : MUTED, round: true }), link(x + 17, y + 86, x + 17, y + 112, { line: true, sw: 5, color: on ? INK : MUTED }));
  [0, 1, 2].forEach((i) => put(box(x + 8, y + 7 + i * 25, 18, 18, "", { shape: "ellipse", bg: i === 2 && on ? "#40c057" : "#ced4da", stroke: MUTED, sw: 1 })));
};
const cross = (x, y, r = 14) => put(
  link(x - r, y - r, x + r, y + r, { line: true, color: S.red, sw: 5 }),
  link(x + r, y - r, x - r, y + r, { line: true, color: S.red, sw: 5 }));
const W = 860, SX = 24, GX = 330, LX = 740;

// 운영
put(box(0, 0, W, 170, "", { bg: C.white, stroke: MUTED, sw: 1 }));
put(text(16, 10, "운영", { size: 20 }));
put(box(SX, 62, 130, 62, "서버", { size: 19, bg: C.blue, stroke: S.blue }));
put(link(SX + 136, 93, GX - 6, 93, { sw: 3 }));
mid((SX + 130 + GX) / 2, 62, "고정 명령", 16, INK);
put(box(GX, 62, 170, 62, "게이트웨이", { size: 19, bg: C.violet }));
put(link(GX + 176, 93, LX - 10, 93, { sw: 3 }));
light(LX, 34, true);
put(text(LX + 46, 82, "고정", { size: 19, color: S.green }));

// 시험
const T = 200;
put(box(0, T, W, 304, "", { bg: C.white, stroke: S.blue, sw: 3 }));
put(text(16, T + 10, "시험", { size: 20, color: S.blue }));
put(box(SX, T + 128, 130, 62, "서버", { size: 19, bg: C.blue, stroke: S.blue }));
put(box(SX, T + 200, 130, 34, "3 고정 끔", { size: 17, bg: C.green, stroke: S.green }));
// 위: 가짜 게이트웨이로 가서 기록만 남음
put(link(SX + 136, T + 146, GX - 6, T + 92, { sw: 3 }));
put(box(GX, T + 56, 170, 62, "가짜 게이트웨이", { size: 18, bg: C.green, stroke: S.green, sw: 3 }));
put(text(GX, T + 28, "1 가짜로 바꿈", { size: 17, color: S.green }));
put(link(GX + 176, T + 87, 580, T + 87, { sw: 3 }));
put(box(588, T + 46, 84, 82, "명령\n기록", { size: 17, bg: C.yellow }));
// 아래: 진짜 게이트웨이로 가는 길은 끊김
put(link(SX + 136, T + 174, GX - 6, T + 226, { color: MUTED, dash: true }));
cross(242, T + 200);
put(box(GX, T + 196, 170, 62, "진짜 게이트웨이", { size: 18, bg: C.gray, stroke: MUTED, dash: true, color: MUTED }));
put(text(GX - 116, T + 264, "2 연결 있으면 중단", { size: 17, color: S.red }));
put(link(GX + 176, T + 227, LX - 10, T + 227, { color: MUTED, dash: true }));
light(LX, T + 168, false);
put(text(LX + 46, T + 216, "그대로", { size: 19, color: MUTED }));
export default els;
