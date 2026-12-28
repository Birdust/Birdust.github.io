// 구버전이 내려가고 신버전이 뜨기 전까지 받아 줄 서버가 없다 (2편 1절)
import { kit, box, text, link, C, S, MUTED, INK } from "../deploy-scene.mjs";
const { els, put, mid, panel, cross, check, server, person } = kit();
[["배포 전", null], ["바꾸는 몇 초", "red"], ["배포 후", null]].forEach(([cap, tone], i) => {
  const x = i * 292;
  panel(x, 0, 276, 216, cap, tone);
  const bad = i === 1;
  person(x + 38, 82, bad ? S.red : INK);
  if (bad) { person(x + 72, 82, S.red); person(x + 106, 82, S.red); }
  put(link(x + (bad ? 128 : 62), 118, x + 142, 118, { sw: 3, color: bad ? S.red : INK }));
  if (bad) {
    put(box(x + 148, 76, 114, 84, "", { bg: "transparent", stroke: MUTED, dash: true }));
    cross(x + 205, 118, 18);
    mid(x + 138, 178, "받아 줄 곳 없음", 18, S.red);
  } else { server(x + 146, 76, i ? "신버전" : "구버전", i ? "green" : "blue"); mid(x + 138, 178, "응답", 18, S.green); }
  if (i) put(link(x - 15, 108, x - 2, 108, { sw: 3 }));
});
export default els;
