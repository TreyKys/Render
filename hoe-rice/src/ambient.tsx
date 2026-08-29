import React from "react";
import { useCurrentFrame, AbsoluteFill } from "remotion";

const rng = (s: string) => {
  let x = 2166361;
  for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); }
  return ((x >>> 0) % 100000) / 100000;
};

/* Slow drift through minimalist dark tones. Kept genuinely dark (all channels
   well below any foreground text/illustration colour) so contrast is never at
   risk — the earlier version was cautious about this to the point of being
   invisible; this one is cautious about darkness instead, which lets it
   actually be seen while staying safe for text on top. */
const TONES = [
  [120, 78, 22],    // dark amber
  [72, 52, 92],     // dark plum
  [70, 66, 54],     // dark cream-grey
  [30, 62, 58],     // dark teal-grey
];
const toneAt = (t: number) => {
  const n = TONES.length;
  const idx = (t % n + n) % n;
  const i0 = Math.floor(idx);
  const i1 = (i0 + 1) % n;
  const f = idx - i0;
  const a = TONES[i0], b = TONES[i1];
  return [Math.round(a[0]+(b[0]-a[0])*f), Math.round(a[1]+(b[1]-a[1])*f), Math.round(a[2]+(b[2]-a[2])*f)];
};

const Dust: React.FC<{ w: number; h: number; n: number; accent: string; intensity: number }> = ({ w, h, n, intensity }) => {
  const f = useCurrentFrame();
  return (<>
    {Array.from({ length: n }).map((_, i) => {
      const s = "p" + i;
      const bx = rng(s) * w;
      const speed = 0.14 + rng(s + "s") * 0.4;
      const sway = 8 + rng(s + "w") * 24;
      const size = 1.3 + rng(s + "z") * 2.8;
      const phase = rng(s + "p") * (h + 200);
      const swayPhase = rng(s + "q") * 6.28;
      const travel = h + 200;
      const y = h + 100 - ((phase + f * speed) % travel);
      const x = bx + Math.sin(f / 70 + swayPhase) * sway;
      const fadeEdge = Math.min(1, Math.min(y, h - y) / 140);
      const op = (0.10 + rng(s + "o") * 0.16) * intensity * Math.max(0, fadeEdge);
      const amber = rng(s + "c") > 0.72;
      return <div key={i} style={{ position: "absolute", left: x, top: y, width: size, height: size,
        borderRadius: "50%", background: amber ? "#F2A63C" : "#F4F1EA", opacity: op, filter: "blur(0.4px)" }} />;
    })}
  </>);
};

const Corners: React.FC<{ w: number; h: number; accent: string; intensity: number }> = ({ w, h, accent, intensity }) => {
  const f = useCurrentFrame();
  const T = 300;
  const t = f % T;
  let a = 0;
  if (t < 45) a = t / 45;
  else if (t < 170) a = 1;
  else if (t < 215) a = 1 - (t - 170) / 45;
  a *= 0.42 * intensity;
  if (a <= 0.001) return null;
  const m = Math.round(Math.min(w, h) * 0.045);
  const L = Math.round(Math.min(w, h) * 0.05);
  const seg = L * (t < 45 ? t / 45 : 1);
  const b = (cx: number, cy: number, sx: number, sy: number, k: string) => (
    <path key={k} d={`M ${cx} ${cy + sy * seg} L ${cx} ${cy} L ${cx + sx * seg} ${cy}`}
      stroke={accent} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.85} />
  );
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: a }} width={w} height={h}>
      {b(m, m, 1, 1, "tl")}{b(w - m, m, -1, 1, "tr")}{b(m, h - m, 1, -1, "bl")}{b(w - m, h - m, -1, -1, "br")}
    </svg>
  );
};

/* Full-frame colour wash, not a centre spotlight. Plain alpha blend — NOT a
   CSS blend mode like soft-light/overlay, which mathematically barely move
   near-black pixels (this board is ~RGB 20) regardless of how high you push
   the layer alpha. Normal blending is the only one that reliably shifts a
   very dark base toward a tint. One full loop through all 4 tones ≈ 53s. */
const Breathe: React.FC<{ w: number; h: number; intensity: number }> = ({ w, h, intensity }) => {
  const f = useCurrentFrame();
  const [r, g, b] = toneAt(f / 400);
  const pulse = 0.5 + Math.sin(f / 110) * 0.5; // 0..1
  const alpha = (0.30 + pulse * 0.14) * intensity; // 0.30–0.44
  return (
    <AbsoluteFill style={{ background: `rgba(${r},${g},${b},${alpha})` }} />
  );
};

export const Ambient: React.FC<{ w: number; h: number; accent?: string; dust?: number; intensity?: number }> =
({ w, h, accent = "#F2A63C", dust = 40, intensity = 1 }) => (
  <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
    <Breathe w={w} h={h} intensity={intensity} />
    <Dust w={w} h={h} n={dust} accent={accent} intensity={intensity} />
    <Corners w={w} h={h} accent={accent} intensity={intensity} />
  </AbsoluteFill>
);
