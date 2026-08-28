import React from "react";
import { useCurrentFrame } from "remotion";
import { C, Draw, Svg, rnd } from "./kit";

/* ============================================================
   BANKNOTE BUNDLE  (single) — 3/4 view, ~250x60 local
   ============================================================ */
/* one cash bundle, local box 250 x 108 */
const bundlePaths = (top: boolean) => {
  const p: string[] = [];
  if (top) {
    // visible top note face
    p.push("M 0 46 L 46 12 L 246 12 L 200 46 Z");
    // oval seal on the note
    p.push("M 158 24 a 20 10 0 1 0 0.1 0");
  }
  // front edge of the stack
  p.push("M 0 46 L 200 46 L 200 100 L 0 100 Z");
  // right edge
  p.push("M 200 46 L 246 12 L 246 66 L 200 100");
  // individual note lines on the front edge
  p.push("M 2 60 L 198 60 M 2 73 L 198 73 M 2 86 L 198 86");
  // paper strap
  p.push(
    top
      ? "M 74 46 L 74 100 M 106 46 L 106 100 M 74 46 L 120 12 M 106 46 L 152 12"
      : "M 74 46 L 74 100 M 106 46 L 106 100"
  );
  return p;
};

export const Banknotes: React.FC<{
  x: number;
  y: number;
  start: number;
  scale?: number;
  count?: number;
  color?: string;
}> = ({ x, y, start, scale = 1, count = 3, color = C.amber }) => {
  const H0 = 60; // vertical separation between bundles
  return (
    <Svg
      x={x}
      y={y}
      w={270 * scale}
      h={(120 + (count - 1) * H0) * scale}
      vb={`0 0 270 ${120 + (count - 1) * H0}`}
    >
      {Array.from({ length: count }).map((_, i) => {
        // i = 0 is the bottom bundle, drawn first
        const isTop = i === count - 1;
        const yy = (count - 1 - i) * H0;
        const off = i % 2 === 0 ? 0 : 9;
        return (
          <g key={i} transform={`translate(${off}, ${yy})`}>
            {bundlePaths(isTop).map((d, j) => (
              <Draw
                key={j}
                d={d}
                start={start + i * 7 + j * 3}
                dur={12}
                color={color}
                width={5}
                len={950}
              />
            ))}
          </g>
        );
      })}
    </Svg>
  );
};

/* ============================================================
   RECEIPT — long slip with torn bottom
   ============================================================ */
export const Receipt: React.FC<{
  x: number;
  y: number;
  start: number;
  scale?: number;
  lines?: number;
  color?: string;
  showTotal?: boolean;
}> = ({ x, y, start, scale = 1, lines = 6, color = C.chalk, showTotal = true }) => {
  const w = 300,
    h = 420;
  const zig = (() => {
    let d = `M 20 ${h - 40}`;
    for (let i = 0; i < 10; i++) {
      d += ` L ${20 + (i + 0.5) * ((w - 40) / 10)} ${h - 40 + (i % 2 ? -16 : 16)}`;
    }
    d += ` L ${w - 20} ${h - 40}`;
    return d;
  })();
  return (
    <Svg x={x} y={y} w={w * scale} h={h * scale} vb={`0 0 ${w} ${h}`}>
      {/* body */}
      <Draw
        d={`M 20 24 L ${w - 20} 18 L ${w - 20} ${h - 40} M 20 24 L 20 ${h - 40}`}
        start={start}
        dur={16}
        color={color}
        width={5}
        len={1400}
      />
      {/* torn bottom */}
      <Draw d={zig} start={start + 10} dur={12} color={color} width={5} len={700} />
      {/* header scribble */}
      <Draw
        d={`M 50 62 q 16 -12 30 0 q 16 12 30 0 q 16 -12 30 0`}
        start={start + 12}
        dur={8}
        color={color}
        width={4}
        len={220}
      />
      <Draw
        d={`M 160 58 L ${w - 46} 54`}
        start={start + 14}
        dur={6}
        color={color}
        width={4}
        len={160}
      />
      {/* item lines */}
      {Array.from({ length: lines }).map((_, i) => {
        const yy = 108 + i * 34;
        const lw = 92 + rnd("rl", i) * 60;
        return (
          <g key={i}>
            <Draw
              d={`M 48 ${yy} L ${48 + lw} ${yy - 1}`}
              start={start + 16 + i * 3}
              dur={5}
              color={color}
              width={4}
              len={200}
            />
            <Draw
              d={`M ${w - 108} ${yy} L ${w - 48} ${yy - 1}`}
              start={start + 17 + i * 3}
              dur={5}
              color={color}
              width={4}
              len={120}
            />
          </g>
        );
      })}
      {/* total rule */}
      {showTotal && (
        <>
          <Draw
            d={`M 44 ${108 + lines * 34 + 6} L ${w - 44} ${108 + lines * 34 + 2}`}
            start={start + 16 + lines * 3}
            dur={6}
            color={color}
            width={4}
            len={240}
          />
        </>
      )}
    </Svg>
  );
};

/* ============================================================
   PHONE
   ============================================================ */
export const Phone: React.FC<{
  x: number;
  y: number;
  start: number;
  scale?: number;
  color?: string;
}> = ({ x, y, start, scale = 1, color = C.amber }) => {
  const w = 300,
    h = 560;
  return (
    <Svg x={x} y={y} w={w * scale} h={h * scale} vb={`0 0 ${w} ${h}`}>
      <Draw
        d={`M 46 26 q -22 0 -22 24 L 24 ${h - 50} q 0 24 22 24 L ${w - 46} ${h - 2} q 22 0 22 -24 L ${
          w - 24
        } 50 q 0 -24 -22 -24 Z`}
        start={start}
        dur={22}
        color={color}
        width={6}
        len={1900}
      />
      {/* screen inset */}
      <Draw
        d={`M 54 74 L ${w - 54} 70 L ${w - 54} ${h - 78} L 54 ${h - 74} Z`}
        start={start + 12}
        dur={14}
        color={color}
        width={3.5}
        len={1500}
        opacity={0.5}
      />
      {/* speaker */}
      <Draw
        d={`M 124 50 L ${w - 124} 48`}
        start={start + 18}
        dur={5}
        color={color}
        width={4}
        len={80}
      />
    </Svg>
  );
};

/* ============================================================
   AFRICA MAP
   ============================================================ */
export const AFRICA_D = [
  "M 34 100",
  "L 66 70 L 124 50 L 200 42 L 270 48 L 308 64",   // Mediterranean coast
  "L 324 86 L 342 122 L 358 154",                   // Suez / Red Sea
  "L 384 164 L 402 184 L 372 196 L 350 208",        // Horn of Africa
  "L 346 240 L 338 272 L 328 302",                  // East coast
  "L 314 336 L 294 370 L 270 402",                  // Mozambique
  "L 244 430 L 220 446 L 202 434",                  // Cape
  "L 188 406 L 176 372 L 166 336 L 160 302",        // Namibia / Angola
  "L 156 274 L 152 252",                            // Gabon corner
  "L 124 248 L 92 242 L 62 234",                    // Gulf of Guinea
  "L 40 222 L 20 202",                              // West African bulge
  "L 12 172 L 14 142 L 24 120 Z",
].join(" ");

export const PLACE: Record<string, [number, number]> = {
  lagos: [118, 247],
  ghana: [96, 244],
  nairobi: [330, 272],
  kenya: [330, 272],
  tanzania: [318, 302],
  uganda: [308, 272],
  malawi: [300, 340],
  zambia: [272, 338],
  southafrica: [222, 408],
  botswana: [244, 378],
  zimbabwe: [282, 364],
  angola: [192, 322],
  cameroon: [150, 258],
  gambia: [28, 212],
  sierraleone: [52, 228],
  egypt: [300, 95],
  morocco: [70, 78],
};

export const Africa: React.FC<{
  x: number;
  y: number;
  start: number;
  scale?: number;
  color?: string;
  width?: number;
  opacity?: number;
  children?: React.ReactNode;
}> = ({ x, y, start, scale = 1, color = C.amber, width = 5, opacity = 1, children }) => (
  <Svg x={x} y={y} w={420 * scale} h={470 * scale} vb="0 0 420 470">
    <Draw
      d={AFRICA_D}
      start={start}
      dur={46}
      color={color}
      width={width}
      len={2600}
      opacity={opacity}
    />
    {children}
  </Svg>
);

/* place dot + label inside an <Africa> svg */
export const Pin: React.FC<{
  at: [number, number];
  start: number;
  label?: string;
  color?: string;
  r?: number;
  labelDx?: number;
  labelDy?: number;
  anchor?: "start" | "middle" | "end";
  fs?: number;
}> = ({
  at,
  start,
  label,
  color = C.chalk,
  r = 8,
  labelDx = 14,
  labelDy = -12,
  anchor = "start",
  fs = 22,
}) => {
  const f = useCurrentFrame();
  const t = Math.min(1, Math.max(0, (f - start) / 7));
  if (t <= 0) return null;
  return (
    <g opacity={t}>
      <circle cx={at[0]} cy={at[1]} r={r * (0.5 + t * 0.5)} fill={color} />
      <circle
        cx={at[0]}
        cy={at[1]}
        r={r * 2.6 * t}
        fill="none"
        stroke={color}
        strokeWidth={2}
        opacity={(1 - t) * 0.8}
      />
      {label && (
        <text
          x={at[0] + labelDx}
          y={at[1] + labelDy}
          fill={color}
          fontSize={fs}
          fontFamily="'PermanentMarker', cursive"
          textAnchor={anchor}
          opacity={t}
        >
          {label}
        </text>
      )}
    </g>
  );
};

/* animated flow arrow between two points (inside Africa svg) */
export const Flow: React.FC<{
  from: [number, number];
  to: [number, number];
  start: number;
  dur?: number;
  color?: string;
  bow?: number;
  width?: number;
  dashed?: boolean;
}> = ({ from, to, start, dur = 18, color = C.amber, bow = 0.28, width = 5, dashed = false }) => {
  const f = useCurrentFrame();
  const t = Math.min(1, Math.max(0, (f - start) / dur));
  if (t <= 0) return null;
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2;
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const cx = mx - dy * bow;
  const cy = my + dx * bow;
  const d = `M ${from[0]} ${from[1]} Q ${cx} ${cy} ${to[0]} ${to[1]}`;
  const L = 900;
  const ease = 1 - Math.pow(1 - t, 3);
  return (
    <g>
      <path
        d={d}
        stroke={color}
        strokeWidth={width}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={dashed ? "14 12" : L}
        strokeDashoffset={dashed ? -f * 1.4 : L * (1 - ease)}
        opacity={dashed ? t : 1}
      />
      {t > 0.92 && (
        <g opacity={(t - 0.92) / 0.08}>
          <circle cx={to[0]} cy={to[1]} r={7} fill={color} />
        </g>
      )}
    </g>
  );
};

/* ============================================================
   BIG SYMBOLS
   ============================================================ */
export const Dollar: React.FC<{
  x: number;
  y: number;
  start: number;
  size?: number;
  color?: string;
}> = ({ x, y, start, size = 200, color = C.amber }) => (
  <Svg x={x} y={y} w={size} h={size * 1.5} vb="0 0 100 150">
    <Draw
      d="M 74 34 q -10 -16 -28 -14 q -22 2 -24 20 q -2 18 24 24 q 28 6 26 26 q -2 20 -26 22 q -20 2 -30 -16"
      start={start}
      dur={20}
      color={color}
      width={8}
      len={420}
    />
    <Draw d="M 50 10 L 50 140" start={start + 8} dur={12} color={color} width={8} len={140} />
  </Svg>
);

export const Arrow: React.FC<{
  x: number;
  y: number;
  start: number;
  len?: number;
  angle?: number;
  color?: string;
  width?: number;
  dur?: number;
}> = ({ x, y, start, len = 220, angle = 0, color = C.chalk, width = 7, dur = 10 }) => {
  // Native vertical mode for down-pointing arrows (angle 90) — no box rotation,
  // so the arrow lands exactly at x,y with a predictable length. This fixes the
  // inconsistent-spacing problem caused by rotating a wide horizontal box.
  if (angle === 90 || angle === -90) {
    const down = angle === 90;
    const y0 = down ? 6 : len;
    const y1 = down ? len : 6;
    const tipY = down ? len : 6;
    const backY = down ? len - 34 : 6 + 34;
    return (
      <Svg x={x} y={y} w={80} h={len + 40} vb={`0 0 80 ${len + 40}`}>
        <Draw d={`M 40 ${y0} L 40 ${y1}`} start={start} dur={dur} color={color} width={width} len={len + 20} />
        <Draw d={`M 14 ${backY} L 40 ${tipY} L 66 ${backY}`} start={start + dur * 0.65} dur={dur * 0.6} color={color} width={width} len={120} />
      </Svg>
    );
  }
  return (
    <Svg x={x} y={y} w={len + 40} h={80} vb={`0 0 ${len + 40} 80`} rotate={angle}>
      <Draw d={`M 6 40 L ${len} 40`} start={start} dur={dur} color={color} width={width} len={len + 20} />
      <Draw d={`M ${len - 34} 14 L ${len} 40 L ${len - 34} 66`} start={start + dur * 0.65} dur={dur * 0.6} color={color} width={width} len={120} />
    </Svg>
  );
};

export const Bank: React.FC<{
  x: number;
  y: number;
  start: number;
  scale?: number;
  color?: string;
}> = ({ x, y, start, scale = 1, color = C.chalk }) => (
  <Svg x={x} y={y} w={260 * scale} h={220 * scale} vb="0 0 260 220">
    <Draw d="M 20 74 L 130 18 L 240 74 Z" start={start} dur={14} color={color} width={5} len={520} />
    <Draw d="M 14 88 L 246 88" start={start + 8} dur={8} color={color} width={5} len={240} />
    {[0, 1, 2, 3].map((i) => (
      <Draw
        key={i}
        d={`M ${48 + i * 54} 96 L ${48 + i * 54} 176`}
        start={start + 12 + i * 3}
        dur={7}
        color={color}
        width={5}
        len={90}
      />
    ))}
    <Draw d="M 14 186 L 246 186" start={start + 26} dur={8} color={color} width={5} len={240} />
    <Draw d="M 6 202 L 254 202" start={start + 30} dur={8} color={color} width={6} len={250} />
  </Svg>
);

export const House: React.FC<{
  x: number;
  y: number;
  start: number;
  scale?: number;
  color?: string;
}> = ({ x, y, start, scale = 1, color = C.amber }) => (
  <Svg x={x} y={y} w={180 * scale} h={170 * scale} vb="0 0 180 170">
    <Draw d="M 14 76 L 90 16 L 166 76" start={start} dur={12} color={color} width={5} len={340} />
    <Draw
      d="M 30 76 L 30 154 L 150 154 L 150 76"
      start={start + 8}
      dur={14}
      color={color}
      width={5}
      len={340}
    />
    <Draw
      d="M 74 154 L 74 108 L 108 108 L 108 154"
      start={start + 18}
      dur={9}
      color={color}
      width={4.5}
      len={160}
    />
  </Svg>
);

export const School: React.FC<{
  x: number;
  y: number;
  start: number;
  scale?: number;
  color?: string;
}> = ({ x, y, start, scale = 1, color = C.amber }) => (
  <Svg x={x} y={y} w={210 * scale} h={180 * scale} vb="0 0 210 180">
    <Draw
      d="M 20 62 L 105 22 L 190 62 L 190 160 L 20 160 Z"
      start={start}
      dur={20}
      color={color}
      width={5}
      len={640}
    />
    <Draw
      d="M 86 160 L 86 108 L 124 108 L 124 160"
      start={start + 16}
      dur={9}
      color={color}
      width={4.5}
      len={170}
    />
    <Draw d="M 44 88 L 68 88 M 142 88 L 166 88" start={start + 22} dur={7} color={color} width={4} len={70} />
    <Draw d="M 105 22 L 105 4" start={start + 26} dur={5} color={color} width={4} len={24} />
    <Draw d="M 105 6 L 134 14 L 105 22" start={start + 29} dur={6} color={color} width={4} len={70} />
  </Svg>
);

export const Pills: React.FC<{
  x: number;
  y: number;
  start: number;
  scale?: number;
  color?: string;
}> = ({ x, y, start, scale = 1, color = C.amber }) => (
  <Svg x={x} y={y} w={140 * scale} h={190 * scale} vb="0 0 140 190">
    <Draw
      d="M 38 18 L 102 18 L 102 46 L 38 46 Z"
      start={start}
      dur={10}
      color={color}
      width={5}
      len={200}
    />
    <Draw
      d="M 28 46 L 112 46 L 112 168 L 28 168 Z"
      start={start + 8}
      dur={16}
      color={color}
      width={5}
      len={420}
    />
    <Draw d="M 46 84 L 94 84 M 46 108 L 94 108" start={start + 20} dur={8} color={color} width={4} len={110} />
    <Draw d="M 70 72 L 70 120" start={start + 24} dur={7} color={color} width={4} len={50} />
  </Svg>
);

/* Gate / barrier across a road */
export const Gate: React.FC<{
  x: number;
  y: number;
  start: number;
  color?: string;
  h?: number;
}> = ({ x, y, start, color = C.red, h = 120 }) => (
  <Svg x={x} y={y} w={120} h={h + 30} vb={`0 0 120 ${h + 30}`}>
    <Draw d={`M 60 ${h + 20} L 60 20`} start={start} dur={8} color={color} width={6} len={h + 10} />
    <Draw d={`M 8 24 L 112 16`} start={start + 5} dur={8} color={color} width={7} len={120} />
  </Svg>
);

/* Stick figure */
export const Person: React.FC<{
  x: number;
  y: number;
  start: number;
  scale?: number;
  color?: string;
  opacity?: number;
}> = ({ x, y, start, scale = 1, color = C.chalk, opacity = 1 }) => (
  <Svg x={x} y={y} w={70 * scale} h={130 * scale} vb="0 0 70 130">
    <Draw
      d="M 35 8 a 13 13 0 1 1 0.01 0"
      start={start}
      dur={8}
      color={color}
      width={5}
      len={90}
      opacity={opacity}
    />
    <Draw d="M 35 34 L 35 82" start={start + 4} dur={7} color={color} width={5} len={50} opacity={opacity} />
    <Draw d="M 10 50 L 60 50" start={start + 7} dur={7} color={color} width={5} len={52} opacity={opacity} />
    <Draw d="M 35 82 L 14 122 M 35 82 L 56 122" start={start + 10} dur={8} color={color} width={5} len={100} opacity={opacity} />
  </Svg>
);
