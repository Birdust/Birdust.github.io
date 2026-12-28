// 롤링은 인스턴스를 하나씩 바꾸므로 바꾸는 동안 구버전과 신버전이 섞여서 응답한다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const row = (y, label, vs) => [
  text(0, y + 12, label, { size: 18 }),
  ...vs.map((v, i) => box(110 + i * 90, y, 80, 44, v, { bg: v === "v1" ? C.blue : C.green, size: 18 })),
];
export default [
  ...row(0, "시작", ["v1", "v1", "v1", "v1"]),
  ...row(60, "1", ["v2", "v1", "v1", "v1"]),
  ...row(120, "2", ["v2", "v2", "v1", "v1"]),
  ...row(180, "3", ["v2", "v2", "v2", "v1"]),
  ...row(240, "끝", ["v2", "v2", "v2", "v2"]),
  text(490, 120, "두 버전이 같이 응답", { size: 18, color: S.orange }),
];
