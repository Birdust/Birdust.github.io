// 카나리에서 오류율을 합쳐서 보면 10%지만 신버전만 보면 100%다 (2편 4절)
import { kit, box, C, S, MUTED, INK } from "../deploy-scene.mjs";
const { els, put, mid, panel, person } = kit();
const W = 440, H = 256;
panel(0, 0, W, H, "합쳐서 보기");
put(box(16, 54, W - 32, 112, "", { bg: C.gray, stroke: MUTED, dash: true }));
for (let i = 0; i < 10; i++) person(40 + i * 40, 72, i === 9 ? S.red : INK);
mid(W / 2, 180, "오류율 10%", 24, S.orange);
mid(W / 2, 216, "괜찮아 보임", 17, MUTED);

const x = W + 20;
panel(x, 0, W, H, "따로 보기", "green");
put(box(x + 12, 54, 342, 112, "", { bg: C.blue, stroke: S.blue }));
put(box(x + 362, 54, 66, 112, "", { bg: C.red, stroke: S.red, sw: 3 }));
for (let i = 0; i < 9; i++) person(x + 35 + i * 37, 72);
person(x + 395, 72, S.red);
mid(x + 183, 180, "구버전 0%", 20, S.blue);
mid(x + 376, 180, "신버전 100%", 20, S.red);
mid(x + 376, 216, "바로 멈추기", 17, S.red);
export default els;
