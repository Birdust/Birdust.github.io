// getent가 google.com을 찾는 순서를 친구 전화번호 찾기에 비유 (3편 3절)
// 메모 = /etc/nsswitch.conf (찾는 순서) / 114 번호 = /etc/resolv.conf (물어볼 DNS 서버 주소)
// 내 연락처 = /etc/hosts / 114 안내 = DNS 서버. strace에 찍힌 순서 그대로
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";

const line = (x1, y1, x2, y2, o = {}) => link(x1, y1, x2, y2, { line: true, ...o });
const circle = (cx, cy, r, o = {}) => box(cx - r, cy - r, 2 * r, 2 * r, "", { shape: "ellipse", ...o });

// 휴대폰을 든 사람
function person(x, y) {
  return [
    circle(x + 30, y + 16, 16, { bg: C.white }),
    line(x + 30, y + 32, x + 30, y + 90),
    line(x + 30, y + 48, x + 58, y + 40), line(x + 30, y + 48, x + 4, y + 70),
    line(x + 30, y + 90, x + 14, y + 128), line(x + 30, y + 90, x + 46, y + 128),
    box(x + 56, y + 18, 22, 38, "", { bg: C.gray, round: true }),            // 손에 든 휴대폰
    text(x - 6, y + 140, "google.com 번호는?", { size: 16 }),
  ];
}

// 붙여 둔 메모지
function memo(x, y) {
  return [
    box(x, y, 140, 100, "", { bg: C.yellow, stroke: S.orange }),
    line(x + 100, y, x + 140, y + 30, { color: S.orange, sw: 1 }),
    text(x + 12, y + 14, "찾는 순서", { size: 14, color: S.orange }),
    text(x + 12, y + 42, "1 내 연락처", { size: 15 }),
    text(x + 12, y + 68, "2 114", { size: 15 }),
  ];
}

// 114 번호 쪽지
function numberCard(x, y) {
  return [
    box(x, y + 14, 150, 72, "", { bg: C.white, stroke: S.orange }),
    text(x + 12, y + 24, "114 번호", { size: 15, color: S.orange }),
    text(x + 12, y + 52, "203.0.113.53", { size: 16 }),
  ];
}

// 휴대폰 연락처
function phone(x, y) {
  const els = [
    box(x, y - 6, 90, 118, "", { bg: C.white, round: true }),
    box(x + 8, y + 8, 74, 86, "", { bg: C.gray, stroke: MUTED, sw: 1 }),
    text(x + 14, y + 12, "연락처", { size: 13, color: MUTED }),
  ];
  for (let i = 0; i < 3; i++) {
    els.push(circle(x + 20, y + 42 + i * 18, 5, { bg: C.white, stroke: MUTED, sw: 1 }));
    els.push(line(x + 30, y + 42 + i * 18, x + 74, y + 42 + i * 18, { color: MUTED, sw: 1 }));
  }
  return els;
}

// 114 안내 센터: 헤드셋 낀 상담원
function operator(x, y) {
  return [
    box(x, y + 4, 150, 104, "", { bg: C.blue, stroke: S.blue }),
    text(x + 46, y + 12, "114 안내", { size: 15, color: S.blue }),
    circle(x + 75, y + 56, 14, { bg: C.white, stroke: S.blue }),
    box(x + 58, y + 40, 34, 10, "", { shape: "ellipse", bg: "transparent", stroke: S.blue }), // 헤드셋 띠
    circle(x + 60, y + 58, 4, { bg: S.blue, stroke: S.blue }), circle(x + 90, y + 58, 4, { bg: S.blue, stroke: S.blue }),
    box(x + 52, y + 74, 46, 30, "", { bg: C.white, stroke: S.blue, round: true }),
  ];
}

const IY = 30, CY = 200, CW = 200, CH = 84;
const cols = [190, 430, 670, 960];
const caption = (x, title, file, st) =>
  box(x, CY, CW, CH, `${title}\n${file}`, { bg: C.white, stroke: st, size: 16 });

export default [
  ...person(0, IY),

  ...memo(cols[0] + 30, IY),
  caption(cols[0], "1 순서 메모 보기", "/etc/nsswitch.conf", S.orange),

  ...numberCard(cols[1] + 25, IY),
  caption(cols[1], "2 114 번호 챙기기", "/etc/resolv.conf", S.orange),

  ...phone(cols[2] + 55, IY),
  caption(cols[2], "3 내 연락처 보기", "/etc/hosts", INK),

  ...operator(cols[3] + 25, IY),
  caption(cols[3], "4 114에 전화", "DNS 서버 UDP 53번", S.blue),

  link(cols[0] + CW + 6, CY + CH / 2, cols[1] - 6, CY + CH / 2, {}),
  link(cols[1] + CW + 6, CY + CH / 2, cols[2] - 6, CY + CH / 2, {}),
  link(cols[2] + CW + 6, CY + CH / 2, cols[3] - 6, CY + CH / 2, { dash: true }),
  text(cols[2] + CW + 20, CY + CH / 2 - 28, "없으면", { size: 14, color: MUTED }),

  link(cols[2] + CW / 2, CY + CH + 6, cols[2] + CW / 2, CY + CH + 56, { color: S.green }),
  box(cols[2], CY + CH + 60, CW, 56, "있으면 여기서 끝", { bg: C.green, stroke: S.green, size: 17 }),

  link(cols[3] + CW / 2, CY + CH + 6, cols[3] + CW / 2, CY + CH + 56, { color: S.blue }),
  box(cols[3], CY + CH + 60, CW, 56, "번호(IP 주소)를 알려 줌", { bg: C.blue, stroke: S.blue, size: 16 }),
];
