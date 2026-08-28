import React from "react";
import { C, Draw, Svg, rnd } from "./kit";

/* RICE BAG */
export const RiceBag: React.FC<{ x: number; y: number; start: number; scale?: number; color?: string }> =
({ x, y, start, scale = 1, color = C.amber }) => (
  <Svg x={x} y={y} w={300 * scale} h={340 * scale} vb="0 0 300 340">
    {/* tied neck */}
    <Draw d="M 112 74 q 38 -22 76 0" start={start} dur={9} color={color} width={7} len={100} />
    <Draw d="M 106 56 q 22 -34 44 -12 q 22 -22 44 12" start={start + 6} dur={12} color={color} width={6} len={140} />
    {/* body of the sack */}
    <Draw d="M 112 74 q -52 34 -58 130 q -6 96 96 108 q 102 -12 96 -108 q -6 -96 -58 -130 Z" start={start + 12} dur={26} color={color} width={7} len={900} />
    {/* label panel */}
    <Draw d="M 96 168 L 204 168 L 204 236 L 96 236 Z" start={start + 34} dur={14} color={color} width={5} len={380} opacity={0.85} />
    <Draw d="M 116 196 L 184 196 M 116 216 L 168 216" start={start + 46} dur={9} color={color} width={5} len={150} opacity={0.7} />
  </Svg>
);

/* POT with steam */
export const Pot: React.FC<{ x: number; y: number; start: number; scale?: number; color?: string }> =
({ x, y, start, scale = 1, color = C.amber }) => (
  <Svg x={x} y={y} w={320 * scale} h={300 * scale} vb="0 0 320 300">
    {/* steam */}
    {[0, 1, 2].map((i) => (
      <Draw key={i} d={`M ${110 + i * 50} 70 q -18 -28 2 -50 q 18 -22 0 -44`} start={start + 30 + i * 6} dur={14} color={C.chalkDim} width={5} len={140} opacity={0.7} />
    ))}
    <Draw d="M 40 108 L 280 108" start={start} dur={10} color={color} width={7} len={250} />
    <Draw d="M 56 108 q 12 150 104 150 q 92 0 104 -150" start={start + 8} dur={22} color={color} width={7} len={520} />
    <Draw d="M 40 108 q -22 6 -22 22 M 280 108 q 22 6 22 22" start={start + 22} dur={9} color={color} width={6} len={70} />
  </Svg>
);

/* SHIP */
export const Ship: React.FC<{ x: number; y: number; start: number; scale?: number; color?: string }> =
({ x, y, start, scale = 1, color = C.amber }) => (
  <Svg x={x} y={y} w={420 * scale} h={220 * scale} vb="0 0 420 220">
    <Draw d="M 30 150 L 390 150 L 350 200 L 70 200 Z" start={start} dur={18} color={color} width={6} len={900} />
    <Draw d="M 100 150 L 100 96 L 300 96 L 300 150" start={start + 12} dur={14} color={color} width={6} len={420} />
    {[0, 1, 2].map((i) => (
      <Draw key={i} d={`M ${130 + i * 60} 96 L ${130 + i * 60} 60 L ${170 + i * 60} 60 L ${170 + i * 60} 96`} start={start + 22 + i * 4} dur={9} color={color} width={5} len={160} />
    ))}
  </Svg>
);

/* BORDER GATE / barrier */
export const Gate: React.FC<{ x: number; y: number; start: number; scale?: number; color?: string; closed?: boolean }> =
({ x, y, start, scale = 1, color = C.red, closed = true }) => (
  <Svg x={x} y={y} w={420 * scale} h={300 * scale} vb="0 0 420 300">
    {/* ground line */}
    <Draw d="M 10 268 L 410 268" start={start} dur={12} color={C.chalkDim} width={5} len={410} opacity={0.6} />
    {/* left post */}
    <Draw d="M 60 268 L 60 70 M 34 70 L 86 70" start={start + 4} dur={12} color={color} width={9} len={260} />
    {/* right post */}
    <Draw d="M 360 268 L 360 70 M 334 70 L 386 70" start={start + 8} dur={12} color={color} width={9} len={260} />
    {closed ? (
      <>
        {/* barrier arm with hazard stripes */}
        <Draw d="M 60 120 L 360 116" start={start + 16} dur={16} color={color} width={16} len={310} />
        {[0, 1, 2, 3, 4].map((i) => (
          <Draw key={i} d={`M ${96 + i * 58} 112 L ${118 + i * 58} 124`} start={start + 26 + i * 3} dur={5} color={C.chalk} width={7} len={30} />
        ))}
        <Draw d="M 60 186 L 360 182" start={start + 34} dur={14} color={color} width={12} len={310} />
      </>
    ) : (
      <>
        {/* raised barrier: arm hinges at the left post and swings UP to ~60° */}
        {/* pivot hub */}
        <Draw d="M 60 120 a 10 10 0 1 0 0.1 0" start={start + 14} dur={8} color={color} width={5} len={70} />
        {/* the lifted arm */}
        <Draw d="M 60 120 L 300 44" start={start + 18} dur={18} color={color} width={15} len={260} />
        {/* motion ticks showing it just went up */}
        <Draw d="M 150 60 q 14 -16 4 -34 M 190 74 q 16 -14 8 -34" start={start + 32} dur={9} color={C.chalkDim} width={4} len={90} opacity={0.7} />
      </>
    )}
  </Svg>
);

/* FARMER (stick with hoe) */
export const Farmer: React.FC<{ x: number; y: number; start: number; scale?: number; color?: string }> =
({ x, y, start, scale = 1, color = C.chalk }) => (
  <Svg x={x} y={y} w={140 * scale} h={200 * scale} vb="0 0 140 200">
    <Draw d="M 60 24 a 16 16 0 1 1 0.01 0" start={start} dur={9} color={color} width={5} len={110} />
    <Draw d="M 30 12 q 30 -14 60 0" start={start + 6} dur={8} color={color} width={5} len={80} />
    <Draw d="M 60 54 L 60 118" start={start + 8} dur={8} color={color} width={5} len={66} />
    <Draw d="M 60 70 L 104 56" start={start + 14} dur={7} color={color} width={5} len={50} />
    <Draw d="M 60 74 L 24 96" start={start + 17} dur={7} color={color} width={5} len={44} />
    <Draw d="M 60 118 L 34 178 M 60 118 L 88 178" start={start + 22} dur={9} color={color} width={5} len={130} />
    <Draw d="M 104 56 L 118 150 M 100 150 L 136 150" start={start + 30} dur={10} color={C.amber} width={5} len={140} />
  </Svg>
);

/* MILL / factory */
export const Mill: React.FC<{ x: number; y: number; start: number; scale?: number; color?: string }> =
({ x, y, start, scale = 1, color = C.chalkDim }) => (
  <Svg x={x} y={y} w={320 * scale} h={240 * scale} vb="0 0 320 240">
    <Draw d="M 30 220 L 30 120 L 130 120 L 130 220 Z" start={start} dur={16} color={color} width={6} len={520} />
    <Draw d="M 130 220 L 130 90 L 290 90 L 290 220 Z" start={start + 10} dur={18} color={color} width={6} len={620} />
    <Draw d="M 70 90 L 70 40 L 100 40 L 100 120" start={start + 22} dur={12} color={color} width={6} len={200} />
    {[0, 1, 2].map((i) => (<Draw key={i} d={`M ${160 + i * 44} 130 L ${160 + i * 44} 170 L ${192 + i * 44} 170 L ${192 + i * 44} 130 Z`} start={start + 30 + i * 4} dur={9} color={color} width={4} len={160} opacity={0.8} />))}
  </Svg>
);

/* RICE PYRAMID */
export const Pyramid: React.FC<{ x: number; y: number; start: number; scale?: number; color?: string; rows?: number }> =
({ x, y, start, scale = 1, color = C.amber, rows = 4 }) => (
  <Svg x={x} y={y} w={420 * scale} h={300 * scale} vb="0 0 420 300">
    {Array.from({ length: rows }).map((_, r) => {
      const count = rows - r;
      const y0 = 250 - r * 58;
      const w = 76;
      const startX = 210 - (count * w) / 2;
      return Array.from({ length: count }).map((__, i) => (
        <Draw key={`${r}-${i}`} d={`M ${startX + i * w + 6} ${y0} q 32 -14 64 0 L ${startX + i * w + 70} ${y0 - 46} q -32 14 -64 0 Z`}
          start={start + r * 8 + i * 3} dur={10} color={color} width={4.5} len={260} />
      ));
    })}
  </Svg>
);

/* CHAIN OF HANDS — supply chain */
export const ChainHands: React.FC<{ x: number; y: number; start: number; scale?: number; color?: string; n?: number }> =
({ x, y, start, scale = 1, color = C.chalkDim, n = 3 }) => (
  <Svg x={x} y={y} w={(n * 200 + 40) * scale} h={200 * scale} vb={`0 0 ${n * 200 + 40} 200`}>
    {Array.from({ length: n }).map((_, i) => {
      const cx = 90 + i * 200;
      return (
        <g key={i}>
          <Draw d={`M ${cx - 46} 130 L ${cx + 20} 130 L ${cx + 20} 76 L ${cx - 46} 76 Z`} start={start + i * 12} dur={12} color={color} width={5} len={280} />
          {[0, 1, 2].map((k) => (<Draw key={k} d={`M ${cx - 30 + k * 18} 76 L ${cx - 30 + k * 18} 50 q 0 -12 10 -12 q 10 0 10 12 L ${cx - 2 + k * 18} 72`} start={start + i * 12 + 8 + k * 3} dur={7} color={color} width={5} len={110} />))}
          {i < n - 1 && <Draw d={`M ${cx + 40} 100 L ${cx + 150} 100 M ${cx + 126} 84 L ${cx + 152} 100 L ${cx + 126} 116`} start={start + i * 12 + 20} dur={9} color={C.amber} width={5} len={190} />}
        </g>
      );
    })}
  </Svg>
);

/* TAP / valve — for "hand on both taps" */
export const Tap: React.FC<{ x: number; y: number; start: number; scale?: number; color?: string }> =
({ x, y, start, scale = 1, color = C.amber }) => (
  <Svg x={x} y={y} w={220 * scale} h={220 * scale} vb="0 0 220 220">
    <Draw d="M 20 80 L 120 80 L 120 140" start={start} dur={14} color={color} width={10} len={200} />
    <Draw d="M 96 140 L 144 140 L 138 176 L 102 176 Z" start={start + 10} dur={10} color={color} width={6} len={200} />
    <Draw d="M 120 80 L 120 46 M 84 46 L 156 46" start={start + 16} dur={10} color={color} width={8} len={120} />
    {[0, 1, 2].map((i) => (<Draw key={i} d={`M 120 ${190 + i * 12} L 120 ${198 + i * 12}`} start={start + 26 + i * 4} dur={5} color={C.chalkDim} width={5} len={12} />))}
  </Svg>
);

/* SCALE with thumb */
export const Scale: React.FC<{ x: number; y: number; start: number; scale?: number; color?: string; tilt?: number }> =
({ x, y, start, scale = 1, color = C.chalk, tilt = 0 }) => (
  <Svg x={x} y={y} w={340 * scale} h={280 * scale} vb="0 0 340 280">
    <Draw d="M 170 40 L 170 220" start={start} dur={10} color={color} width={6} len={190} />
    <Draw d="M 128 220 L 212 220" start={start + 8} dur={6} color={color} width={6} len={90} />
    <g transform={`rotate(${tilt} 170 60)`}>
      <Draw d="M 56 60 L 284 60" start={start + 6} dur={12} color={color} width={6} len={240} />
      <Draw d="M 56 60 L 34 122 L 78 122 Z" start={start + 16} dur={8} color={color} width={4} len={170} />
      <Draw d="M 284 60 L 262 122 L 306 122 Z" start={start + 20} dur={8} color={color} width={4} len={170} />
    </g>
  </Svg>
);

/* MONEY STACK */
export const Money: React.FC<{ x: number; y: number; start: number; scale?: number; color?: string; count?: number }> =
({ x, y, start, scale = 1, color = C.green, count = 3 }) => (
  <Svg x={x} y={y} w={260 * scale} h={(60 + count * 44) * scale} vb={`0 0 260 ${60 + count * 44}`}>
    {Array.from({ length: count }).map((_, i) => {
      const yy = count * 44 - i * 44;
      return (
        <g key={i}>
          <Draw d={`M 20 ${yy} L 230 ${yy - 8} L 230 ${yy + 34} L 20 ${yy + 42} Z`} start={start + i * 7} dur={12} color={color} width={5} len={520} />
          <Draw d={`M 118 ${yy + 12} a 16 12 0 1 0 0.1 0`} start={start + i * 7 + 6} dur={8} color={color} width={4} len={110} opacity={0.8} />
        </g>
      );
    })}
  </Svg>
);

/* SUPPLY CHAIN — small rice sacks passed along with arrows (reads instantly) */
export const BagChain: React.FC<{ x: number; y: number; start: number; scale?: number; color?: string; n?: number }> =
({ x, y, start, scale = 1, color = C.chalkDim, n = 3 }) => (
  <Svg x={x} y={y} w={(n * 300 + 20) * scale} h={180 * scale} vb={`0 0 ${n * 300 + 20} 180`}>
    {Array.from({ length: n }).map((_, i) => {
      const cx = 110 + i * 300;
      return (
        <g key={i}>
          <Draw d={`M ${cx - 24} 60 q 24 -14 48 0`} start={start + i * 14} dur={7} color={color} width={4} len={70} />
          <Draw d={`M ${cx - 24} 60 q -20 20 -14 66 q 4 34 38 40 q 34 -6 38 -40 q 6 -46 -14 -66 Z`} start={start + i * 14 + 6} dur={12} color={color} width={5} len={340} />
          <Draw d={`M ${cx - 16} 98 L ${cx + 16} 98`} start={start + i * 14 + 14} dur={5} color={color} width={4} len={40} opacity={0.7} />
          {i < n - 1 && (
            <Draw d={`M ${cx + 46} 100 L ${cx + 250} 100 M ${cx + 224} 84 L ${cx + 252} 100 L ${cx + 224} 116`} start={start + i * 14 + 18} dur={9} color={C.amber} width={5} len={300} />
          )}
        </g>
      );
    })}
  </Svg>
);
