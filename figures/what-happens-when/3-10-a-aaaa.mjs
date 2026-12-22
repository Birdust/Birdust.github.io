// getaddrinfo가 A 질문과 AAAA 질문을 sendmmsg 한 번에 같이 보내고 답이 오면 ID로 짝을 맞춘다 (3편 4절)
// strace 기록: 보낸 ID \331F = 0xD946 (A) / \27D = 0x1744 (AAAA, 종류 \34 = 28). 여섯 번 모두 A 답이 먼저 옴
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const LX = 0, RX = 640, W = 170, TOP = 40, BOT = 450;
const ML = LX + W / 2, MR = RX + W / 2;

export default [
  box(LX, 0, W, 50, "내 컴퓨터", { bg: C.gray, stroke: MUTED, size: 20 }),
  box(RX, 0, W, 50, "DNS 서버", { bg: C.blue, stroke: S.blue, size: 20 }),
  link(ML, 54, ML, BOT, { line: true, dash: true, color: MUTED }),
  link(MR, 54, MR, BOT, { line: true, dash: true, color: MUTED }),

  // 한 번에 두 통 보내기
  box(ML - 80, 86, 160, 34, "한 번에 두 통", { bg: C.white, stroke: S.orange, size: 15 }),
  link(ML + 4, 158, MR - 4, 170, { color: S.orange }),
  box(250, 110, 250, 40, "ID D946  A 질문 (IPv4)", { bg: C.orange, stroke: S.orange, size: 16 }),
  link(ML + 4, 230, MR - 4, 242, { color: S.violet }),
  box(250, 182, 250, 40, "ID 1744  AAAA 질문 (IPv6)", { bg: "#e5dbff", stroke: S.violet, size: 16 }),

  // 답
  link(MR - 4, 320, ML + 4, 332, { color: S.orange }),
  box(250, 272, 250, 40, "ID D946  A 답", { bg: C.orange, stroke: S.orange, size: 16 }),
  link(MR - 4, 392, ML + 4, 404, { color: S.violet }),
  box(250, 344, 250, 40, "ID 1744  AAAA 답", { bg: "#e5dbff", stroke: S.violet, size: 16 }),

  text(ML - 70, 418, "ID로 짝 맞추기", { size: 16, color: S.green }),
];
