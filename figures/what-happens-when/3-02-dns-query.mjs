// getent ahostsv4 google.com 이 127.0.0.53으로 보낸 DNS 질의 39바이트 (3편 4절)
// strace: "\205\7\1 \0\1\0\0\0\0\0\1\6google\3com\0\0\1\0\1\0\0)\4\260\0\0\0\0\0\0"
// 헤더 12 / 질문 16 / EDNS OPT 11 (resolv.conf의 options edns0 때문에 붙음)
import { box, text, C, S, MUTED } from "../lib.mjs";

const H = 64, G = 8;
const cell = (x, y, w, v, label, bg, st) => [
  box(x, y, w, H, v, { bg, stroke: st, size: 18 }),
  text(x + 6, y + H + 6, label, { size: 14, color: MUTED }),
];
const row = (y, items, bg, st) => {
  let x = 0; const els = [];
  for (const [w, v, label] of items) { els.push(...cell(x, y, w, v, label, bg, st)); x += w + G; }
  return els;
};

export default [
  text(0, 0, "헤더 12바이트", { size: 18, color: S.blue }),
  ...row(30, [[110, "85 07", "ID"], [110, "01 20", "플래그"], [110, "00 01", "질문 수"], [110, "00 00", "답 수"], [110, "00 00", "권한 수"], [110, "00 01", "추가 수"]], C.blue, S.blue),

  text(0, 140, "질문 16바이트", { size: 18, color: S.orange }),
  ...row(170, [[50, "06", "길이"], [120, "google", "글자"], [50, "03", "길이"], [80, "com", "글자"], [50, "00", "끝"], [100, "00 01", "종류 A"], [100, "00 01", "클래스 IN"]], C.yellow, S.orange),

  text(0, 280, "추가 11바이트 (EDNS)", { size: 18, color: S.green }),
  ...row(310, [[80, "00", "이름 없음"], [100, "00 29", "종류 OPT"], [130, "04 b0", "받을 크기 1200"], [140, "00 00 00 00", "확장 플래그"], [100, "00 00", "데이터 길이"]], C.green, S.green),
];
