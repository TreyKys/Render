import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  C,
  Chalk,
  Spray,
  Board,
  Draw,
  Svg,
  Strike,
  Rule,
  Dust,
  useFade,
  usePulse,
  rnd,
  FPS,
} from "./kit";
import {
  Banknotes,
  Receipt,
  Phone,
  Africa,
  Pin,
  Flow,
  PLACE,
  Dollar,
  Arrow,
  Bank,
  House,
  School,
  Pills,
  Gate,
  Person,
} from "./art";

const CX = 540; // centre x

/* ---------- small helpers ---------- */
const Bar: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  start: number;
  color?: string;
  label?: string;
  labelColor?: string;
}> = ({ x, y, w, h = 54, start, color = C.amber, label, labelColor }) => {
  const f = useCurrentFrame();
  const p = Math.min(1, Math.max(0, (f - start) / 12));
  const e = 1 - Math.pow(1 - p, 3);
  if (p <= 0) return null;
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: w * e,
          height: h,
          background: color,
          opacity: 0.9,
          borderRadius: 4,
          boxShadow: `0 0 26px ${color}55`,
        }}
      />
      {label && (
        <Chalk start={start + 8} x={x + w * e + 22} y={y + h / 2} size={44} color={labelColor ?? color}>
          {label}
        </Chalk>
      )}
    </>
  );
};

/* ============================================================
   SCENES
   ============================================================ */

/* 1 — somebody sends $200 home */
export const S01 = () => (
  <Board>
    <Banknotes x={280} y={330} start={4} count={3} scale={1.75} />
    <Chalk start={44} x={CX} y={1230} size={200} align="center" color={C.chalk}>
      $200
    </Chalk>
    <Rule x={290} y={1345} w={500} start={70} color={C.chalk} thick={7} />
    <Chalk start={86} x={CX} y={1500} size={84} align="center" color={C.amber} font="hand">
      home
    </Chalk>
  </Board>
);

/* 2 — the app shows you a fee */
export const S02 = () => (
  <Board>
    <Receipt x={620} y={430} start={2} scale={1.15} lines={5} color={C.chalk} />
    <Chalk start={30} x={120} y={760} size={150} color={C.chalk}>
      {"FEE"}
    </Chalk>
    <Chalk start={54} x={120} y={950} size={200} color={C.amber}>
      $4
    </Chalk>
    <Chalk start={86} x={130} y={1130} size={66} color={C.chalkDim} font="hand">
      fine, right?
    </Chalk>
  </Board>
);

/* 3 — except that's not what it costs you */
export const S03 = () => (
  <Board>
    <Receipt x={620} y={430} start={0} scale={1.15} lines={5} color={C.chalkDim} />
    <Chalk start={0} x={120} y={760} size={150} color={C.chalkDim} dust={false}>
      {"FEE"}
    </Chalk>
    <Chalk start={0} x={120} y={950} size={200} color={C.chalkDim} dust={false}>
      $4
    </Chalk>
    <Strike x={100} y={950} w={300} start={4} color={C.red} thick={14} angle={-6} />
    <Spray start={12} x={CX} y={1330} size={128} align="center">
      {"NOT THE\nCOST"}
    </Spray>
  </Board>
);

/* 4 — there's a second number */
export const S04 = () => (
  <Board>
    <Chalk start={2} x={CX} y={760} size={104} align="center" color={C.chalk}>
      {"A SECOND\nNUMBER"}
    </Chalk>
    <Chalk start={26} x={CX} y={1180} size={340} align="center" color={C.amber}>
      ?
    </Chalk>
  </Board>
);

/* 5 — hiding inside the exchange rate */
export const S05 = () => (
  <Board>
    <Chalk start={2} x={CX} y={420} size={62} align="center" color={C.chalkDim} font="hand">
      what they show you
    </Chalk>
    <Chalk start={16} x={CX} y={560} size={92} align="center" color={C.chalk}>
      1 USD = 1,450
    </Chalk>

    <Chalk start={70} x={CX} y={880} size={62} align="center" color={C.chalkDim} font="hand">
      the real rate
    </Chalk>
    <Chalk start={84} x={CX} y={1020} size={92} align="center" color={C.amber}>
      1 USD = 1,580
    </Chalk>

    <Svg x={0} y={0}>
      <Draw
        d="M 300 1180 L 300 1250 L 780 1250 L 780 1180"
        start={126}
        dur={12}
        color={C.red}
        width={7}
        len={700}
      />
    </Svg>
    <Spray start={140} x={CX} y={1400} size={150} align="center">
      THE GAP
    </Spray>
  </Board>
);

/* 6 — nobody shows it to you */
export const S06 = () => (
  <Board>
    <Phone x={390} y={480} start={2} scale={1.0} color={C.amber} />
    {[0, 1, 2, 3].map((i) => (
      <Svg key={i} x={0} y={0}>
        <Draw
          d={`M 470 ${640 + i * 70} L ${700 - i * 30} ${640 + i * 70}`}
          start={26 + i * 4}
          dur={6}
          color={C.chalkDim}
          width={5}
          len={260}
        />
      </Svg>
    ))}
    <Spray start={44} x={CX} y={1000} size={142} align="center" rotate={-3}>
      HIDDEN
    </Spray>
  </Board>
);

/* 7 — real vs quoted */
export const S07 = () => (
  <Board>
    <Dollar x={130} y={640} start={2} size={260} color={C.amber} />
    <Chalk start={26} x={255} y={1120} size={58} align="center" color={C.chalk}>
      REAL
    </Chalk>

    <Dollar x={700} y={720} start={30} size={190} color={C.amberDim} />
    <Chalk start={52} x={790} y={1120} size={58} align="center" color={C.chalkDim}>
      QUOTED
    </Chalk>

    <Svg x={0} y={0}>
      <Draw
        d="M 400 1270 L 400 1330 L 690 1330 L 690 1270"
        start={72}
        dur={12}
        color={C.red}
        width={7}
        len={500}
      />
    </Svg>
    <Chalk start={86} x={CX} y={1450} size={92} align="center" color={C.red}>
      THE GAP
    </Chalk>
  </Board>
);

/* 8 — that's where the money goes */
export const S08 = () => (
  <Board>
    <Chalk start={0} x={CX} y={560} size={92} align="center" color={C.chalkDim} dust={false}>
      THE GAP
    </Chalk>
    <Arrow x={500} y={660} start={4} len={200} angle={90} color={C.red} width={9} dur={9} />
    <Spray start={16} x={CX} y={1140} size={230} align="center" rotate={-2}>
      GONE
    </Spray>
  </Board>
);

/* 9 — fee + gap = true cost */
export const S09 = () => (
  <Board>
    <Chalk start={2} x={CX} y={620} size={110} align="center" color={C.chalk}>
      FEE + GAP
    </Chalk>
    <Svg x={0} y={0}>
      <Draw d="M 380 830 L 700 830" start={30} dur={8} color={C.chalk} width={8} len={340} />
      <Draw d="M 380 880 L 700 880" start={34} dur={8} color={C.chalk} width={8} len={340} />
    </Svg>
    <Chalk start={46} x={CX} y={1120} size={132} align="center" color={C.amber}>
      {"TRUE\nCOST"}
    </Chalk>
  </Board>
);

/* 10 — most expensive place on the planet */
export const S10 = () => {
  const glow = usePulse(0, [120], 0.05);
  return (
    <Board>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${glow})` }}>
        <Africa x={120} y={230} start={2} scale={2.0} color={C.amber} width={5} />
      </div>
      <Chalk start={96} x={CX} y={1330} size={96} align="center" color={C.chalk}>
        {"MOST"}
      </Chalk>
      <Chalk start={116} x={CX} y={1470} size={124} align="center" color={C.red}>
        {"EXPENSIVE"}
      </Chalk>
      <Chalk start={144} x={CX} y={1600} size={58} align="center" color={C.chalkDim} font="hand">
        on the planet to send money to
      </Chalk>
    </Board>
  );
};

/* 11 — 8.78% */
export const S11 = () => (
  <Board>
    <Chalk start={2} x={CX} y={620} size={72} align="center" color={C.chalk}>
      IT COSTS
    </Chalk>
    <Chalk start={20} x={CX} y={920} size={280} align="center" color={C.amber}>
      8.78%
    </Chalk>
    <Rule x={220} y={1100} w={640} start={44} color={C.amber} thick={9} />
    <Chalk start={60} x={CX} y={1280} size={62} align="center" color={C.chalkDim} font="hand">
      to send money within Africa
    </Chalk>
  </Board>
);

/* 12 — global average 6.5 */
export const S12 = () => (
  <Board>
    <Chalk start={0} x={CX} y={480} size={150} align="center" color={C.amber} dust={false}>
      8.78%
    </Chalk>
    <Chalk start={0} x={CX} y={610} size={46} align="center" color={C.chalkDim} font="hand" dust={false}>
      Sub-Saharan Africa
    </Chalk>
    <Chalk start={8} x={CX} y={960} size={150} align="center" color={C.chalk}>
      6.5%
    </Chalk>
    <Chalk start={32} x={CX} y={1090} size={46} align="center" color={C.chalkDim} font="hand">
      global average
    </Chalk>
  </Board>
);

/* 13 — UN target 3 */
export const S13 = () => (
  <Board>
    <Chalk start={0} x={190} y={470} size={104} color={C.amber} dust={false}>
      8.78%
    </Chalk>
    <Bar x={190} y={540} w={620} h={44} start={4} color={C.amber} />
    <Chalk start={0} x={190} y={790} size={104} color={C.chalk} dust={false}>
      6.5%
    </Chalk>
    <Bar x={190} y={860} w={460} h={44} start={12} color={C.chalk} />
    <Chalk start={26} x={190} y={1110} size={104} color={C.green}>
      3%
    </Chalk>
    <Bar x={190} y={1180} w={212} h={44} start={40} color={C.green} />
    <Chalk start={62} x={190} y={1330} size={54} color={C.chalkDim} font="hand">
      the UN target
    </Chalk>
    <Chalk start={86} x={190} y={1410} size={54} color={C.chalkDim} font="hand">
      everybody signed up to hit by 2030
    </Chalk>
  </Board>
);

/* 14 — miles off / gets strange */
export const S14 = () => (
  <Board>
    <Chalk start={2} x={CX} y={760} size={130} align="center" color={C.chalk}>
      MILES OFF
    </Chalk>
    <Rule x={230} y={860} w={620} start={30} color={C.chalk} thick={8} />
    <Chalk start={62} x={CX} y={1200} size={72} align="center" color={C.chalkDim} font="hand">
      but here's where
    </Chalk>
    <Chalk start={82} x={CX} y={1330} size={98} align="center" color={C.amber}>
      IT GETS STRANGE
    </Chalk>
  </Board>
);

/* 15 — money coming INTO the region */
export const S15 = () => (
  <Board>
    <Africa x={120} y={230} start={0} scale={2.0} color={C.amberDim} width={4.5} opacity={0.8}>
      <Flow from={[-70, 30]} to={[180, 180]} start={20} dur={26} color={C.chalk} bow={0.2} width={7} />
    </Africa>
    <Chalk start={64} x={CX} y={1480} size={112} align="center" color={C.chalk}>
      MONEY COMING
    </Chalk>
    <Chalk start={92} x={CX} y={1610} size={132} align="center" color={C.amber}>
      IN
    </Chalk>
  </Board>
);

/* 16 — inside the region is different */
export const S16 = () => (
  <Board>
    <Africa x={120} y={215} start={0} scale={2.0} color={C.amberDim} width={4.5} opacity={0.7}>
      <Flow from={PLACE.lagos} to={PLACE.nairobi} start={6} dur={16} color={C.chalkDim} bow={0.3} width={4} />
      <Flow from={PLACE.southafrica} to={PLACE.malawi} start={14} dur={14} color={C.chalkDim} bow={-0.35} width={4} />
      <Flow from={PLACE.kenya} to={PLACE.angola} start={22} dur={16} color={C.chalkDim} bow={0.32} width={4} />
      <Flow from={PLACE.cameroon} to={PLACE.zimbabwe} start={30} dur={16} color={C.chalkDim} bow={-0.28} width={4} />
      <Flow from={PLACE.uganda} to={PLACE.ghana} start={38} dur={16} color={C.chalkDim} bow={0.34} width={4} />
      <Flow from={PLACE.zambia} to={PLACE.gambia} start={46} dur={18} color={C.chalkDim} bow={-0.3} width={4} />
    </Africa>
    <Spray start={96} x={CX} y={1480} size={116} align="center" rotate={-2} color={C.amber}>
      {"NA DIFFERENT\nMATTER"}
    </Spray>
  </Board>
);

/* 17 — SA to Malawi */
export const S17 = () => (
  <Board>
    <Africa x={120} y={215} start={0} scale={2.0} color={C.amberDim} width={4.5} opacity={0.65}>
      <Pin at={PLACE.southafrica} start={6} label="SOUTH AFRICA" color={C.chalk} labelDx={-16} labelDy={38} anchor="middle" fs={26} />
      <Pin at={PLACE.malawi} start={26} label="MALAWI" color={C.chalk} labelDx={22} labelDy={-14} fs={26} />
      <Flow from={PLACE.southafrica} to={PLACE.malawi} start={48} dur={20} color={C.amber} bow={-0.3} width={6} />
    </Africa>
    <Chalk start={86} x={CX} y={1520} size={66} align="center" color={C.chalkDim} font="hand">
      same neighbourhood
    </Chalk>
  </Board>
);

/* 18 — send 100, 68 lands */
export const S18 = () => {
  const f = useCurrentFrame();
  const p = Math.min(1, Math.max(0, (f - 14) / 40));
  const e = 1 - Math.pow(1 - p, 3);
  return (
    <Board>
      <Chalk start={2} x={200} y={520} size={130} color={C.chalk}>
        SEND
      </Chalk>
      <Chalk start={16} x={200} y={700} size={190} color={C.amber}>
        $100
      </Chalk>

      {/* travelling note */}
      <div style={{ position: "absolute", left: 120 + e * 520, top: 980 - e * 40 }}>
        <Banknotes x={0} y={0} start={0} count={1} scale={1.1} />
      </div>
      {/* falling dust along the way */}
      {Array.from({ length: 9 }).map((_, i) => (
        <Dust
          key={i}
          x={160 + i * 62}
          y={1060 + rnd("tr", i) * 30}
          start={16 + i * 4}
          seed={"trav" + i}
          n={5}
          color={C.amber}
          spread={30}
          size={5}
        />
      ))}

      <Chalk start={72} x={CX} y={1420} size={150} align="center" color={C.chalk}>
        68 LANDS
      </Chalk>
    </Board>
  );
};

/* 19 — 31% gone */
export const S19 = () => (
  <Board>
    <Chalk start={0} x={CX} y={520} size={110} align="center" color={C.chalkDim} dust={false}>
      $100 SENT
    </Chalk>
    <Chalk start={2} x={CX} y={740} size={140} align="center" color={C.chalk}>
      $68 ARRIVED
    </Chalk>
    <Spray start={40} x={CX} y={1180} size={280} align="center" rotate={-2}>
      31%
    </Spray>
    <Spray start={62} x={CX} y={1420} size={130} align="center" rotate={1}>
      GONE
    </Spray>
  </Board>
);

/* 20 — the rest? who knows */
export const S20 = () => (
  <Board>
    <Chalk start={2} x={CX} y={640} size={104} align="center" color={C.chalk}>
      THE REST?
    </Chalk>
    <Chalk start={30} x={CX} y={1080} size={380} align="center" color={C.red}>
      ?
    </Chalk>
    <Chalk start={64} x={CX} y={1480} size={72} align="center" color={C.chalkDim} font="hand">
      somewhere. who knows.
    </Chalk>
  </Board>
);

/* 21 — 47% */
export const S21 = () => (
  <Board>
    <Spray start={0} x={CX} y={900} size={360} align="center" rotate={-2}>
      47%
    </Spray>
  </Board>
);

/* 22 — half your money, next door */
export const S22 = () => (
  <Board>
    <Spray start={0} x={CX} y={420} size={190} align="center" rotate={-2}>
      47%
    </Spray>
    <Chalk start={4} x={CX} y={620} size={54} align="center" color={C.chalkDim} font="hand">
      Tanzania to Uganda, through a bank
    </Chalk>
    <Chalk start={20} x={CX} y={880} size={140} align="center" color={C.chalk}>
      {"HALF YOUR\nMONEY"}
    </Chalk>
    <Chalk start={62} x={CX} y={1170} size={72} align="center" color={C.chalkDim} font="hand">
      to move it next door
    </Chalk>
    <Spray start={96} x={CX} y={1450} size={112} align="center" rotate={-3} color={C.amber}>
      WETIN BE THIS
    </Spray>
  </Board>
);

/* 23 — the bit that got me */
export const S23 = () => (
  <Board>
    <Chalk start={2} x={CX} y={860} size={80} align="center" color={C.chalkDim} font="hand">
      here's the bit
    </Chalk>
    <Chalk start={22} x={CX} y={1030} size={140} align="center" color={C.chalk}>
      THAT GOT ME
    </Chalk>
    <Rule x={210} y={1130} w={660} start={58} color={C.amber} thick={9} />
  </Board>
);

/* 24 — Lagos to Nairobi doesn't go Lagos to Nairobi */
export const S24 = () => (
  <Board>
    <Africa x={120} y={215} start={0} scale={2.0} color={C.amberDim} width={4.5} opacity={0.65}>
      <Pin at={PLACE.lagos} start={4} label="LAGOS" color={C.chalk} labelDx={-10} labelDy={40} anchor="middle" fs={26} />
      <Pin at={PLACE.nairobi} start={16} label="NAIROBI" color={C.chalk} labelDx={20} labelDy={-16} fs={26} />
      <Flow from={PLACE.lagos} to={[225, 262]} start={40} dur={16} color={C.chalkDim} bow={0.05} width={6} />
    </Africa>
    <Svg x={0} y={0}>
      <Draw d="M 560 900 L 700 1040 M 700 900 L 560 1040" start={78} dur={9} color={C.red} width={13} len={220} />
    </Svg>
    <Chalk start={96} x={CX} y={1500} size={80} align="center" color={C.chalk}>
      NOT THIS WAY
    </Chalk>
  </Board>
);

/* 25 — via London / New York */
export const S25 = () => (
  <Board>
    <Chalk start={2} x={CX} y={330} size={130} align="center" color={C.chalk}>
      LONDON
    </Chalk>
    <Chalk start={26} x={CX} y={470} size={70} align="center" color={C.chalkDim} font="hand">
      or New York
    </Chalk>
    <Svg x={0} y={0}>
      <Draw
        d="M 190 1290 Q 540 560 890 1290"
        start={40}
        dur={40}
        color={C.amber}
        width={8}
        len={1500}
      />
    </Svg>
    <Chalk start={100} x={190} y={1400} size={64} align="center" color={C.chalk}>
      LAGOS
    </Chalk>
    <Chalk start={114} x={890} y={1400} size={64} align="center" color={C.chalk}>
      NAIROBI
    </Chalk>
  </Board>
);

/* 26 — naira to dollars to shillings */
export const S26 = () => (
  <Board>
    <Chalk start={2} x={CX} y={480} size={128} align="center" color={C.amber}>
      NAIRA
    </Chalk>
    <Arrow x={500} y={620} start={22} len={130} angle={90} color={C.chalkDim} width={7} dur={8} />
    <Chalk start={38} x={CX} y={820} size={140} align="center" color={C.chalk}>
      DOLLARS
    </Chalk>
    <Chalk start={58} x={CX} y={940} size={52} align="center" color={C.chalkDim} font="hand">
      sitting for days
    </Chalk>
    <Arrow x={500} y={1080} start={70} len={130} angle={90} color={C.chalkDim} width={7} dur={8} />
    <Chalk start={86} x={CX} y={1280} size={128} align="center" color={C.amber}>
      SHILLINGS
    </Chalk>
  </Board>
);

/* 27 — 2 conversions, 3-7 days */
export const S27 = () => (
  <Board>
    <Chalk start={2} x={CX} y={720} size={230} align="center" color={C.chalk}>
      2
    </Chalk>
    <Chalk start={16} x={CX} y={900} size={82} align="center" color={C.chalkDim}>
      CONVERSIONS
    </Chalk>
    <Chalk start={44} x={CX} y={1180} size={230} align="center" color={C.amber}>
      3–7
    </Chalk>
    <Chalk start={62} x={CX} y={1360} size={82} align="center" color={C.chalkDim}>
      DAYS
    </Chalk>
  </Board>
);

/* 28 — everybody takes a cut */
export const S28 = () => (
  <Board>
    <Svg x={0} y={0}>
      <Draw d="M 60 1020 L 1020 1020" start={2} dur={20} color={C.amber} width={12} len={1000} />
    </Svg>
    {[0, 1, 2, 3].map((i) => {
      const x = 200 + i * 210;
      return (
        <React.Fragment key={i}>
          <Svg x={0} y={0}>
            <Draw
              d={`M ${x} 800 L ${x} 990`}
              start={26 + i * 12}
              dur={7}
              color={C.chalkDim}
              width={6}
              len={200}
            />
            <Draw
              d={`M ${x - 26} 960 L ${x} 995 L ${x + 26} 960`}
              start={31 + i * 12}
              dur={6}
              color={C.chalkDim}
              width={6}
              len={90}
            />
          </Svg>
          <Chalk start={38 + i * 12} x={x} y={730} size={70} align="center" color={C.red}>
            $
          </Chalk>
          <Dust x={x} y={1010} start={34 + i * 12} seed={"cut" + i} n={7} color={C.amber} spread={38} size={5} />
        </React.Fragment>
      );
    })}
    <Chalk start={82} x={CX} y={1300} size={80} align="center" color={C.chalk}>
      EVERYBODY TAKES
    </Chalk>
    <Chalk start={104} x={CX} y={1420} size={96} align="center" color={C.amber}>
      A SMALL CUT
    </Chalk>
  </Board>
);

/* 29 — correspondent banking */
export const S29 = () => {
  const f = useCurrentFrame();
  const stamp = f < 18 ? 1 + Math.max(0, (18 - f) / 18) * 0.9 : 1;
  return (
    <Board>
      <Chalk start={2} x={CX} y={640} size={64} align="center" color={C.chalkDim} font="hand">
        this whole setup has a name
      </Chalk>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${stamp})`, transformOrigin: "50% 58%" }}>
        <Chalk start={20} x={CX} y={1050} size={104} align="center" color={C.chalk}>
          {"CORRESPONDENT\nBANKING"}
        </Chalk>
      </div>
      <Svg x={0} y={0}>
        <Draw d="M 150 830 L 930 826 L 930 1250 L 150 1254 Z" start={22} dur={22} color={C.amber} width={7} len={2600} />
      </Svg>
    </Board>
  );
};

/* 30 — not designed for Africa to Africa */
export const S30 = () => (
  <Board>
    <Chalk start={2} x={230} y={760} size={90} align="center" color={C.chalk}>
      AFRICA
    </Chalk>
    <Chalk start={16} x={850} y={760} size={90} align="center" color={C.chalk}>
      AFRICA
    </Chalk>
    <Svg x={0} y={0}>
      <Draw d="M 380 760 L 700 760" start={30} dur={10} color={C.chalkDim} width={7} len={330} />
      <Draw d="M 470 690 L 610 830 M 610 690 L 470 830" start={44} dur={10} color={C.red} width={14} len={220} />
    </Svg>
    <Chalk start={60} x={CX} y={1180} size={92} align="center" color={C.red}>
      {"NEVER DESIGNED\nFOR THIS"}
    </Chalk>
  </Board>
);

/* 31 — nobody sat down */
export const S31 = () => (
  <Board>
    <Svg x={0} y={0}>
      <Draw d="M 210 900 L 870 900 L 800 1010 L 280 1010 Z" start={4} dur={24} color={C.amberDim} width={6} len={1900} />
      <Draw d="M 300 1010 L 300 1180 M 780 1010 L 780 1180" start={26} dur={10} color={C.amberDim} width={6} len={190} />
    </Svg>
    {[0, 1, 2].map((i) => (
      <Svg key={i} x={0} y={0}>
        <Draw
          d={`M ${300 + i * 200} 760 L ${300 + i * 200} 890 M ${260 + i * 200} 890 L ${
            340 + i * 200
          } 890`}
          start={36 + i * 6}
          dur={9}
          color={C.amberDim}
          width={5}
          len={220}
        />
      </Svg>
    ))}
    <Chalk start={66} x={CX} y={1360} size={92} align="center" color={C.chalk}>
      NOBODY SAT HERE
    </Chalk>
    <Chalk start={96} x={CX} y={1520} size={60} align="center" color={C.chalkDim} font="hand">
      no one designed Africa-to-Africa transfers
    </Chalk>
  </Board>
);

/* 32 — the system just happened, through London/NY */
export const S32 = () => (
  <Board>
    <Bank x={410} y={520} start={2} scale={1.0} color={C.amber} />
    <Chalk start={40} x={CX} y={820} size={86} align="center" color={C.amber}>
      THE BIG BANKS
    </Chalk>
    <Chalk start={78} x={280} y={1180} size={92} align="center" color={C.chalk}>
      LONDON
    </Chalk>
    <Chalk start={106} x={800} y={1180} size={92} align="center" color={C.chalk}>
      NEW YORK
    </Chalk>
    <Chalk start={148} x={CX} y={1480} size={68} align="center" color={C.chalkDim} font="hand">
      because that's where they were
    </Chalk>
  </Board>
);

/* 33 — worse, not better, worse */
export const S33 = () => (
  <Board>
    <Chalk start={2} x={CX} y={620} size={160} align="center" color={C.chalk}>
      WORSE
    </Chalk>
    <Chalk start={30} x={CX} y={880} size={120} align="center" color={C.chalkDim}>
      NOT BETTER
    </Chalk>
    <Spray start={62} x={CX} y={1220} size={220} align="center" rotate={-2}>
      WORSE
    </Spray>
  </Board>
);

/* 34 — Barclays walked away */
export const S34 = () => {
  const f = useCurrentFrame();
  const wipe = Math.min(1, Math.max(0, (f - 62) / 18));
  return (
    <Board>
      <Svg x={0} y={0}>
        <Draw d="M 140 700 L 940 690 L 940 980 L 140 990 Z" start={2} dur={22} color={C.amberDim} width={7} len={2300} />
      </Svg>
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${wipe * 100}% 0 0)` }}>
        <Chalk start={20} x={CX} y={840} size={120} align="center" color={C.chalk}>
          BARCLAYS
        </Chalk>
      </div>
      {wipe > 0 && wipe < 1 && (
        <Dust x={1000 - wipe * 880} y={840} start={62} seed="wipe" n={10} color={C.chalk} spread={60} size={6} />
      )}
      <Chalk start={44} x={CX} y={1220} size={150} align="center" color={C.amber}>
        2022
      </Chalk>
      <Chalk start={86} x={CX} y={1400} size={68} align="center" color={C.chalkDim} font="hand">
        walked away completely
      </Chalk>
    </Board>
  );
};

/* 35 — Standard Chartered */
export const S35 = () => (
  <Board>
    <Svg x={0} y={0}>
      <Draw d="M 110 620 L 970 610 L 970 900 L 110 910 Z" start={2} dur={22} color={C.amberDim} width={7} len={2400} />
    </Svg>
    <Chalk start={16} x={CX} y={710} size={78} align="center" color={C.chalk}>
      STANDARD
    </Chalk>
    <Chalk start={40} x={CX} y={820} size={78} align="center" color={C.chalk}>
      CHARTERED
    </Chalk>
    <Chalk start={80} x={CX} y={1150} size={80} align="center" color={C.amber}>
      SELLING OFF
    </Chalk>
    <Chalk start={106} x={CX} y={1290} size={62} align="center" color={C.chalkDim} font="hand">
      one country at a time
    </Chalk>
  </Board>
);

/* 36 — five countries */
export const S36 = () => {
  const names = ["ANGOLA", "CAMEROON", "GAMBIA", "SIERRA LEONE", "ZIMBABWE"];
  return (
    <Board>
      {names.map((n, i) => {
        const st = 4 + i * 30;
        return (
          <React.Fragment key={n}>
            <Chalk start={st} x={CX} y={480 + i * 230} size={92} align="center" color={C.chalk}>
              {n}
            </Chalk>
            <Strike
              x={CX - n.length * 26}
              y={480 + i * 230}
              w={n.length * 52}
              start={st + 14}
              color={C.red}
              thick={10}
              angle={-2}
            />
          </React.Fragment>
        );
      })}
    </Board>
  );
};

/* 37 — Botswana, this year */
export const S37 = () => (
  <Board>
    <Chalk start={4} x={CX} y={820} size={160} align="center" color={C.chalk}>
      BOTSWANA
    </Chalk>
    <Strike x={200} y={830} w={680} start={40} color={C.red} thick={16} angle={-2} />
    <Spray start={56} x={CX} y={1180} size={130} align="center" rotate={-1}>
      THIS YEAR
    </Spray>
  </Board>
);

/* 38 — de-risking */
export const S38 = () => (
  <Board>
    <Chalk start={2} x={CX} y={480} size={62} align="center" color={C.chalkDim} font="hand">
      they have a word for it
    </Chalk>
    <Chalk start={22} x={CX} y={720} size={144} align="center" color={C.chalk}>
      DE-RISKING
    </Chalk>
    <Rule x={180} y={830} w={720} start={70} color={C.chalk} thick={8} />
    <Chalk start={92} x={CX} y={1060} size={62} align="center" color={C.chalkDim} font="hand">
      which in plain English means
    </Chalk>
    <Chalk start={122} x={CX} y={1290} size={116} align="center" color={C.amber}>
      FEWER ROADS
    </Chalk>
    <Chalk start={162} x={CX} y={1470} size={104} align="center" color={C.red}>
      {"AND CHOKEPOINTS\nON THE REST"}
    </Chalk>
  </Board>
);

/* 39 — roads erased */
export const S39 = () => {
  const f = useCurrentFrame();
  return (
    <Board>
      {[0, 1, 2, 3, 4].map((i) => {
        const y = 620 + i * 130;
        const gone = i !== 2 && f > 26 + i * 8;
        const fade = gone ? Math.max(0, 1 - (f - (26 + i * 8)) / 12) : 1;
        return (
          <Svg key={i} x={0} y={0} opacity={fade}>
            <Draw
              d={`M 90 ${y} L 990 ${y - 6}`}
              start={2 + i * 4}
              dur={12}
              color={i === 2 ? C.amber : C.chalkDim}
              width={i === 2 ? 11 : 7}
              len={950}
            />
          </Svg>
        );
      })}
      <Gate x={280} y={800} start={78} color={C.red} h={110} />
      <Gate x={600} y={800} start={90} color={C.red} h={110} />
      <Chalk start={104} x={CX} y={1350} size={104} align="center" color={C.red}>
        ONE ROAD LEFT
      </Chalk>
    </Board>
  );
};

/* 40 — fewer people */
export const S40 = () => {
  const f = useCurrentFrame();
  return (
    <Board>
      {Array.from({ length: 7 }).map((_, i) => {
        const goesAway = i > 1;
        const fade = goesAway ? Math.max(0, 1 - (f - (6 + i * 4)) / 10) : 1;
        return (
          <Person
            key={i}
            x={90 + i * 132}
            y={800}
            start={0}
            scale={1.5}
            color={C.chalkDim}
            opacity={fade}
          />
        );
      })}
      <Chalk start={30} x={CX} y={1220} size={104} align="center" color={C.chalk}>
        FEWER PLAYERS
      </Chalk>
    </Board>
  );
};

/* 41 — whoever's left names the price */
export const S41 = () => (
  <Board>
    <Person x={460} y={620} start={2} scale={2.0} color={C.amber} />
    <Chalk start={30} x={CX} y={1120} size={92} align="center" color={C.chalk}>
      WHOEVER'S LEFT
    </Chalk>
    <Spray start={62} x={CX} y={1380} size={140} align="center" rotate={-2} color={C.amber}>
      {"NAMES\nTHE PRICE"}
    </Spray>
  </Board>
);

/* 42 — the number that made me certain */
export const S42 = () => (
  <Board>
    <Chalk start={2} x={CX} y={700} size={66} align="center" color={C.chalkDim} font="hand">
      the number that made me certain
    </Chalk>
    <Chalk start={50} x={CX} y={1000} size={150} align="center" color={C.chalk}>
      {"THIS IS"}
    </Chalk>
    <Spray start={92} x={CX} y={1260} size={172} align="center" rotate={-2} color={C.amber}>
      A CHOICE
    </Spray>
  </Board>
);

/* 43 — M-Pesa */
export const S43 = () => (
  <Board>
    <Chalk start={2} x={CX} y={960} size={230} align="center" color={C.green}>
      M-PESA
    </Chalk>
    <Rule x={230} y={1110} w={620} start={34} color={C.green} thick={9} />
  </Board>
);

/* 44 — half of East Africa */
export const S44 = () => (
  <Board>
    <Africa x={120} y={215} start={0} scale={2.0} color={C.amberDim} width={4.5} opacity={0.6}>
      <Pin at={PLACE.kenya} start={4} r={11} color={C.green} />
      <Pin at={PLACE.tanzania} start={12} r={11} color={C.green} />
      <Pin at={PLACE.uganda} start={20} r={11} color={C.green} />
      <Pin at={PLACE.malawi} start={28} r={9} color={C.green} />
    </Africa>
    <Chalk start={48} x={CX} y={1440} size={92} align="center" color={C.chalk}>
      {"HALF OF"}
    </Chalk>
    <Chalk start={70} x={CX} y={1570} size={110} align="center" color={C.green}>
      EAST AFRICA
    </Chalk>
  </Board>
);

/* 45 — Nairobi to Tanzania $200 */
export const S45 = () => (
  <Board>
    <Africa x={120} y={215} start={0} scale={2.0} color={C.amberDim} width={4.5} opacity={0.6}>
      <Pin at={PLACE.kenya} start={4} label="NAIROBI" color={C.chalk} labelDx={20} labelDy={-16} fs={26} />
      <Pin at={PLACE.tanzania} start={16} label="TANZANIA" color={C.chalk} labelDx={22} labelDy={34} fs={26} />
      <Flow from={PLACE.kenya} to={PLACE.tanzania} start={40} dur={22} color={C.green} bow={0.28} width={7} />
    </Africa>
    <Chalk start={78} x={CX} y={1480} size={150} align="center" color={C.chalk}>
      $200
    </Chalk>
  </Board>
);

/* 46 — 1.94% */
export const S46 = () => (
  <Board>
    <Chalk start={2} x={CX} y={780} size={300} align="center" color={C.green}>
      1.94%
    </Chalk>
    <Rule x={200} y={960} w={680} start={40} color={C.green} thick={10} />
    <Chalk start={78} x={CX} y={1240} size={104} align="center" color={C.chalk}>
      HONESTLY
    </Chalk>
    <Chalk start={104} x={CX} y={1390} size={140} align="center" color={C.green}>
      BRILLIANT
    </Chalk>
  </Board>
);

/* 47 — below the UN target */
export const S47 = () => (
  <Board>
    <Chalk start={2} x={200} y={720} size={92} color={C.chalkDim}>
      UN TARGET
    </Chalk>
    <Chalk start={26} x={760} y={720} size={104} color={C.chalk}>
      3%
    </Chalk>
    <Chalk start={44} x={200} y={980} size={92} color={C.green}>
      M-PESA
    </Chalk>
    <Chalk start={66} x={730} y={980} size={104} color={C.green}>
      1.94%
    </Chalk>
    <Svg x={0} y={0}>
      <Draw d="M 660 1200 L 740 1280 L 900 1120" start={94} dur={12} color={C.green} width={16} len={340} />
    </Svg>
    <Chalk start={112} x={200} y={1230} size={70} color={C.chalkDim} font="hand">
      what good looks like
    </Chalk>
  </Board>
);

/* 48 — same app, same border, same $200 */
export const S48 = () => (
  <Board>
    <Chalk start={2} x={CX} y={620} size={120} align="center" color={C.chalk}>
      SAME APP
    </Chalk>
    <Chalk start={34} x={CX} y={900} size={120} align="center" color={C.chalk}>
      SAME BORDER
    </Chalk>
    <Chalk start={70} x={CX} y={1180} size={120} align="center" color={C.chalk}>
      SAME $200
    </Chalk>
  </Board>
);

/* 49 — flip: Dar es Salaam */
export const S49 = () => {
  const f = useCurrentFrame();
  const flip = Math.min(1, Math.max(0, (f - 10) / 22));
  const rot = flip * 180;
  return (
    <Board>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `rotateY(${rot}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {flip < 0.5 ? (
          <Chalk start={0} x={CX} y={900} size={104} align="center" color={C.chalkDim} dust={false}>
            {"NAIROBI\n↓\nTANZANIA"}
          </Chalk>
        ) : (
          <div style={{ transform: "rotateY(180deg)" }}>
            <Chalk start={0} x={CX} y={900} size={96} align="center" color={C.amber} dust={false}>
              {"DAR ES SALAAM\n↓\nKENYA"}
            </Chalk>
          </div>
        )}
      </div>
      <Chalk start={54} x={CX} y={1420} size={92} align="center" color={C.chalk}>
        THE OTHER WAY
      </Chalk>
    </Board>
  );
};

/* 50 — Tanzania to Kenya, same company */
export const S50 = () => (
  <Board>
    <Africa x={120} y={215} start={0} scale={2.0} color={C.amberDim} width={4.5} opacity={0.6}>
      <Pin at={PLACE.tanzania} start={2} label="TANZANIA" color={C.chalk} labelDx={22} labelDy={34} fs={26} />
      <Pin at={PLACE.kenya} start={10} label="KENYA" color={C.chalk} labelDx={20} labelDy={-16} fs={26} />
      <Flow from={PLACE.tanzania} to={PLACE.kenya} start={26} dur={20} color={C.red} bow={-0.28} width={7} />
    </Africa>
    <Chalk start={70} x={CX} y={1480} size={110} align="center" color={C.chalk}>
      SAME COMPANY
    </Chalk>
  </Board>
);

/* 51 — take a guess */
export const S51 = () => (
  <Board>
    <Chalk start={2} x={CX} y={860} size={380} align="center" color={C.chalk}>
      ?
    </Chalk>
    <Chalk start={40} x={CX} y={1280} size={110} align="center" color={C.amber}>
      TAKE A GUESS
    </Chalk>
  </Board>
);

/* 52 — 14% THE PAYLOAD */
export const S52 = () => {
  const f = useCurrentFrame();
  const shake = f < 14 ? Math.sin(f * 2.2) * (1 - f / 14) * 9 : 0;
  return (
    <Board>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px)` }}>
        <Spray start={0} x={CX} y={900} size={430} align="center" rotate={-2}>
          14%
        </Spray>
      </div>
    </Board>
  );
};

/* 53 — seven times the price */
export const S53 = () => (
  <Board>
    <Chalk start={2} x={200} y={620} size={110} color={C.green}>
      1.94%
    </Chalk>
    <Bar x={200} y={700} w={110} h={46} start={8} color={C.green} />
    <Chalk start={26} x={200} y={950} size={110} color={C.red}>
      14%
    </Chalk>
    <Bar x={200} y={1030} w={680} h={46} start={34} color={C.red} />
    <Spray start={66} x={CX} y={1370} size={230} align="center" rotate={-2}>
      7×
    </Spray>
  </Board>
);

/* 54 — 13 of those 14 points */
export const S54 = () => (
  <Board>
    <Chalk start={2} x={CX} y={440} size={92} align="center" color={C.chalk}>
      14 POINTS
    </Chalk>
    {/* the fee: tiny bar + label on its own row */}
    <Bar x={140} y={640} w={56} h={80} start={20} color={C.chalkDim} />
    <Chalk start={34} x={210} y={680} size={54} color={C.chalkDim} font="hand">
      1 = the fee
    </Chalk>
    {/* the rate: big bar + label on the next row */}
    <Bar x={140} y={840} w={780} h={80} start={44} color={C.amber} />
    <Chalk start={70} x={140} y={980} size={60} color={C.amber} font="hand">
      13 = the exchange rate
    </Chalk>
    <Spray start={104} x={CX} y={1240} size={130} align="center" rotate={-1}>
      NOT A FEE
    </Spray>
  </Board>
);

/* 55 — the rate is the markup */
export const S55 = () => (
  <Board>
    <Chalk start={0} x={CX} y={900} size={150} align="center" color={C.chalk}>
      {"THE RATE"}
    </Chalk>
    <Chalk start={16} x={CX} y={1090} size={112} align="center" color={C.red}>
      {"IS THE MARKUP"}
    </Chalk>
  </Board>
);

/* 56 — same wires, same company... */
export const S56 = () => (
  <Board>
    <Chalk start={2} x={CX} y={480} size={104} align="center" color={C.chalk}>
      SAME WIRES
    </Chalk>
    <Chalk start={34} x={CX} y={680} size={104} align="center" color={C.chalk}>
      SAME COMPANY
    </Chalk>
    <Chalk start={72} x={CX} y={880} size={104} align="center" color={C.chalk}>
      SAME DISTANCE
    </Chalk>
    <Chalk start={112} x={CX} y={1080} size={104} align="center" color={C.chalk}>
      SAME $200
    </Chalk>
    <Spray start={190} x={CX} y={1440} size={132} align="center" rotate={-2}>
      {"7× THE PRICE"}
    </Spray>
  </Board>
);

/* 57 — not distance, not tech, not risk */
export const S57 = () => {
  const items = ["DISTANCE", "TECHNOLOGY", "RISK"];
  return (
    <Board>
      {items.map((n, i) => {
        const st = 2 + i * 32;
        return (
          <React.Fragment key={n}>
            <Chalk start={st} x={CX} y={680 + i * 260} size={124} align="center" color={C.chalk}>
              {n}
            </Chalk>
            <Strike
              x={CX - n.length * 36}
              y={680 + i * 260}
              w={n.length * 72}
              start={st + 14}
              color={C.red}
              thick={14}
              angle={-3}
            />
          </React.Fragment>
        );
      })}
    </Board>
  );
};

/* 58 — corridor with a gate */
export const S58 = () => (
  <Board>
    <Svg x={0} y={0}>
      <Draw d="M 60 980 L 1020 970" start={2} dur={20} color={C.amber} width={13} len={1000} />
    </Svg>
    <Gate x={480} y={800} start={30} color={C.red} h={140} />
    <Chalk start={54} x={CX} y={1300} size={74} align="center" color={C.chalk}>
      {"WHAT A CORRIDOR COSTS"}
    </Chalk>
    <Chalk start={84} x={CX} y={1470} size={90} align="center" color={C.red}>
      {"WHEN NOBODY ELSE\nIS ALLOWED ON IT"}
    </Chalk>
  </Board>
);

/* 59 — the fix already exists */
export const S59 = () => (
  <Board>
    <Chalk start={2} x={CX} y={780} size={70} align="center" color={C.chalkDim} font="hand">
      and here's the mad thing
    </Chalk>
    <Chalk start={30} x={CX} y={1010} size={150} align="center" color={C.green}>
      {"THE FIX"}
    </Chalk>
    <Chalk start={60} x={CX} y={1200} size={104} align="center" color={C.chalk}>
      {"ALREADY EXISTS"}
    </Chalk>
  </Board>
);

/* 60 — February, Nigeria + Ghana */
export const S60 = () => (
  <Board>
    <Chalk start={2} x={CX} y={520} size={130} align="center" color={C.chalk}>
      FEBRUARY
    </Chalk>
    <Chalk start={38} x={280} y={980} size={110} align="center" color={C.amber}>
      NIGERIA
    </Chalk>
    <Chalk start={62} x={800} y={980} size={110} align="center" color={C.amber}>
      GHANA
    </Chalk>
    <Svg x={0} y={0}>
      <Draw d="M 400 980 L 680 980" start={84} dur={12} color={C.green} width={11} len={300} />
    </Svg>
    <Chalk start={100} x={CX} y={1340} size={100} align="center" color={C.green}>
      SWITCHED IT ON
    </Chalk>
  </Board>
);

/* 61 — naira straight to cedi */
export const S61 = () => (
  <Board>
    <Chalk start={2} x={230} y={700} size={120} align="center" color={C.amber}>
      NAIRA
    </Chalk>
    <Arrow x={330} y={660} start={26} len={330} angle={0} color={C.green} width={11} dur={16} />
    <Chalk start={54} x={850} y={700} size={120} align="center" color={C.amber}>
      CEDI
    </Chalk>

    <Chalk start={92} x={CX} y={1060} size={110} align="center" color={C.chalkDim}>
      NO DOLLAR
    </Chalk>
    <Chalk start={124} x={CX} y={1240} size={110} align="center" color={C.chalkDim}>
      NO LONDON
    </Chalk>
    <Spray start={162} x={CX} y={1480} size={138} align="center" rotate={-2} color={C.green}>
      JUST DIRECT
    </Spray>
  </Board>
);

/* 62 — Kenya joined, it's live */
export const S62 = () => (
  <Board>
    <Chalk start={2} x={CX} y={620} size={114} align="center" color={C.amber}>
      KENYA JOINED
    </Chalk>
    <Chalk start={40} x={CX} y={780} size={62} align="center" color={C.chalkDim} font="hand">
      the same month
    </Chalk>
    <Chalk start={72} x={CX} y={1120} size={240} align="center" color={C.green}>
      LIVE
    </Chalk>
    <Rule x={280} y={1270} w={520} start={106} color={C.green} thick={10} />
    <Chalk start={124} x={CX} y={1440} size={92} align="center" color={C.chalk}>
      RIGHT NOW
    </Chalk>
  </Board>
);

/* 63 — $56 billion */
export const S63 = () => (
  <Board>
    <Chalk start={2} x={CX} y={780} size={260} align="center" color={C.amber}>
      $56
    </Chalk>
    <Chalk start={26} x={CX} y={990} size={160} align="center" color={C.amber}>
      BILLION
    </Chalk>
    <Chalk start={58} x={CX} y={1160} size={66} align="center" color={C.chalkDim} font="hand">
      every year
    </Chalk>
    <Chalk start={110} x={CX} y={1420} size={78} align="center" color={C.chalk}>
      {"FROM PEOPLE\nWORKING ABROAD"}
    </Chalk>
  </Board>
);

/* 64 — school fees */
export const S64 = () => (
  <Board>
    <School x={430} y={620} start={2} scale={1.3} color={C.amber} />
    <Chalk start={44} x={CX} y={1180} size={130} align="center" color={C.chalk}>
      SCHOOL FEES
    </Chalk>
  </Board>
);

/* 65 — rent, BP meds */
export const S65 = () => (
  <Board>
    <House x={130} y={560} start={2} scale={1.15} color={C.amber} />
    <Chalk start={30} x={235} y={830} size={92} align="center" color={C.chalk}>
      RENT
    </Chalk>
    <Pills x={700} y={540} start={34} scale={1.15} color={C.amber} />
    <Chalk start={70} x={780} y={830} size={78} align="center" color={C.chalk}>
      {"BP MEDS"}
    </Chalk>
    <Chalk start={92} x={CX} y={1300} size={56} align="center" color={C.chalkDim} font="hand">
      every percentage point is somebody's
    </Chalk>
  </Board>
);

/* 66 — the system isn't broken */
export const S66 = () => (
  <Board>
    <Chalk start={2} x={CX} y={860} size={140} align="center" color={C.chalk}>
      {"THE SYSTEM"}
    </Chalk>
    <Chalk start={30} x={CX} y={1060} size={118} align="center" color={C.chalk}>
      {"ISN'T BROKEN"}
    </Chalk>
    <Rule x={180} y={1170} w={720} start={70} color={C.amber} thick={10} />
  </Board>
);

/* 67 — it already does */
export const S67 = () => (
  <Board>
    <Chalk start={2} x={CX} y={800} size={80} align="center" color={C.chalk}>
      {"IT MOVES YOUR MONEY"}
    </Chalk>
    <Chalk start={30} x={CX} y={980} size={150} align="center" color={C.green}>
      CHEAPLY
    </Chalk>
    <Chalk start={70} x={CX} y={1250} size={98} align="center" color={C.chalk}>
      IT ALREADY DOES
    </Chalk>
  </Board>
);

/* 68 — just in one direction */
export const S68 = () => (
  <Board>
    <Spray start={0} x={CX} y={880} size={128} align="center" rotate={-2} color={C.amber}>
      {"JUST IN ONE\nDIRECTION"}
    </Spray>
    <Arrow x={330} y={1240} start={26} len={420} angle={0} color={C.amber} width={14} dur={16} />
  </Board>
);

/* 69 — HOW E BE */
export const S69 = () => (
  <Board>
    <Chalk start={2} x={CX} y={880} size={176} align="center" color={C.amber}>
      HOW E BE
    </Chalk>
    <Rule x={210} y={1010} w={660} start={38} color={C.chalk} thick={9} />
    <Chalk start={54} x={CX} y={1170} size={62} align="center" color={C.chalkDim} font="hand">
      how e take be — and who gain
    </Chalk>
  </Board>
);

/* ============================================================
   TIMELINE  (seconds, from the actual VO)
   ============================================================ */
type Cue = { c: React.FC; at: number; to: number };

export const CUES: Cue[] = [
  { c: S01, at: 0.0, to: 6.3 },
  { c: S02, at: 6.3, to: 11.3 },
  { c: S03, at: 11.3, to: 14.3 },
  { c: S04, at: 14.3, to: 16.0 },
  { c: S05, at: 16.0, to: 22.4 },
  { c: S06, at: 22.4, to: 25.3 },
  { c: S07, at: 25.3, to: 30.4 },
  { c: S08, at: 30.4, to: 32.3 },
  { c: S09, at: 32.3, to: 35.1 },
  { c: S10, at: 35.1, to: 41.9 },
  { c: S11, at: 41.9, to: 44.3 },
  { c: S12, at: 44.3, to: 47.0 },
  { c: S13, at: 47.0, to: 53.2 },
  { c: S14, at: 53.2, to: 58.05 },
  { c: S15, at: 58.05, to: 63.45 },
  { c: S16, at: 63.45, to: 70.05 },
  { c: S17, at: 70.05, to: 75.4 },
  { c: S18, at: 75.4, to: 79.75 },
  { c: S19, at: 79.75, to: 84.35 },
  { c: S20, at: 84.35, to: 88.85 },
  { c: S21, at: 88.85, to: 90.45 },
  { c: S22, at: 90.45, to: 96.0 },
  { c: S23, at: 96.0, to: 99.35 },
  { c: S24, at: 99.35, to: 104.75 },
  { c: S25, at: 104.75, to: 109.7 },
  { c: S26, at: 109.7, to: 114.5 },
  { c: S27, at: 114.5, to: 117.75 },
  { c: S28, at: 117.75, to: 122.05 },
  { c: S29, at: 122.05, to: 128.15 },
  { c: S30, at: 128.15, to: 131.85 },
  { c: S31, at: 131.85, to: 137.0 },
  { c: S32, at: 137.0, to: 146.3 },
  { c: S33, at: 146.3, to: 151.0 },
  { c: S34, at: 151.0, to: 156.75 },
  { c: S35, at: 156.75, to: 162.3 },
  { c: S36, at: 162.3, to: 169.05 },
  { c: S37, at: 169.05, to: 174.7 },
  { c: S38, at: 174.7, to: 182.55 },
  { c: S39, at: 182.55, to: 187.05 },
  { c: S40, at: 187.05, to: 189.0 },
  { c: S41, at: 189.0, to: 193.85 },
  { c: S42, at: 193.85, to: 200.2 },
  { c: S43, at: 200.2, to: 202.75 },
  { c: S44, at: 202.75, to: 206.9 },
  { c: S45, at: 206.9, to: 212.2 },
  { c: S46, at: 212.2, to: 220.25 },
  { c: S47, at: 220.25, to: 225.5 },
  { c: S48, at: 225.5, to: 230.25 },
  { c: S49, at: 230.25, to: 234.6 },
  { c: S50, at: 234.6, to: 238.85 },
  { c: S51, at: 238.85, to: 243.2 },
  { c: S52, at: 243.2, to: 247.6 },
  { c: S53, at: 247.6, to: 253.0 },
  { c: S54, at: 253.0, to: 259.2 },
  { c: S55, at: 259.2, to: 261.9 },
  { c: S56, at: 261.9, to: 271.5 },
  { c: S57, at: 271.5, to: 275.45 },
  { c: S58, at: 275.45, to: 280.0 },
  { c: S59, at: 280.0, to: 284.7 },
  { c: S60, at: 284.7, to: 289.1 },
  { c: S61, at: 289.1, to: 297.45 },
  { c: S62, at: 297.45, to: 303.7 },
  { c: S63, at: 303.7, to: 310.75 },
  { c: S64, at: 310.75, to: 314.85 },
  { c: S65, at: 314.85, to: 318.55 },
  { c: S66, at: 318.55, to: 321.8 },
  { c: S67, at: 321.8, to: 326.2 },
  { c: S68, at: 326.2, to: 328.85 },
  { c: S69, at: 328.85, to: 333.0 },
];
