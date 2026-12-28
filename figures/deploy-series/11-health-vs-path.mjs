// 안에서 부르는 헬스체크는 200인데 사용자가 지나는 nginx에는 길이 없어 404가 난다 (1편 7절)
import { kit, box, text, link, C, S, MUTED, INK } from "../deploy-scene.mjs";
const { els, put, mid, panel, cross, check, server, person, tag } = kit();
panel(0, 0, 860, 250, "");
person(60, 60);
mid(60, 142, "사용자", 17);
put(link(92, 98, 240, 98, { sw: 3 }));
put(box(250, 58, 130, 80, "nginx", { size: 21, bg: C.blue, stroke: S.blue }));
put(link(386, 98, 590, 98, { dash: true, color: MUTED, sw: 3 }));
cross(488, 98);
mid(488, 56, "길이 없음", 17, S.red);
put(text(140, 60, "404", { size: 24, color: S.red }));
server(604, 56, "서비스", "green");
put(box(596, 188, 136, 42, "헬스체크", { size: 18, bg: C.yellow }));
put(link(664, 184, 664, 146, { sw: 3 }));
put(text(682, 152, "200", { size: 24, color: S.green }));
put(text(748, 84, "살아 있음", { size: 18, color: S.green }));
export default els;
