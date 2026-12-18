// 시간순 번호는 맨 오른쪽 잎에만 쌓이고 무작위 UUID는 모든 잎에 흩어져 들어간다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const leaf = (x, y, fill, o = {}) => box(x, y, 90, 50, fill, { bg: o.bg || C.white, size: 16, ...o });

export default [
  text(0, 0, "시간순 번호 (bigint / UUIDv7)", { size: 18, color: S.blue }),
  leaf(0, 40, "가득", { bg: C.blue }), leaf(110, 40, "가득", { bg: C.blue }), leaf(220, 40, "가득", { bg: C.blue }),
  leaf(330, 40, "새 행", { bg: C.green }),
  link(375, 130, 375, 96, { color: S.green }),
  text(340, 136, "새 행", { size: 16, color: S.green }),

  text(500, 0, "무작위 번호 (UUIDv4)", { size: 18, color: S.red }),
  leaf(500, 40, "반쯤", { bg: C.yellow }), leaf(610, 40, "반쯤", { bg: C.yellow }), leaf(720, 40, "반쯤", { bg: C.yellow }),
  leaf(830, 40, "반쯤", { bg: C.yellow }),
  link(545, 130, 545, 96, { color: S.red }), link(655, 130, 655, 96, { color: S.red }),
  link(765, 130, 765, 96, { color: S.red }), link(875, 130, 875, 96, { color: S.red }),
  text(640, 136, "새 행이 아무 잎에나", { size: 16, color: S.red }),
];
