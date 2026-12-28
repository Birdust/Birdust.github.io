// 확인한 이미지를 파일로 옮기고 체크섬을 비교한 뒤 다른 포트에서 먼저 띄워 본다 (1편 6절)
import { kit, box, text, link, C, S, MUTED, INK } from "../deploy-scene.mjs";
const { els, put, mid, panel, cross, check, server, person, tag } = kit();
const F = [["파일로 저장"], ["지문 비교"], ["옆에서 먼저 확인"], ["바꾸기"]];
F.forEach(([t], i) => {
  const x = i * 220;
  panel(x, 0, 200, 218, t, i === 3 ? "green" : null);
  if (i) put(link(x - 18, 110, x - 3, 110, { sw: 3 }));
});
server(40, 50, "개발");
put(link(100, 138, 100, 160, { sw: 3 }));
put(box(66, 164, 68, 40, "이미지", { size: 15, bg: C.yellow }));
put(box(244, 62, 152, 40, "보낸 파일 7f3a", { size: 15, bg: C.yellow }));
put(box(244, 128, 152, 40, "받은 파일 7f3a", { size: 15, bg: C.yellow }));
check(320, 190);
server(450, 46, "기존");
server(510, 124, "새것", "green");
put(text(462, 172, "200", { size: 18, color: S.green }));
server(700, 40, "멈춰 둠", "blue", { off: true });
server(700, 128, "새것", "green");
export default els;
