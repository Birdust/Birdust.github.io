// ORM save()가 기본키가 채워진 엔티티를 받으면 행이 있는지 보고 INSERT와 UPDATE로 갈린다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 70, 180, 60, "번호 11 받음", { bg: C.yellow }),
  box(230, 30, 240, 140, "11번 있음?", { shape: "diamond", bg: C.gray }),
  link(184, 100, 226, 100),
  box(530, 0, 230, 60, "INSERT", { bg: C.green }),
  box(530, 140, 230, 60, "UPDATE", { bg: C.red }),
  link(410, 65, 526, 30), link(410, 135, 526, 170),
  text(420, 8, "없음", { size: 18, color: MUTED }),
  text(420, 168, "있음", { size: 18, color: MUTED }),
  text(540, 68, "저장 또는 중복 오류", { size: 18, color: S.green }),
  text(540, 208, "성공 응답 / 앞 기록 사라짐", { size: 18, color: S.red }),
];
