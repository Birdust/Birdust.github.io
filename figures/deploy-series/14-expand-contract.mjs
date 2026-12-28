// 한 번에 바꾸면 블루가 읽지 못하고 넓힌 뒤 좁히면 둘 다 쓸 수 있다 (3편)
import { kit, box, text, link, C, S, MUTED, INK } from "../deploy-scene.mjs";
const { els, put, mid, panel, cross, check, server, person, tag } = kit();
const table = (x, y, cols) => cols.forEach(([t, tone], i) => {
  put(box(x + i * 66, y, 64, 34, t, { size: 15, bg: C[tone] }));
  put(box(x + i * 66, y + 34, 64, 52, "", { bg: C.white }));
});
panel(0, 0, 860, 170, "한 번에 바꾸기", "red");
person(70, 54, S.blue); mid(70, 136, "블루", 16, S.blue);
put(link(98, 94, 330, 94, { color: S.red, sw: 3 })); cross(214, 94);
table(390, 50, [["새 이름", "green"]]);
person(700, 54, S.green); mid(700, 136, "그린", 16, S.green);
put(link(672, 94, 470, 94, { color: S.green, sw: 3 }));
[["1 넓히기", 1, 1], ["2 둘 다 쓰기", 1, 1], ["3 좁히기", 0, 1]].forEach(([cap, old], i) => {
  const x = i * 292;
  panel(x, 190, 276, 210, cap, "blue");
  if (i) put(link(x - 15, 295, x - 2, 295, { sw: 3 }));
  const b = i < 2;
  person(x + 34, 258, b ? S.blue : C.gray); mid(x + 34, 340, "블루", 16, b ? S.blue : C.gray);
  person(x + 242, 258, S.green); mid(x + 242, 340, "그린", 16, S.green);
  if (old) {
    table(x + 72, 262, [["예전", "blue"], ["새것", "green"]]);
    put(link(x + 56, 318, x + 70, 318, { color: S.blue, sw: 3 }), link(x + 222, 318, x + 206, 318, { color: S.green, sw: 3 }));
    if (i === 1) { put(link(x + 104, 326, x + 168, 326, { both: true, color: S.orange, sw: 3 })); mid(x + 137, 360, "같은 값", 17, S.orange); }
  } else { table(x + 105, 262, [["새것", "green"]]); put(link(x + 222, 318, x + 174, 318, { color: S.green, sw: 3 })); }
});
export default els;
