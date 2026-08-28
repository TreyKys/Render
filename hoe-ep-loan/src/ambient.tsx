import React from "react";
import { useCurrentFrame, AbsoluteFill } from "remotion";

const rng = (s: string) => {
  let x = 2166361;
  for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); }
  return ((x >>> 0) % 100000) / 100000;
};

/* Slow drift through minimalist dark tones for the breathing glow.
   All kept genuinely dark + low-alpha so foreground text stays readable. */
const TONES = [
  [242, 166, 60],   // dark amber
  [150, 120, 180],  // dark plum
  [210, 200, 178],  // dark cream-grey
  [110, 160, 150],  // dark teal-grey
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
      const op = (0.08 + rng(s + "o") * 0.13) * intensity * Math.max(0, fadeEdge);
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
  a *= 0.35 * intensity;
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

export const Ambient: React.FC<{ w: number; h: number; accent?: string; dust?: number; intensity?: number }> =
({ w, h, accent = "#F2A63C", dust = 40, intensity = 1 }) => {
  const f = useCurrentFrame();
  const breathe = 1 + Math.sin(f / 110) * 0.05 * intensity;
  // colour cycles very slowly — one full tone every ~13s
  const [r, g, bl] = toneAt(f / 400);
  const glowA = (0.045 + Math.sin(f / 110) * 0.02) * intensity;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <AbsoluteFill style={{
        background: `radial-gradient(ellipse ${58 * breathe}% ${44 * breathe}% at 50% 40%, rgba(${r},${g},${bl},${glowA}) 0%, transparent 70%)`,
      }} />
      <Dust w={w} h={h} n={dust} accent={accent} intensity={intensity} />
      <Corners w={w} h={h} accent={accent} intensity={intensity} />
    </AbsoluteFill>
  );
};
