// 메시지 1 2 3을 보내고 소비자 B가 늦게 붙었을 때: Pub/Sub은 붙은 뒤 것만 / 큐는 A가 가져간 건 끝 / 로그는 원하는 위치부터 다시 읽음 (5편 3절)
import { box, text, link, arrow, C, S, MUTED, INK } from "../lib.mjs";
const els = [];
const PW = 340, GAP = 50, CW = 48;
const panel = (i, title, ex, kind) => {
  const x = i * (PW + GAP);
  els.push(box(x, 0, PW, 50, title, { size: 18, bg: C.gray }));
  els.push(text(x, 60, ex, { size: 14, color: MUTED }));
  els.push(box(x, 100, 80, 46, "보냄", { size: 15, bg: C.yellow }));
  els.push(link(x + 84, 123, x + 116, 123));
  // 가운데 저장소
  if (kind === "pubsub") {
    els.push(box(x + 120, 100, 200, 46, "저장 안 함", { size: 15, bg: C.white, stroke: MUTED, dash: true, color: MUTED }));
  } else {
    els.push(box(x + 120, 92, 200, 62, "", { bg: C.white, stroke: MUTED }));
    [1, 2, 3].forEach((n, j) => {
      const gone = kind === "queue" && n === 1;
      els.push(box(x + 136 + j * (CW + 14), 100, CW, 46, String(n), { size: 16, bg: gone ? C.white : C.violet, stroke: gone ? MUTED : INK, dash: gone, color: gone ? MUTED : INK, sw: 1.5 }));
    });
  }
  // 소비자 A
  els.push(box(x, 210, 120, 46, "소비자 A", { size: 15, bg: C.white }));
  els.push(box(x, 300, 120, 46, "늦게 온 B", { size: 15, bg: C.white }));
  els.push(link(x + 145, 158, x + 100, 206, { color: MUTED }));
  els.push(arrow(x + 160, 158, [[0, 165], [-36, 165]], { color: MUTED }));
  const get = (y, t, bg, sc) => els.push(link(x + 124, y + 23, x + 188, y + 23, { color: MUTED, dash: true, line: true }), box(x + 190, y, 150, 46, t, { size: 15, bg, stroke: sc, sw: 1.5 }));
  if (kind === "pubsub") { get(210, "1 2 3", C.green, S.green); get(300, "3만", C.red, S.red); }
  if (kind === "queue") { get(210, "1 가져감", C.green, S.green); get(300, "1은 없음", C.red, S.red); }
  if (kind === "log") { get(210, "1 2 3", C.green, S.green); get(300, "1부터 다시", C.green, S.green); }
};
panel(0, "Pub/Sub", "Redis Pub/Sub", "pubsub");
panel(1, "큐", "RabbitMQ / 작업 큐", "queue");
panel(2, "로그", "Kafka / Redis Streams", "log");
export default els;
