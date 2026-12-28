// 밖에서 들어오려면 문을 열어 둬야 하고 안의 러너가 나가서 받아 오면 문을 열지 않아도 된다 (1편 4절)
import { kit, box, text, link, C, S, MUTED, INK } from "../deploy-scene.mjs";
const { els, put, mid, panel, cross, check, server, person, tag } = kit();
["밖에서 들어오기", "안에서 받아 오기"].forEach((cap, i) => {
  const y = i * 212, tone = i ? "blue" : "red";
  panel(0, y, 860, 194, cap, i ? "blue" : null);
  put(box(40, y + 72, 150, 76, "GitHub", { size: 21, bg: C.violet }));
  // 서버 울타리와 문
  put(box(470, y + 40, 360, 138, "", { bg: C.gray, stroke: INK, sw: 4 }));
  put(text(700, y + 48, "서버", { size: 18, color: MUTED }));
  if (!i) {
    put(box(462, y + 84, 16, 52, "", { bg: C.white, stroke: C.white, sw: 4 }));
    put(link(468, y + 84, 438, y + 56, { line: true, color: S.red, sw: 5 }));
    put(text(376, y + 34, "열린 문", { size: 17, color: S.red }));
    put(link(198, y + 110, 610, y + 110, { sw: 3 }));
    mid(320, y + 80, "명령", 17);
    person(420, y + 114, S.red);
    server(620, y + 80, "API");
  } else {
    person(530, y + 82, S.blue);
    mid(530, y + 54, "러너", 17, S.blue);
    put(link(500, y + 94, 198, y + 94, { color: S.blue, sw: 3 }));
    mid(330, y + 64, "할 일 있나요", 17, S.blue);
    put(link(198, y + 132, 500, y + 132, { color: S.green, sw: 3 }));
    mid(330, y + 140, "이미지", 17, S.green);
    put(link(560, y + 118, 640, y + 118, { sw: 3 }));
    server(650, y + 80, "API", "green");
  }
});
export default els;
