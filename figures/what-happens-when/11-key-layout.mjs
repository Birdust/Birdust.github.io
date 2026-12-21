// 키보드는 자리 번호 0x0A만 보내고 글자는 운영체제가 배열과 Shift를 보고 정한다 (1편 1절)
// 드보락에서 QWERTY G 자리는 i. 브라우저에서는 event.code가 자리 / event.key가 글자
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const KX = 0, KY = 130, KW = 150, KH = 100;
const MX = 250, MW = 210, H = 56, GAP = 24;
const RX = 560, RW = 100;

const rows = [
  ["영문", "g"],
  ["영문 + Shift", "G"],
  ["한글 두벌식", "ㅎ"],
  ["드보락 배열", "i"],
];

const els = [
  text(KX + 20, 0, "키보드", { size: 20, color: MUTED }),
  text(MX + 50, 0, "운영체제 설정", { size: 20, color: MUTED }),
  text(RX + 10, 0, "글자", { size: 20, color: MUTED }),
  box(KX, KY, KW, KH, "G 키\n0x0A", { bg: C.gray, stroke: MUTED, size: 22 }),
];

rows.forEach(([cfg, ch], i) => {
  const y = 40 + i * (H + GAP);
  els.push(link(KX + KW + 6, KY + KH / 2, MX - 6, y + H / 2, { color: MUTED }));
  els.push(box(MX, y, MW, H, cfg, { bg: C.blue, stroke: S.blue, size: 20 }));
  els.push(link(MX + MW + 6, y + H / 2, RX - 6, y + H / 2, {}));
  els.push(box(RX, y, RW, H, ch, { bg: C.yellow, stroke: S.orange, size: 26 }));
});

// 아래: 브라우저가 받는 두 값
const yb = 40 + rows.length * (H + GAP) + 20;
els.push(box(KX, yb, KW, 64, "event.code\nKeyG", { bg: C.white, stroke: MUTED, size: 20 }));
els.push(box(RX - 60, yb, RW + 100, 64, "event.key\ng / G / ㅎ / i", { bg: C.white, stroke: S.orange, size: 20 }));

export default els;
