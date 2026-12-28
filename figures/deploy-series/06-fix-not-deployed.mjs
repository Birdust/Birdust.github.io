// 고친 코드가 개발 서버에는 자동으로 가고 현장 서버에는 옮길 사람이 없어 저장소에 남는다 (1편 1절)
import { kit, box, text, link, C, S, MUTED, INK } from "../deploy-scene.mjs";
const { els, put, mid, panel, cross, check, server, person } = kit();
panel(0, 0, 200, 392, "저장소");
put(box(40, 154, 120, 84, "고친\n코드", { size: 20, bg: C.green, stroke: S.green }));
// 개발 서버: 컨베이어로 자동 배포
panel(220, 0, 640, 186, "개발 서버", "green");
put(link(166, 176, 318, 112, { color: S.green, sw: 3 }));
put(link(330, 122, 590, 122, { line: true, sw: 3 }), link(330, 142, 590, 142, { line: true, sw: 3 }));
[334, 386, 438, 490, 542].forEach((x) => put(box(x, 122, 20, 20, "", { shape: "ellipse", bg: C.gray, sw: 1.5 })));
[350, 440].forEach((x) => put(box(x, 82, 62, 38, "새것", { size: 16, bg: C.green, stroke: S.green })));
put(link(522, 101, 596, 101, { color: S.green, sw: 3 }));
mid(460, 48, "자동", 19, S.green);
server(612, 58, "새 버전", "green");
check(776, 88);
mid(776, 112, "해결", 18, S.green);
// 현장 서버: 옮길 사람 자리가 비어 있음
panel(220, 206, 640, 186, "현장 서버", "red");
put(link(166, 216, 372, 312, { color: MUTED, sw: 3, dash: true }));
person(420, 268, MUTED);
put(text(442, 252, "?", { size: 28, color: S.red }));
mid(420, 352, "올릴 사람", 17, MUTED);
put(link(464, 312, 596, 312, { color: MUTED, sw: 3, dash: true }));
cross(528, 312);
server(612, 266, "예전 버전", "red");
cross(790, 296);
mid(790, 320, "그대로", 18, S.red);
export default els;
