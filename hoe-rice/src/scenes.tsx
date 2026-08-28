import React from "react";
import { C, Txt, Spray, Board, Draw, Svg, Strike, Rule, CamMove } from "./kit";
import { RiceBag, Pot, Ship, Gate, Farmer, Mill, Pyramid, ChainHands, BagChain, Tap, Scale, Money } from "./art";

const CX = 540;
// Scenes sit in the upper 2/3; captions own the bottom third (y ~1500+)
const MID = 800;

/* 1 — we worship rice (0.0-22.2) */
export const S01 = () => (
  <Board>
    <Pot x={380} y={330} start={4} scale={1.15} color={C.amber} />
    <Txt start={60} x={CX} y={880} size={104} font="caa" color={C.chalk}>WE DON'T JUST</Txt>
    <Txt start={80} x={CX} y={1010} size={104} font="caa" color={C.chalk}>EAT RICE</Txt>
    <Spray start={130} x={CX} y={1220} size={150} color={C.amber}>WE WORSHIP IT</Spray>
  </Board>
);

/* 2 — every tribe, every house (22.2-35.7) */
export const S02 = () => (
  <Board>
    <Txt start={2} x={CX} y={520} size={62} color={C.chalkDim} font="hand">jollof · fried rice · ofada · tuwo shinkafa</Txt>
    <RiceBag x={390} y={600} start={20} scale={0.95} color={C.amber} />
    <Txt start={90} x={CX} y={1030} size={80} color={C.chalk}>EVERY TRIBE. EVERY HOUSE.</Txt>
    <Txt start={120} x={CX} y={1180} size={66} color={C.chalkDim} font="hand">its own secret recipe</Txt>
  </Board>
);

/* 3 — we never ask where it came from (35.7-48.6) */
export const S03 = () => (
  <Board>
    <Txt start={2} x={CX} y={620} size={78} color={C.chalk}>THE RICE INSIDE THE POT</Txt>
    <Rule x={160} y={720} w={760} start={30} color={C.chalk} thick={7} />
    <Txt start={60} x={CX} y={940} size={116} font="caa" color={C.amber}>WE NEVER ASK</Txt>
    <Txt start={84} x={CX} y={1090} size={116} font="caa" color={C.amber}>WHERE IT CAME FROM</Txt>
    <Txt start={150} x={CX} y={1300} size={64} color={C.chalkDim} font="hand">that question is the whole story</Txt>
  </Board>
);

/* 4 — before 2015, we imported (48.6-67.7) */
export const S04 = () => (
  <Board>
    <Txt start={2} x={CX} y={420} size={140} font="caa" color={C.chalk}>BEFORE 2015</Txt>
    <Ship x={330} y={620} start={30} scale={1.0} color={C.amber} />
    <Txt start={100} x={CX} y={950} size={64} color={C.chalkDim} font="hand">Thailand · India · wherever was cheap</Txt>
    <Txt start={150} x={CX} y={1140} size={92} color={C.chalk}>CHEAP. PLENTY. STEADY.</Txt>
  </Board>
);

/* 5 — billions leaving Nigeria (61.5-74.2) */
export const S05 = () => (
  <Board>
    <Money x={410} y={480} start={4} scale={1.0} color={C.green} count={3} />
    <Txt start={60} x={CX} y={900} size={150} font="caa" color={C.green}>BILLIONS</Txt>
    <Txt start={84} x={CX} y={1050} size={74} color={C.chalk}>LEAVING NIGERIA</Txt>
    <Txt start={130} x={CX} y={1250} size={62} color={C.chalkDim} font="hand">to buy what our soil can grow</Txt>
  </Board>
);

/* 6 — the ban (74.2-85.3) */
export const S06 = () => (
  <Board>
    <Txt start={2} x={CX} y={420} size={130} font="caa" color={C.red}>2015: THE BAN</Txt>
    <Gate x={330} y={580} start={30} scale={1.0} color={C.red} closed />
    <Txt start={100} x={CX} y={1000} size={70} color={C.chalk}>STOP BRINGING RICE IN</Txt>
    <Txt start={125} x={CX} y={1120} size={70} color={C.chalk}>BUY NIGERIAN</Txt>
    <Txt start={150} x={CX} y={1250} size={62} color={C.chalkDim} font="hand">help the Nigerian farmer</Txt>
  </Board>
);

/* 7 — demand didn't move (85.3-97.7) */
export const S07 = () => (
  <Board>
    <Txt start={2} x={CX} y={620} size={76} color={C.chalk}>YOU CAN BAN A PRODUCT</Txt>
    <Txt start={40} x={CX} y={880} size={92} color={C.chalkDim}>YOU CAN'T BAN</Txt>
    <Spray start={80} x={CX} y={1060} size={160} color={C.amber}>WANTING IT</Spray>
    <Txt start={130} x={CX} y={1280} size={66} color={C.chalk}>the rice still came in</Txt>
    <Txt start={155} x={CX} y={1390} size={80} color={C.red}>IT USED A DIFFERENT DOOR</Txt>
  </Board>
);

/* 8 — Cotonou side gate (97.7-116.6) */
export const S08 = () => (
  <Board>
    <Txt start={2} x={CX} y={400} size={140} font="caa" color={C.amber}>COTONOU</Txt>
    <Txt start={26} x={CX} y={530} size={62} color={C.chalkDim} font="hand">the side gate</Txt>
    <Ship x={120} y={640} start={50} scale={0.62} color={C.amberDim} />
    <Svg x={0} y={0}>
      <Draw d="M 400 760 L 760 760 M 726 736 L 762 760 L 726 784" start={100} dur={14} color={C.amber} width={8} len={420} />
    </Svg>
    <Txt start={130} x={800} y={700} size={58} color={C.chalk}>NIGERIA</Txt>
    <Txt start={170} x={CX} y={1000} size={70} color={C.chalk}>NO PAPER. NO TARIFF.</Txt>
    <Spray start={210} x={CX} y={1180} size={130} color={C.amber}>NO WAHALA</Spray>
  </Board>
);

/* 9 — open secret (116.6-124.6) */
export const S09 = () => (
  <Board>
    <Txt start={2} x={CX} y={700} size={84} color={C.chalk}>EVERYBODY KNEW.</Txt>
    <Txt start={26} x={CX} y={840} size={84} color={C.chalk}>CUSTOMS KNEW.</Txt>
    <Txt start={50} x={CX} y={980} size={84} color={C.chalk}>THE SELLERS KNEW.</Txt>
    <Spray start={90} x={CX} y={1200} size={150} color={C.amber}>AN OPEN SECRET</Spray>
  </Board>
);

/* 10 — the uncomfortable part (124.6-144.6) */
export const S10 = () => (
  <Board>
    <Txt start={2} x={CX} y={480} size={64} color={C.chalkDim} font="hand">here's the uncomfortable part</Txt>
    <Txt start={40} x={CX} y={720} size={80} color={C.red}>BAD FOR REVENUE</Txt>
    <Txt start={70} x={CX} y={860} size={80} color={C.red}>BAD FOR THE FARMER</Txt>
    <Txt start={120} x={CX} y={1080} size={88} color={C.green}>BUT IT KEPT RICE</Txt>
    <Txt start={145} x={CX} y={1210} size={88} color={C.green}>AFFORDABLE</Txt>
    <Txt start={190} x={CX} y={1380} size={60} color={C.chalkDim} font="hand">for the person who just wanted rice on Sunday</Txt>
  </Board>
);

/* 11 — August 2019 border shut (144.6-168.2) */
export const S11 = () => (
  <Board>
    <Txt start={2} x={CX} y={420} size={130} font="caa" color={C.red}>AUGUST 2019</Txt>
    <Gate x={320} y={560} start={30} scale={1.05} color={C.red} closed />
    <Spray start={110} x={CX} y={1020} size={170} color={C.red}>BORDERS SHUT</Spray>
    <Txt start={160} x={CX} y={1220} size={70} color={C.chalk}>NOT JUST RICE — EVERYTHING</Txt>
    <Txt start={200} x={CX} y={1360} size={62} color={C.chalkDim} font="hand">no more side gate. no more shortcut.</Txt>
  </Board>
);

/* 12 — the peak / four years late (168.2-181.9) */
export const S12 = () => (
  <Board>
    <Txt start={2} x={CX} y={640} size={92} color={C.chalk}>THIS WAS THE PEAK</Txt>
    <Rule x={190} y={740} w={700} start={30} color={C.amber} thick={8} />
    <Txt start={60} x={CX} y={940} size={74} color={C.chalkDim}>the moment it was built for</Txt>
    <Spray start={110} x={CX} y={1160} size={130} color={C.amber}>FOUR YEARS LATE</Spray>
  </Board>
);

/* 13 — mills running full / pyramids (181.9-199.4) */
export const S13 = () => (
  <Board>
    <Mill x={380} y={380} start={4} scale={0.95} color={C.chalkDim} />
    <Txt start={50} x={CX} y={700} size={72} color={C.green}>MILLS RUNNING FULL</Txt>
    <Pyramid x={330} y={800} start={80} scale={0.95} color={C.amber} rows={4} />
    <Txt start={170} x={CX} y={1200} size={92} font="caa" color={C.amber}>RICE PYRAMIDS</Txt>
    <Txt start={200} x={CX} y={1330} size={60} color={C.chalkDim} font="hand">Abuja. flags waving. self-sufficiency.</Txt>
  </Board>
);

/* 14 — but the system underneath (199.4-218.6) */
export const S14 = () => (
  <Board>
    <Txt start={2} x={CX} y={560} size={70} color={C.chalkDim} font="hand">a mountain at one event doesn't mean</Txt>
    <Txt start={30} x={CX} y={660} size={70} color={C.chalkDim} font="hand">the system underneath is solid</Txt>
    <Txt start={90} x={CX} y={920} size={92} color={C.chalk}>NIGERIA DIDN'T HAVE</Txt>
    <Txt start={115} x={CX} y={1050} size={92} color={C.chalk}>ENOUGH RICE</Txt>
    <Txt start={165} x={CX} y={1250} size={62} color={C.chalkDim} font="hand">milled well enough. moving fast enough.</Txt>
  </Board>
);

/* 15 — price went up, not small (218.6-231.0) */
export const S15 = () => (
  <Board>
    <Txt start={2} x={CX} y={560} size={74} color={C.chalk}>SMUGGLED RICE DRIED UP</Txt>
    <Svg x={0} y={0}>
      <Draw d="M 250 1180 L 480 980 L 700 700 M 660 700 L 704 698 L 700 744" start={40} dur={26} color={C.red} width={12} len={900} />
    </Svg>
    <Spray start={110} x={CX} y={1330} size={150} color={C.red}>ALMOST DOUBLE</Spray>
  </Board>
);

/* 16 — everybody assumed it flows to farmer (231.0-246.7) */
export const S16 = () => (
  <Board>
    <Txt start={2} x={CX} y={540} size={70} color={C.chalkDim}>everybody assumed</Txt>
    <Txt start={30} x={CX} y={720} size={88} color={C.chalk}>FARMER PRODUCES MORE</Txt>
    <Txt start={55} x={CX} y={850} size={88} color={C.chalk}>FARMER EARNS MORE</Txt>
    <Strike x={140} y={860} w={800} start={130} color={C.red} thick={14} angle={-2} />
    <Spray start={150} x={CX} y={1120} size={160} color={C.red}>IT DIDN'T</Spray>
  </Board>
);

/* 17 — the chain: aggregator, miller, wholesaler (246.7-266.0) */
export const S17 = () => (
  <Board>
    <Txt start={2} x={CX} y={440} size={68} color={C.chalkDim} font="hand">between the farm and your plate</Txt>
    <BagChain x={60} y={560} start={30} scale={1.02} color={C.chalkDim} n={3} />
    <Txt start={110} x={175} y={820} size={40} color={C.chalk}>AGGREGATOR</Txt>
    <Txt start={130} x={480} y={820} size={40} color={C.chalk}>MILLER</Txt>
    <Txt start={150} x={810} y={820} size={40} color={C.chalk}>WHOLESALER</Txt>
    <Txt start={190} x={CX} y={1050} size={80} color={C.amber}>THE POWER ISN'T</Txt>
    <Txt start={215} x={CX} y={1180} size={80} color={C.amber}>WITH WHO GROWS IT</Txt>
  </Board>
);

/* 18 — the farmer can't wait (266.0-280.1) */
export const S18 = () => (
  <Board>
    <Farmer x={430} y={420} start={4} scale={1.5} color={C.chalk} />
    <Txt start={70} x={CX} y={880} size={104} font="caa" color={C.chalk}>HE CAN'T WAIT</Txt>
    <Txt start={110} x={CX} y={1080} size={72} color={C.red}>NO STORAGE</Txt>
    <Txt start={135} x={CX} y={1200} size={72} color={C.red}>NO TIME</Txt>
  </Board>
);

/* 19 — who collected the increase (280.1-298.2) */
export const S19 = () => (
  <Board>
    <Txt start={2} x={CX} y={420} size={62} color={C.chalkDim} font="hand">so when the price jumped…</Txt>
    {/* each actor on its own row: NAME (left)  ——  outcome (right), kept clear of centre */}
    <Txt start={40} x={120} y={640} size={60} color={C.green} align="left">WHOLESALER</Txt>
    <Txt start={52} x={960} y={640} size={56} color={C.green} align="right" font="hand">took the increase</Txt>
    <Txt start={90} x={120} y={800} size={60} color={C.green} align="left">MILLER</Txt>
    <Txt start={102} x={960} y={800} size={56} color={C.green} align="right" font="hand">took part of it</Txt>
    <Txt start={150} x={120} y={1000} size={66} color={C.red} align="left">FARMER</Txt>
    <Txt start={162} x={960} y={1000} size={56} color={C.red} align="right" font="hand">same as before</Txt>
    <Txt start={210} x={CX} y={1210} size={56} color={C.chalkDim} font="hand">sometimes less — nowhere else to sell</Txt>
  </Board>
);

/* 20 — the connection nobody makes (298.2-316.2) */
export const S20 = () => (
  <Board>
    <Txt start={2} x={CX} y={500} size={64} color={C.chalkDim} font="hand">a part most people never connect</Txt>
    <Txt start={50} x={CX} y={760} size={78} color={C.chalk}>WHO CONTROLS STORAGE</Txt>
    <Txt start={80} x={CX} y={900} size={78} color={C.chalk}>IS OFTEN CONNECTED TO</Txt>
    <Spray start={130} x={CX} y={1110} size={140} color={C.red}>THE SMUGGLING</Spray>
    <Txt start={190} x={CX} y={1320} size={58} color={C.chalkDim} font="hand">hard to prove cleanly — but the pattern repeats</Txt>
  </Board>
);

/* 21 — both taps (316.2-346.3) */
export const S21 = () => (
  <Board>
    <Tap x={130} y={430} start={4} scale={0.95} color={C.amber} />
    <Tap x={640} y={430} start={20} scale={0.95} color={C.amber} />
    <Txt start={70} x={240} y={720} size={50} color={C.chalk}>LOCAL SUPPLY</Txt>
    <Txt start={90} x={840} y={720} size={50} color={C.chalk}>THE BORDER</Txt>
    <Txt start={140} x={CX} y={960} size={74} color={C.chalk}>PRICE ISN'T SET BY</Txt>
    <Txt start={165} x={CX} y={1080} size={74} color={C.chalk}>HOW MUCH WE GROW</Txt>
    <Spray start={210} x={CX} y={1300} size={120} color={C.red}>BOTH TAPS. SAME HANDS.</Spray>
  </Board>
);

/* 22 — thumb on the scale (346.3-359.3) */
export const S22 = () => (
  <Board>
    <Scale x={370} y={480} start={4} scale={1.05} color={C.chalk} tilt={14} />
    <Txt start={80} x={CX} y={900} size={92} color={C.chalk}>NOT A FREE MARKET</Txt>
    <Spray start={130} x={CX} y={1140} size={130} color={C.red}>SOMEBODY'S THUMB</Spray>
    <Txt start={175} x={CX} y={1320} size={72} color={C.red}>ON THE SCALE</Txt>
  </Board>
);

/* 23 — Anchor Borrowers (359.3-373.5) */
export const S23 = () => (
  <Board>
    <Txt start={2} x={CX} y={520} size={92} font="caa" color={C.chalk}>ANCHOR BORROWERS</Txt>
    <Money x={410} y={640} start={40} scale={0.9} color={C.green} count={3} />
    <Txt start={110} x={CX} y={1030} size={70} color={C.chalkDim} font="hand">cheap loans. plant more. expand.</Txt>
    <Txt start={160} x={CX} y={1240} size={100} color={C.green}>GOOD IDEA.</Txt>
    <Txt start={190} x={CX} y={1380} size={80} color={C.amber}>NOW LOOK WHAT IT FORGOT.</Txt>
  </Board>
);

/* 24 — what it forgot (373.5-391.0) */
export const S24 = () => (
  <Board>
    <Txt start={2} x={CX} y={560} size={82} color={C.red}>NO GUARANTEED BUYER</Txt>
    <Txt start={40} x={CX} y={720} size={82} color={C.red}>NO STORAGE</Txt>
    <Txt start={78} x={CX} y={880} size={82} color={C.red}>NO INSURANCE</Txt>
    <Rule x={180} y={980} w={720} start={120} color={C.red} thick={7} />
    <Txt start={140} x={CX} y={1180} size={66} color={C.chalkDim} font="hand">nothing to protect him once harvest was ready</Txt>
  </Board>
);

/* 25 — the farmer carried all of it (391.0-415.1) */
export const S25 = () => (
  <Board>
    <Farmer x={430} y={400} start={4} scale={1.4} color={C.chalk} />
    <Txt start={70} x={CX} y={840} size={104} font="caa" color={C.red}>HE CARRIED ALL OF IT</Txt>
    <Txt start={120} x={CX} y={1020} size={62} color={C.chalkDim} font="hand">borrowed · planted · prayed for rain</Txt>
    <Txt start={175} x={CX} y={1230} size={72} color={C.chalk}>THEN SOLD INTO A MARKET</Txt>
    <Txt start={205} x={CX} y={1350} size={72} color={C.red}>THEY CONTROLLED</Txt>
  </Board>
);

/* 26 — ₦450 billion unpaid (415.1-430.2) */
export const S26 = () => (
  <Board>
    <Txt start={2} x={CX} y={620} size={230} font="kanitB" color={C.red}>₦450BN</Txt>
    <Rule x={200} y={790} w={680} start={40} color={C.red} thick={9} />
    <Txt start={70} x={CX} y={980} size={84} color={C.chalk}>SITTING UNPAID</Txt>
    <Txt start={120} x={CX} y={1200} size={62} color={C.chalkDim} font="hand">"farmers can't be trusted with credit"</Txt>
  </Board>
);

/* 27 — I'd put it differently (430.2-443.9) */
export const S27 = () => (
  <Board>
    <Txt start={2} x={CX} y={620} size={78} color={C.chalk}>I'D PUT IT DIFFERENTLY</Txt>
    <Txt start={50} x={CX} y={860} size={70} color={C.chalkDim}>nobody protected</Txt>
    <Txt start={80} x={CX} y={1010} size={92} color={C.amber}>THE ONE MOMENT</Txt>
    <Txt start={110} x={CX} y={1140} size={92} color={C.amber}>THAT DECIDES</Txt>
    <Spray start={160} x={CX} y={1350} size={150} color={C.red}>THE SALE</Spray>
  </Board>
);

/* 28 — today: patterns never left (443.9-470.6) */
export const S28 = () => (
  <Board>
    <Gate x={340} y={420} start={4} scale={0.95} color={C.amberDim} closed={false} />
    <Txt start={60} x={CX} y={780} size={72} color={C.chalk}>THE BORDER REOPENED</Txt>
    <Txt start={95} x={CX} y={920} size={72} color={C.red}>THE PATTERNS DIDN'T LEAVE</Txt>
    <Txt start={150} x={CX} y={1150} size={150} font="kanitB" color={C.amber}>$400M</Txt>
    <Txt start={180} x={CX} y={1300} size={62} color={C.chalkDim} font="hand">Indian rice through Benin — in half a year</Txt>
  </Board>
);

/* 29 — growth on paper vs pocket (470.6-483.5) */
export const S29 = () => (
  <Board>
    <Txt start={2} x={CX} y={560} size={70} color={C.green}>PRODUCTION DID GROW</Txt>
    <Txt start={30} x={CX} y={680} size={58} color={C.chalkDim} font="hand">that part is true, no argument</Txt>
    <Txt start={80} x={CX} y={920} size={84} color={C.chalk}>GROWTH ON PAPER</Txt>
    <Txt start={110} x={CX} y={1060} size={84} color={C.chalk}>vs A FARMER'S POCKET</Txt>
    <Spray start={160} x={CX} y={1290} size={130} color={C.red}>NINE YEARS APART</Spray>
  </Board>
);

/* 30 — back to the food (483.5-503.3) */
export const S30 = () => (
  <Board>
    <Pot x={380} y={380} start={4} scale={1.05} color={C.amber} />
    <Txt start={80} x={CX} y={880} size={62} color={C.chalkDim} font="hand">jollof at owambe · the Christmas liver · ofada in leaf</Txt>
    <Txt start={150} x={CX} y={1120} size={92} color={C.chalk}>ASK YOURSELF</Txt>
    <Txt start={185} x={CX} y={1290} size={100} font="caa" color={C.amber}>WHO ACTUALLY WON?</Txt>
  </Board>
);

/* 31 — the smallest piece (503.3-516.8) */
export const S31 = () => (
  <Board>
    <Txt start={2} x={CX} y={560} size={74} color={C.chalk}>THE PERSON WHO GROWS IT</Txt>
    <Txt start={35} x={CX} y={700} size={66} color={C.chalkDim}>the one the policy claims to protect</Txt>
    <Txt start={90} x={CX} y={950} size={104} font="caa" color={C.red}>COLLECTS THE</Txt>
    <Txt start={115} x={CX} y={1090} size={104} font="caa" color={C.red}>SMALLEST PIECE</Txt>
    <Spray start={175} x={CX} y={1310} size={140} color={C.amber}>EVERYBODY ELSE CHOPS FIRST</Spray>
  </Board>
);

/* 32 — how e take be (516.8-519.0) */
export const S32 = () => (
  <Board>
    <Txt start={2} x={CX} y={880} size={200} font="caa" color={C.amber}>HOW E BE</Txt>
    <Rule x={230} y={1020} w={620} start={30} color={C.chalk} thick={8} />
    <Txt start={46} x={CX} y={1180} size={58} color={C.chalkDim} font="hand">how e take be — and who gain</Txt>
  </Board>
);

/* ============ TIMELINE ============ */
type Cue = { c: React.FC; at: number; to: number; cam?: CamMove };
export const CUES: Cue[] = [
  { c: S01, at: 0.0,   to: 22.2,  cam: "in" },
  { c: S02, at: 22.2,  to: 35.7,  cam: "left" },
  { c: S03, at: 35.7,  to: 48.6,  cam: "in" },
  { c: S04, at: 48.6,  to: 61.5,  cam: "right" },
  { c: S05, at: 61.5,  to: 74.2,  cam: "out" },
  { c: S06, at: 74.2,  to: 85.3,  cam: "in" },
  { c: S07, at: 85.3,  to: 97.7,  cam: "up" },
  { c: S08, at: 97.7,  to: 116.6, cam: "right" },
  { c: S09, at: 116.6, to: 124.6, cam: "in" },
  { c: S10, at: 124.6, to: 144.6, cam: "down" },
  { c: S11, at: 144.6, to: 168.2, cam: "in" },
  { c: S12, at: 168.2, to: 181.9, cam: "out" },
  { c: S13, at: 181.9, to: 199.4, cam: "up" },
  { c: S14, at: 199.4, to: 218.6, cam: "left" },
  { c: S15, at: 218.6, to: 231.0, cam: "in" },
  { c: S16, at: 231.0, to: 246.7, cam: "in" },
  { c: S17, at: 246.7, to: 266.0, cam: "right" },
  { c: S18, at: 266.0, to: 280.1, cam: "in" },
  { c: S19, at: 280.1, to: 298.2, cam: "down" },
  { c: S20, at: 298.2, to: 316.2, cam: "in" },
  { c: S21, at: 316.2, to: 346.3, cam: "left" },
  { c: S22, at: 346.3, to: 359.3, cam: "in" },
  { c: S23, at: 359.3, to: 373.5, cam: "out" },
  { c: S24, at: 373.5, to: 391.0, cam: "down" },
  { c: S25, at: 391.0, to: 415.1, cam: "in" },
  { c: S26, at: 415.1, to: 430.2, cam: "in" },
  { c: S27, at: 430.2, to: 443.9, cam: "up" },
  { c: S28, at: 443.9, to: 470.6, cam: "right" },
  { c: S29, at: 470.6, to: 483.5, cam: "in" },
  { c: S30, at: 483.5, to: 503.3, cam: "out" },
  { c: S31, at: 503.3, to: 516.8, cam: "in" },
  { c: S32, at: 516.8, to: 519.5, cam: "in" },
];
