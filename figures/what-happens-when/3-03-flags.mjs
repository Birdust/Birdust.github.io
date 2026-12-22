// DNS 헤더 플래그 16비트: 질의 0x0120 / 답 0x8180 (3편 4절, getent 실측)
// 비트 순서 QR(1) OPCODE(4) AA TC RD RA Z AD CD RCODE(4)
// 질의: RD=1 AD=1 (resolv.conf trust-ad) / 답: QR=1 RD=1 RA=1 RCODE=0
import { box, text, C, S, MUTED } from "../lib.mjs";

const F = [["QR", 1], ["OPCODE", 4], ["AA", 1], ["TC", 1], ["RD", 1], ["RA", 1], ["Z", 1], ["AD", 1], ["CD", 1], ["RCODE", 4]];
const U = 38, H = 52, X0 = 150;
const widths = F.map(([, n]) => (n === 4 ? 2.4 : 1) * U);
const xs = []; widths.reduce((x, w) => (xs.push(x), x + w + 6), X0);

const row = (y, label, bits, hot) => [
  text(0, y + 14, label, { size: 18 }),
  ...bits.map((b, i) => box(xs[i], y, widths[i], H, b, hot.includes(i) ? { bg: C.yellow, stroke: S.orange, size: 18 } : { bg: C.white, stroke: MUTED, size: 18 })),
];

export default [
  ...F.map(([n], i) => text(xs[i] + 4, 0, n, { size: 14, color: MUTED })),
  ...row(30, "질의 0x0120", ["0", "0000", "0", "0", "1", "0", "0", "1", "0", "0000"], [4, 7]),
  ...row(100, "답 0x8180", ["1", "0000", "0", "0", "1", "1", "0", "0", "0", "0000"], [0, 5, 9]),
  text(X0, 180, "QR 1  답이다", { size: 16, color: S.orange }),
  text(X0, 208, "RD 1  끝까지 찾아 달라", { size: 16, color: S.orange }),
  text(X0, 236, "AD 1  검증 결과도 알려 달라", { size: 16, color: S.orange }),
  text(X0 + 330, 180, "RA 1  재귀 질의를 해 줄 수 있다", { size: 16, color: S.orange }),
  text(X0 + 330, 208, "RCODE 0  성공", { size: 16, color: S.orange }),
];
