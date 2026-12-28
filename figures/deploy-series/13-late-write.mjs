// 블루가 멈춘 사이 그린이 정리한다. 깨어난 블루가 번호만 보면 덮어쓰고 주인까지 보면 거부된다 (3편)
import { kit, box, text, link, C, S, MUTED, INK } from "../deploy-scene.mjs";
const { els, put, mid, panel, cross, check, server, person, tag } = kit();
const row = (x, y, a, b, tone) => put(box(x, y, 170, 58, `주인 ${a}\n${b}`, { size: 16, bg: C[tone] }));
panel(0, 0, 420, 190, "블루가 멈춤");
person(60, 60, MUTED); mid(60, 142, "블루", 16, MUTED); put(text(80, 46, "Zzz", { size: 20, color: MUTED }));
row(128, 76, "블루", "진행", "yellow");
person(376, 60, S.green); mid(376, 142, "그린", 16, S.green);
panel(440, 0, 420, 190, "그린이 정리함");
person(500, 60, MUTED); mid(500, 142, "블루", 16, MUTED); put(text(520, 46, "Zzz", { size: 20, color: MUTED }));
row(568, 76, "그린", "실패", "gray");
person(816, 60, S.green); mid(816, 142, "그린", 16, S.green); put(link(792, 100, 744, 104, { color: S.green, sw: 3 }));
put(link(422, 95, 438, 95, { sw: 3 }));
[["번호만 확인", "red", "성공"], ["번호와 주인 확인", "blue", "실패"]].forEach(([cap, tone, r], i) => {
  const x = i * 440;
  panel(x, 212, 420, 190, cap, tone);
  person(x + 60, 272, S.blue); mid(x + 60, 354, "깬 블루", 16, S.blue);
  put(link(x + 86, 316, x + 184, 316, { color: i ? S.red : S.blue, sw: 3 }));
  mid(x + 134, 284, "성공", 17, S.blue);
  if (i) cross(x + 134, 316);
  row(x + 194, 288, "그린", r, i ? "gray" : "red");
  put(text(x + 236, 358, i ? "거부" : "덮어씀", { size: 19, color: i ? S.green : S.red }));
});
export default els;
