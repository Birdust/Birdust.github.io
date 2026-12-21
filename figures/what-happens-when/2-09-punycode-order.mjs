// 한국을 퓨니코드로: 나온 순서(한 국)가 아니라 코드 포인트가 작은 순서(국 → 한)로 적는다 (2편 5절)
// 국 U+AD6D 델타 44269 → 3e0b / 한 U+D55C 델타 20445(앞에서 적은 국과의 차이와 자리) → 707e. 계산은 RFC 3492 그대로 돌린 값
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const H = 60;
const els = [
  // 나온 순서
  text(0, 0, "나온 순서", { size: 18, color: MUTED }),
  box(0, 40, 80, H, "한", { bg: C.gray, stroke: MUTED, size: 26 }),
  box(90, 40, 80, H, "국", { bg: C.gray, stroke: MUTED, size: 26 }),

  link(180, 70, 250, 70, {}),

  // 코드 포인트 작은 순서
  text(260, 0, "코드 포인트가 작은 순서", { size: 18, color: S.blue }),
  box(260, 40, 200, H, "국\nU+AD6D", { bg: C.blue, stroke: S.blue, size: 20 }),
  box(260, 150, 200, H, "한\nU+D55C", { bg: C.blue, stroke: S.blue, size: 20 }),
  text(300, 112, "AD6D < D55C", { size: 16, color: S.blue }),

  // 델타
  link(466, 70, 526, 70, {}),
  link(466, 180, 526, 180, {}),
  text(530, 0, "델타", { size: 18, color: S.orange }),
  box(530, 40, 210, H, "44269", { bg: C.yellow, stroke: S.orange, size: 22 }),
  box(530, 150, 210, H, "20445\n국과의 차이 + 자리", { bg: C.yellow, stroke: S.orange, size: 17 }),

  // 문자로 적기
  link(746, 70, 806, 70, {}),
  link(746, 180, 806, 180, {}),
  text(810, 0, "적는 글자", { size: 18, color: S.green }),
  box(810, 40, 110, H, "3e0b", { bg: C.green, stroke: S.green, size: 22 }),
  box(810, 150, 110, H, "707e", { bg: C.green, stroke: S.green, size: 22 }),

  // 결과
  link(865, 216, 865, 270, {}),
  box(745, 274, 240, H, "xn--3e0b707e", { bg: C.white, stroke: S.green, size: 22 }),
];

export default els;
