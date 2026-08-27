import React from "react";
import { useCurrentFrame, interpolate, staticFile, AbsoluteFill } from "remotion";

/* ============================================================
   PALETTE
   ============================================================ */
export const C = {
  board: "#171C1B",
  boardHi: "#232B29",
  chalk: "#F2EFE6",
  chalkDim: "#B9B7AE",
  amber: "#F0A03C",
  amberDim: "#A96D28",
  red: "#E8483C",
  green: "#5FD39A",
};

export const FPS = 30;
export const W = 1080;
export const H = 1920;

export const sec = (s: number) => Math.round(s * FPS);

/* ============================================================
   DETERMINISTIC RANDOM
   ============================================================ */
export const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 100000) / 100000;
};
export const rnd = (seed: string, i: number) => hash(seed + ":" + i);

/* ============================================================
   EASING
   ============================================================ */
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t: number) => {
  const c1 = 1.70158,
    c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

/* ============================================================
   BOARD — the chalkboard surface
   ============================================================ */
export const Board: React.FC<{ children?: React.ReactNode; tone?: "board" | "cold" }> = ({
  children,
  tone = "board",
}) => {
  // The chalkboard surface is painted once by <Episode>; scenes are transparent.
  return <AbsoluteFill style={{ overflow: "hidden" }}>{children}</AbsoluteFill>;
};

/* ============================================================
   DUST — particle burst
   ============================================================ */
export const Dust: React.FC<{
  x: number;
  y: number;
  start: number;
  seed: string;
  n?: number;
  color?: string;
  spread?: number;
  size?: number;
}> = ({ x, y, start, seed, n = 7, color = C.chalk, spread = 34, size = 4 }) => {
  const f = useCurrentFrame();
  const life = 14;
  const t = f - start;
  if (t < 0 || t > life) return null;
  const p = t / life;
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const a = rnd(seed, i) * Math.PI * 2;
        const d = (0.35 + rnd(seed, i + 40) * 0.65) * spread;
        const g = p * p * 26;
        const s = size * (0.5 + rnd(seed, i + 80));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + Math.cos(a) * d * easeOut(p),
              top: y + Math.sin(a) * d * easeOut(p) + g,
              width: s,
              height: s,
              borderRadius: "50%",
              background: color,
              opacity: (1 - p) * 0.85,
            }}
          />
        );
      })}
    </>
  );
};

/* ============================================================
   CHALK TEXT — letter-by-letter with dust
   ============================================================ */
type ChalkProps = {
  children: string;
  start: number;
  x: number;
  y: number;
  size?: number;
  color?: string;
  font?: "marker" | "hand" | "arch";
  perChar?: number;
  align?: "left" | "center" | "right";
  rotate?: number;
  lh?: number;
  weight?: number;
  letterSpacing?: number;
  dust?: boolean;
  maxWidth?: number;
};

const FONT = {
  marker: "'PermanentMarker', cursive",
  hand: "'Caveat', cursive",
  arch: "'ArchitectsDaughter', cursive",
};

/* --- deterministic text measurement from real font metrics --- */
import METRICS from "./metrics.json";

type FontKey = "marker" | "hand" | "arch";

export const measure = (text: string, fk: FontKey, size: number, ls = 0) => {
  const tbl: Record<string, number> = (METRICS as any)[fk];
  const def = tbl["__default__"];
  let w = 0;
  for (const ch of text) w += (tbl[ch] ?? def) * size;
  return w + ls * Math.max(0, text.length - 1);
};

/* widest line of a multi-line string */
export const measureBlock = (text: string, fk: FontKey, size: number, ls = 0) =>
  Math.max(...text.split("\n").map((l) => measure(l, fk, size, ls)));

export const Chalk: React.FC<ChalkProps> = ({
  children,
  start,
  x,
  y,
  size = 64,
  color = C.chalk,
  font = "marker",
  perChar = 1.4,
  align = "left",
  rotate = 0,
  lh = 1.06,
  letterSpacing = 0,
  dust = true,
  maxWidth,
}) => {
  const f = useCurrentFrame();
  const lines = children.split("\n");
  const seed = children + start;

  /* auto-fit: never let a line exceed the safe width */
  const safeW = maxWidth ?? 940;
  const natural = measureBlock(children, font, size, letterSpacing);
  const fit = natural > safeW ? safeW / natural : 1;

  let idx = 0;
  const rendered = lines.map((line, li) => {
    const chars = line.split("");
    const els = chars.map((ch, ci) => {
      const myStart = start + idx * perChar;
      idx++;
      const t = (f - myStart) / 4;
      if (t <= 0) return <span key={ci} style={{ opacity: 0 }}>{ch === " " ? "\u00A0" : ch}</span>;
      const p = Math.min(1, t);
      const jx = (rnd(seed, idx) - 0.5) * 2.2;
      const jy = (rnd(seed, idx + 500) - 0.5) * 2.2;
      return (
        <span
          key={ci}
          style={{
            display: "inline-block",
            opacity: Math.min(1, p * 1.4),
            transform: `translate(${jx}px, ${jy + (1 - easeOut(p)) * 5}px) scale(${
              0.86 + easeOutBack(p) * 0.14
            })`,
          }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      );
    });
    return (
      <div key={li} style={{ whiteSpace: "pre" }}>
        {els}
      </div>
    );
  });

  const total = children.replace(/\n/g, "").length;
  const lastFrame = start + total * perChar;
  const firstLineLen = Math.max(1, lines[0].length);
  const dustEls = dust
    ? Array.from({ length: Math.min(12, Math.ceil(total / 2)) }).map((_, i) => {
        const step = Math.max(1, Math.floor(total / 12));
        const ci = i * step;
        const at = start + ci * perChar;
        const lineIdx = Math.min(lines.length - 1, Math.floor(ci / firstLineLen));
        const col = ci % firstLineLen;
        return (
          <Dust
            key={i}
            x={col * size * 0.52 + (align === "center" ? -firstLineLen * size * 0.26 : 0)}
            y={lineIdx * size * lh + size * 0.35}
            start={at}
            seed={seed + i}
            n={4}
            color={color}
            spread={24}
            size={3}
          />
        );
      })
    : null;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(${
          align === "center" ? "-50%" : align === "right" ? "-100%" : "0"
        }, -50%) rotate(${rotate}deg) scale(${fit})`,
        fontFamily: FONT[font],
        fontSize: size,
        lineHeight: lh,
        letterSpacing,
        color,
        textAlign: align,
        whiteSpace: "pre",
        WebkitMaskImage: `url(${staticFile("grain.png")})`,
        WebkitMaskSize: "180px 180px",
        maskImage: `url(${staticFile("grain.png")})`,
        maskSize: "180px 180px",
          textShadow:
          color === C.chalk
            ? "0 0 14px rgba(242,239,230,0.20)"
            : color === C.amber
            ? "0 0 16px rgba(240,160,60,0.28)"
            : color === C.red
            ? "0 0 18px rgba(232,72,60,0.30)"
            : "0 0 14px rgba(95,211,154,0.26)",
      }}
    >
      {rendered}
      {dustEls}
    </div>
  );
};

/* ============================================================
   SPRAY — red graffiti punch text: fast, hard, with spatter
   ============================================================ */
export const Spray: React.FC<{
  children: string;
  start: number;
  x: number;
  y: number;
  size?: number;
  align?: "left" | "center" | "right";
  rotate?: number;
  color?: string;
  lh?: number;
}> = ({
  children,
  start,
  x,
  y,
  size = 90,
  align = "center",
  rotate = -1.5,
  color = C.red,
  lh = 0.98,
}) => {
  const f = useCurrentFrame();
  const t = (f - start) / 6;
  if (t <= 0) return null;
  const p = Math.min(1, t);
  const seed = children + start;
  const natural = measureBlock(children, "marker", size);
  const fit = natural > 940 ? 940 / natural : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(${
          align === "center" ? "-50%" : align === "right" ? "-100%" : "0"
        }, -50%) rotate(${rotate}deg) scale(${(0.9 + easeOutBack(p) * 0.1) * fit})`,
        opacity: Math.min(1, p * 2),
      }}
    >
      {/* soft halo = spray bleed */}
      <div
        style={{
          position: "absolute",
          inset: -14,
          fontFamily: FONT.marker,
          fontSize: size,
          lineHeight: lh,
          color,
          opacity: 0.22 * p,
          whiteSpace: "pre",
          textAlign: align,
          padding: 14,
          transform: "scale(1.045)",
        }}
      >
        {children}
      </div>
      <div
        style={{
          fontFamily: FONT.marker,
          fontSize: size,
          lineHeight: lh,
          color,
          whiteSpace: "pre",
          textAlign: align,
          WebkitMaskImage: `url(${staticFile("grain.png")})`,
          WebkitMaskSize: "140px 140px",
          maskImage: `url(${staticFile("grain.png")})`,
          maskSize: "140px 140px",
          textShadow: "0 0 22px rgba(232,72,60,0.45)",
        }}
      >
        {children}
      </div>
      {/* spatter */}
      {Array.from({ length: 16 }).map((_, i) => {
        const a = rnd(seed, i) * Math.PI * 2;
        const d = (0.3 + rnd(seed, i + 33) * 1.0) * size * 1.1;
        const s = 3 + rnd(seed, i + 66) * 8;
        const dp = Math.min(1, Math.max(0, (f - start - 2) / 8));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `calc(50% + ${Math.cos(a) * d * easeOut(dp)}px)`,
              top: `calc(50% + ${Math.sin(a) * d * easeOut(dp) * 0.6}px)`,
              width: s,
              height: s * (0.6 + rnd(seed, i + 99) * 0.8),
              borderRadius: "50%",
              background: color,
              opacity: (1 - dp * 0.35) * 0.75 * p,
            }}
          />
        );
      })}
    </div>
  );
};

/* ============================================================
   DRAW — SVG path drawn stroke-by-stroke (amber marker)
   ============================================================ */
export const Draw: React.FC<{
  d: string;
  start: number;
  dur?: number;
  color?: string;
  width?: number;
  fill?: string;
  cap?: "round" | "butt" | "square";
  len?: number;
  opacity?: number;
}> = ({
  d,
  start,
  dur = 16,
  color = C.amber,
  width = 7,
  fill = "none",
  cap = "round",
  len = 1400,
  opacity = 1,
}) => {
  const f = useCurrentFrame();
  const t = (f - start) / dur;
  if (t <= 0) return null;
  const p = Math.min(1, easeOut(t));
  return (
    <>
      {/* ghost underlay = marker bleed */}
      <path
        d={d}
        stroke={color}
        strokeWidth={width * 2.4}
        strokeLinecap={cap}
        strokeLinejoin="round"
        fill="none"
        opacity={0.1 * opacity}
        strokeDasharray={len}
        strokeDashoffset={len * (1 - p)}
      />
      <path
        d={d}
        stroke={color}
        strokeWidth={width}
        strokeLinecap={cap}
        strokeLinejoin="round"
        fill={p > 0.98 ? fill : "none"}
        opacity={opacity}
        strokeDasharray={len}
        strokeDashoffset={len * (1 - p)}
      />
    </>
  );
};

/* SVG stage helper */
export const Svg: React.FC<{
  children: React.ReactNode;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  vb?: string;
  rotate?: number;
  opacity?: number;
}> = ({ children, x = 0, y = 0, w = W, h = H, vb, rotate = 0, opacity = 1 }) => (
  <svg
    width={w}
    height={h}
    viewBox={vb ?? `0 0 ${w} ${h}`}
    style={{
      position: "absolute",
      left: x,
      top: y,
      overflow: "visible",
      transform: `rotate(${rotate}deg)`,
      opacity,
    }}
  >
    {children}
  </svg>
);

/* ============================================================
   STRIKE — a line struck through something
   ============================================================ */
export const Strike: React.FC<{
  x: number;
  y: number;
  w: number;
  start: number;
  color?: string;
  thick?: number;
  angle?: number;
}> = ({ x, y, w, start, color = C.red, thick = 9, angle = -2 }) => {
  const f = useCurrentFrame();
  const p = Math.min(1, Math.max(0, (f - start) / 5));
  if (p <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w * easeOut(p),
        height: thick,
        background: color,
        borderRadius: thick,
        transform: `rotate(${angle}deg)`,
        transformOrigin: "left center",
        opacity: 0.95,
        boxShadow: `0 0 16px ${color}66`,
      }}
    />
  );
};

/* ============================================================
   UNDERLINE — chalk emphasis swipe
   ============================================================ */
export const Rule: React.FC<{
  x: number;
  y: number;
  w: number;
  start: number;
  color?: string;
  thick?: number;
  droop?: number;
}> = ({ x, y, w, start, color = C.chalk, thick = 6, droop = 10 }) => {
  const f = useCurrentFrame();
  const p = Math.min(1, Math.max(0, (f - start) / 7));
  if (p <= 0) return null;
  const len = 1200;
  return (
    <svg
      style={{ position: "absolute", left: x, top: y, overflow: "visible" }}
      width={w}
      height={40}
    >
      <path
        d={`M 0 6 Q ${w * 0.5} ${6 + droop} ${w} 2`}
        stroke={color}
        strokeWidth={thick}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - easeOut(p))}
        opacity={0.9}
      />
    </svg>
  );
};

/* ============================================================
   PULSE — attention beat on an element
   ============================================================ */
export const usePulse = (start: number, at: number[], amt = 0.06) => {
  const f = useCurrentFrame();
  let s = 1;
  for (const a of at) {
    const t = f - (start + a);
    if (t >= 0 && t < 12) {
      s = 1 + Math.sin((t / 12) * Math.PI) * amt;
    }
  }
  return s;
};

/* ============================================================
   FADE helper
   ============================================================ */
export const useFade = (inAt: number, outAt?: number, dur = 6) => {
  const f = useCurrentFrame();
  let o = interpolate(f, [inAt, inAt + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (outAt !== undefined) {
    o *= interpolate(f, [outAt - dur, outAt], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  return o;
};
