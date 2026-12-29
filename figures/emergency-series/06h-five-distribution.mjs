// 상태를 나눠 주는 다섯 방법을 게이트웨이와 소비자 연결 모양으로 그린다. 고른 것은 Pub/Sub과 스냅샷 키 (5편 5절)
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";
const els = [];
const PW = 360, PH = 340, GX = 50, GY = 50;
const at = (i) => (i < 3 ? [i * (PW + GX), 0] : [(i - 3) * (PW + GX) + (PW + GX) / 2, PH + GY]);
const panel = (i, title, pick) => {
  const [x, y] = at(i);
  els.push(box(x, y, PW, PH, "", { bg: pick ? "#e7f5ff" : C.white, stroke: pick ? S.blue : MUTED, sw: pick ? 4 : 1.5, dash: !pick }));
  els.push(box(x + 14, y + 14, PW - 28, 46, title, { size: 17, bg: pick ? C.blue : C.gray, stroke: pick ? S.blue : INK, sw: pick ? 3 : 1.5 }));
  return [x, y];
};
const B = (x, y, w, h, t, o = {}) => els.push(box(x, y, w, h, t, { size: 15, sw: 1.5, ...o }));
const consumers = (x, y, last) => [0, 1, 2].forEach((k) => B(x, y + k * 56, 90, 40, k === 2 && last ? last : "소비자", k === 2 && last ? { stroke: S.red, color: S.red } : {}));
const tag = (x, y, k, t, bg, sc) => B(x + 14 + k * 168, y + 280, 164, 44, t, { bg, stroke: sc, size: 14 });

// 1 게이트웨이 직접
let [x, y] = panel(0, "게이트웨이 직접");
B(x + 30, y + 130, 120, 56, "게이트웨이", { bg: C.orange, stroke: S.orange });
consumers(x + 250, y + 90);
[0, 1, 2].forEach((k) => els.push(link(x + 246, y + 110 + k * 56, x + 154, y + 158, { color: S.orange })));
tag(x, y, 0, "가장 신선", C.green, S.green);
tag(x, y, 1, "소비자 수만큼 부담", C.orange, S.orange);

// 2 DB 조회
[x, y] = panel(1, "DB 조회");
B(x + 30, y + 80, 120, 44, "게이트웨이", { bg: C.yellow });
els.push(link(x + 90, y + 126, x + 90, y + 164));
B(x + 30, y + 166, 120, 50, "이력 DB", { bg: C.orange, stroke: S.orange });
consumers(x + 250, y + 90);
[0, 1, 2].forEach((k) => els.push(link(x + 246, y + 110 + k * 56, x + 154, y + 191, { color: MUTED, dash: true })));
tag(x, y, 0, "지금 값 늦음", C.red, S.red);
tag(x, y, 1, "운영 DB 부담", C.orange, S.orange);

// 3 Pub/Sub만
[x, y] = panel(2, "Pub/Sub만");
B(x + 14, y + 130, 100, 50, "게이트웨이", { bg: C.yellow });
els.push(link(x + 118, y + 155, x + 140, y + 155));
B(x + 142, y + 130, 90, 50, "채널", { bg: C.violet });
consumers(x + 256, y + 90, "새 소비자");
els.push(link(x + 236, y + 150, x + 252, y + 110, { color: S.violet }));
els.push(link(x + 236, y + 155, x + 252, y + 166, { color: S.violet }));
els.push(text(x + 238, y + 220, "?", { size: 22, color: S.red }));
tag(x, y, 0, "바뀔 때만", C.gray, INK);
tag(x, y, 1, "지금 상태 모름", C.red, S.red);

// 4 Pub/Sub + 스냅샷 키 (고름)
[x, y] = panel(3, "Pub/Sub + 스냅샷 키", true);
B(x + 14, y + 130, 100, 50, "게이트웨이", { bg: C.yellow });
els.push(link(x + 118, y + 145, x + 140, y + 105));
els.push(link(x + 118, y + 165, x + 140, y + 205));
B(x + 142, y + 82, 90, 46, "스냅샷 키", { bg: C.violet, size: 14 });
B(x + 142, y + 182, 90, 46, "채널", { bg: C.violet });
B(x + 256, y + 132, 90, 46, "새 소비자");
els.push(link(x + 236, y + 105, x + 268, y + 128, { color: S.blue, sw: 2.5 }));
els.push(text(x + 270, y + 84, "먼저", { size: 14, color: S.blue }));
els.push(link(x + 236, y + 205, x + 268, y + 182, { color: S.blue, sw: 2.5 }));
els.push(text(x + 270, y + 210, "그다음", { size: 14, color: S.blue }));
tag(x, y, 0, "키에서 바로", C.green, S.green);
tag(x, y, 1, "놓침 감지 필요", C.orange, S.orange);

// 5 Streams / Kafka
[x, y] = panel(4, "Streams / Kafka");
B(x + 14, y + 130, 100, 50, "게이트웨이", { bg: C.yellow });
els.push(link(x + 118, y + 155, x + 134, y + 155));
[1, 2, 3, 4].forEach((n, k) => B(x + 136 + k * 36, y + 130, 34, 50, String(n), { bg: C.violet }));
B(x + 136 + 36, y + 220, 120, 40, "소비자", {});
els.push(link(x + 190, y + 216, x + 190, y + 184, { color: S.green }));
els.push(text(x + 200, y + 188, "제 위치부터", { size: 14, color: S.green }));
tag(x, y, 0, "쌓인 것 다시 적용", C.orange, S.orange);
tag(x, y, 1, "보존 관리 / Kafka 운영", C.orange, S.orange);
export default els;
