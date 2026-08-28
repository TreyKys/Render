import React from "react";
import { useCurrentFrame, interpolate, staticFile, AbsoluteFill } from "remotion";
import METRICS from "./metrics.json";

export const C = {
  board: "#181B1F",
  chalk: "#F4F1EA",
  chalkDim: "#A9A79F",
  amber: "#F2A63C",
  amberDim: "#B0742A",
  red: "#EC4B3B",
  green: "#54D08A",
  gold: "#FFD75E",
};
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const sec = (s: number) => Math.round(s * FPS);

export const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 100000) / 100000;
};
export const rnd = (seed: string, i: number) => hash(seed + ":" + i);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const easeOutBack = (t: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };

type FontKey = "kanit" | "kanitB" | "hand" | "marker" | "caa" | "indie";
const FONT: Record<FontKey, string> = {
  kanit: "'Kanit', sans-serif",
  kanitB: "'KanitBlack', sans-serif",
  caa: "'CaacupeOne', sans-serif",
  hand: "'IndieFlower', cursive",   // 'hand' now maps to Indie Flower (Caveat retired)
  indie: "'IndieFlower', cursive",
  marker: "'PermanentMarker', cursive",
};
const METRIC: Record<FontKey, string> = {
  kanit: "kanit", kanitB: "kanitB", caa: "caa", hand: "indie", indie: "indie", marker: "marker",
};
export const measure = (text: string, fk: FontKey, size: number, ls = 0) => {
  const tbl: Record<string, number> = (METRICS as any)[METRIC[fk]];
  const def = tbl["__default__"];
  let w = 0;
  for (const ch of text) w += (tbl[ch] ?? def) * size;
  return w + ls * Math.max(0, text.length - 1);
};
export const measureBlock = (text: string, fk: FontKey, size: number, ls = 0) =>
  Math.max(...text.split("\n").map((l) => measure(l, fk, size, ls)));

/* ============================================================
   KEN BURNS CAMERA
   Wraps a scene and gives it slow drift + zoom so nothing
   sits perfectly static. Deterministic per-scene via seed.
   ============================================================ */
export type CamMove = "in" | "out" | "left" | "right" | "up" | "down" | "still";

export const Camera: React.FC<{
  children: React.ReactNode;
  dur: number;
  move?: CamMove;
  seed?: string;
  amount?: number;
}> = ({ children, dur, move, seed = "c", amount = 1 }) => {
  const f = useCurrentFrame();
  // LINEAR progress (not eased) so the drift is constant-velocity — reads as a
  // slow camera move, not a zoom that accelerates then stops.
  const p = Math.min(1, Math.max(0, f / Math.max(1, dur)));

  const moves: CamMove[] = ["in", "out", "left", "right", "up", "down"];
  const m: CamMove = move ?? moves[Math.floor(rnd(seed, 1) * moves.length)];

  // Real Ken Burns: hold a constant zoom AND travel across the frame.
  // Every move pairs a gentle scale with a directional pan so it never reads
  // as pure in/out pulsing.
  const Pn = 44 * amount;              // pan distance in px
  const baseScale = 1.06;              // always slightly zoomed so pan has room

  // choose a pan direction for each named move (zoom moves also pan diagonally)
  let tx0 = 0, ty0 = 0, tx1 = 0, ty1 = 0, s0 = baseScale, s1 = baseScale;
  const diag = Pn * 0.7;
  switch (m) {
    case "in":    s0 = 1.03; s1 = 1.11; tx0 = -diag; ty0 = diag; tx1 = diag * 0.4; ty1 = -diag * 0.4; break;
    case "out":   s0 = 1.11; s1 = 1.03; tx0 = diag; ty0 = -diag; tx1 = -diag * 0.4; ty1 = diag * 0.4; break;
    case "left":  tx0 = Pn;  tx1 = -Pn;  ty0 = -diag * 0.3; ty1 = diag * 0.3; s0 = 1.05; s1 = 1.09; break;
    case "right": tx0 = -Pn; tx1 = Pn;   ty0 = diag * 0.3; ty1 = -diag * 0.3; s0 = 1.05; s1 = 1.09; break;
    case "up":    ty0 = Pn;  ty1 = -Pn;  tx0 = -diag * 0.3; tx1 = diag * 0.3; s0 = 1.05; s1 = 1.09; break;
    case "down":  ty0 = -Pn; ty1 = Pn;   tx0 = diag * 0.3; tx1 = -diag * 0.3; s0 = 1.05; s1 = 1.09; break;
  }

  const scale = s0 + (s1 - s0) * p;
  const tx = tx0 + (tx1 - tx0) * p;
  const ty = ty0 + (ty1 - ty0) * p;

  return (
    <AbsoluteFill style={{ transform: `scale(${scale}) translate(${tx}px, ${ty}px)`, transformOrigin: "50% 50%" }}>
      {children}
    </AbsoluteFill>
  );
};

/* PUNCH — quick scale kick for impact beats */
export const Punch: React.FC<{ children: React.ReactNode; at: number; amt?: number }> = ({ children, at, amt = 0.05 }) => {
  const f = useCurrentFrame();
  const t = f - at;
  const s = t >= 0 && t < 10 ? 1 + Math.sin((t / 10) * Math.PI) * amt : 1;
  return <AbsoluteFill style={{ transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};

/* ============================================================
   KARAOKE CAPTIONS
   Word-level highlight, bottom third, grouped into short lines.
   ============================================================ */
export type CapWord = { s: number; e: number; w: string };

const LINE_MAX_CHARS = 30;
const LINE_MAX_WORDS = 6;
const GAP_BREAK = 0.55; // seconds of silence forces a new line

export type CapLine = { start: number; end: number; words: CapWord[] };

export const buildLines = (words: CapWord[]): CapLine[] => {
  const lines: CapLine[] = [];
  let cur: CapWord[] = [];
  const flush = () => {
    if (!cur.length) return;
    lines.push({ start: cur[0].s, end: cur[cur.length - 1].e, words: cur });
    cur = [];
  };
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const prev = cur.length ? cur[cur.length - 1] : null;
    const chars = cur.reduce((a, x) => a + x.w.length + 1, 0) + w.w.length;
    const gap = prev ? w.s - prev.e : 0;
    if (cur.length && (chars > LINE_MAX_CHARS || cur.length >= LINE_MAX_WORDS || gap > GAP_BREAK)) flush();
    cur.push(w);
    // break after sentence-ending punctuation
    if (/[.!?]$/.test(w.w)) flush();
  }
  flush();
  return lines;
};

export const Captions: React.FC<{
  words: CapWord[];
  y?: number;
  size?: number;
  highlight?: string;
  base?: string;
}> = ({ words, y = 1560, size = 62, highlight = C.gold, base = C.chalk }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const lines = React.useMemo(() => buildLines(words), [words]);

  // active line (with small lead-in so it appears just before first word)
  const li = lines.findIndex((l) => t >= l.start - 0.12 && t <= l.end + 0.28);
  if (li < 0) return null;
  const line = lines[li];

  const appear = Math.min(1, Math.max(0, (t - (line.start - 0.12)) / 0.14));

  return (
    <div style={{
      position: "absolute", left: 0, right: 0, top: y,
      display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center",
      gap: `0 ${size * 0.26}px`, padding: "0 70px",
      transform: `translateY(${(1 - easeOut(appear)) * 14}px)`, opacity: appear,
    }}>
      {line.words.map((w, i) => {
        const on = t >= w.s - 0.02 && t <= w.e + 0.05;
        const done = t > w.e;
        return (
          <span key={i} style={{
            fontFamily: FONT.kanitB, fontSize: size, lineHeight: 1.18,
            color: on ? highlight : base,
            opacity: on ? 1 : done ? 0.92 : 0.62,
            transform: on ? "scale(1.06)" : "scale(1)",
            display: "inline-block",
            textShadow: on
              ? `0 0 26px ${highlight}66, 0 3px 10px rgba(0,0,0,0.75)`
              : "0 3px 10px rgba(0,0,0,0.75)",
            WebkitTextStroke: "2px rgba(0,0,0,0.55)",
            paintOrder: "stroke fill",
          }}>{w.w}</span>
        );
      })}
    </div>
  );
};

/* ============================================================
   TEXT / SPRAY / DRAW  (as before)
   ============================================================ */
type TextProps = {
  children: string; start: number; x: number; y: number; size?: number; color?: string;
  font?: FontKey; align?: "left" | "center" | "right"; rotate?: number; lh?: number;
  letterSpacing?: number; perChar?: number; maxWidth?: number;
};
export const Txt: React.FC<TextProps> = ({
  children, start, x, y, size = 78, color = C.chalk, font = "kanit", align = "center",
  rotate = 0, lh = 1.06, letterSpacing = 0, perChar = 0.9, maxWidth,
}) => {
  const f = useCurrentFrame();
  const lines = children.split("\n");
  const safeW = maxWidth ?? 950;
  const natural = measureBlock(children, font, size, letterSpacing);
  const fit = natural > safeW ? safeW / natural : 1;
  let idx = 0;
  const rendered = lines.map((line, li) => (
    <div key={li} style={{ whiteSpace: "pre" }}>
      {line.split("").map((ch, ci) => {
        const myStart = start + idx * perChar; idx++;
        const t = (f - myStart) / 4;
        if (t <= 0) return <span key={ci} style={{ opacity: 0 }}>{ch === " " ? "\u00A0" : ch}</span>;
        const p = Math.min(1, t);
        return <span key={ci} style={{ display: "inline-block", opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - easeOut(p)) * 6}px)` }}>{ch === " " ? "\u00A0" : ch}</span>;
      })}
    </div>
  ));
  const isHand = font === "hand" || font === "indie";
  return (
    <div style={{
      position: "absolute", left: x, top: y,
      transform: `translate(${align === "center" ? "-50%" : align === "right" ? "-100%" : "0"}, -50%) rotate(${rotate}deg) scale(${fit})`,
      fontFamily: FONT[font], fontSize: size, lineHeight: lh, letterSpacing, color, textAlign: align, whiteSpace: "pre",
      // Indie Flower is thin — add a matching-colour stroke so it reads bold, not spindly
      WebkitTextStroke: isHand ? `${Math.max(1.2, size * 0.02)}px ${color}` : undefined,
      textShadow: color === C.chalk ? "0 2px 18px rgba(0,0,0,0.45)" : `0 2px 20px ${color}30`,
    }}>{rendered}</div>
  );
};

export const Spray: React.FC<{ children: string; start: number; x: number; y: number; size?: number; align?: "left" | "center" | "right"; rotate?: number; color?: string; lh?: number }> =
({ children, start, x, y, size = 120, align = "center", rotate = -2, color = C.red, lh = 0.98 }) => {
  const f = useCurrentFrame();
  const t = (f - start) / 5;
  if (t <= 0) return null;
  const p = Math.min(1, t);
  const seed = children + start;
  const natural = measureBlock(children, "marker", size);
  const fit = natural > 950 ? 950 / natural : 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${align === "center" ? "-50%" : align === "right" ? "-100%" : "0"}, -50%) rotate(${rotate}deg) scale(${(0.92 + easeOutBack(p) * 0.08) * fit})`, opacity: Math.min(1, p * 2) }}>
      <div style={{ position: "absolute", inset: -10, fontFamily: FONT.marker, fontSize: size, lineHeight: lh, color, opacity: 0.18 * p, whiteSpace: "pre", textAlign: align, padding: 10, transform: "scale(1.04)" }}>{children}</div>
      <div style={{ fontFamily: FONT.marker, fontSize: size, lineHeight: lh, color, whiteSpace: "pre", textAlign: align, textShadow: `0 0 24px ${color}55` }}>{children}</div>
      {Array.from({ length: 12 }).map((_, i) => {
        const a = rnd(seed, i) * Math.PI * 2;
        const d = (0.3 + rnd(seed, i + 33) * 1.0) * size * 1.05;
        const s = 3 + rnd(seed, i + 66) * 7;
        const dp = Math.min(1, Math.max(0, (f - start - 2) / 8));
        return <div key={i} style={{ position: "absolute", left: `calc(50% + ${Math.cos(a) * d * easeOut(dp)}px)`, top: `calc(50% + ${Math.sin(a) * d * easeOut(dp) * 0.6}px)`, width: s, height: s * (0.6 + rnd(seed, i + 99) * 0.8), borderRadius: "50%", background: color, opacity: (1 - dp * 0.4) * 0.7 * p }} />;
      })}
    </div>
  );
};

export const Draw: React.FC<{ d: string; start: number; dur?: number; color?: string; width?: number; fill?: string; cap?: "round" | "butt" | "square"; len?: number; opacity?: number }> =
({ d, start, dur = 16, color = C.amber, width = 7, fill = "none", cap = "round", len = 1400, opacity = 1 }) => {
  const f = useCurrentFrame();
  const t = (f - start) / dur;
  if (t <= 0) return null;
  const p = Math.min(1, easeOut(t));
  return (<>
    <path d={d} stroke={color} strokeWidth={width * 2.2} strokeLinecap={cap} strokeLinejoin="round" fill="none" opacity={0.08 * opacity} strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
    <path d={d} stroke={color} strokeWidth={width} strokeLinecap={cap} strokeLinejoin="round" fill={p > 0.98 ? fill : "none"} opacity={opacity} strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
  </>);
};

export const Svg: React.FC<{ children: React.ReactNode; x?: number; y?: number; w?: number; h?: number; vb?: string; rotate?: number; opacity?: number }> =
({ children, x = 0, y = 0, w = W, h = H, vb, rotate = 0, opacity = 1 }) => (
  <svg width={w} height={h} viewBox={vb ?? `0 0 ${w} ${h}`} style={{ position: "absolute", left: x, top: y, overflow: "visible", transform: `rotate(${rotate}deg)`, opacity }}>{children}</svg>
);

export const Strike: React.FC<{ x: number; y: number; w: number; start: number; color?: string; thick?: number; angle?: number }> =
({ x, y, w, start, color = C.red, thick = 9, angle = -2 }) => {
  const f = useCurrentFrame();
  const p = Math.min(1, Math.max(0, (f - start) / 5));
  if (p <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: w * easeOut(p), height: thick, background: color, borderRadius: thick, transform: `rotate(${angle}deg)`, transformOrigin: "left center", opacity: 0.95, boxShadow: `0 0 14px ${color}55` }} />;
};

export const Rule: React.FC<{ x: number; y: number; w: number; start: number; color?: string; thick?: number; droop?: number }> =
({ x, y, w, start, color = C.chalk, thick = 6, droop = 6 }) => {
  const f = useCurrentFrame();
  const p = Math.min(1, Math.max(0, (f - start) / 7));
  if (p <= 0) return null;
  const len = 1200;
  return <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={w} height={30}><path d={`M 0 6 Q ${w * 0.5} ${6 + droop} ${w} 3`} stroke={color} strokeWidth={thick} fill="none" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - easeOut(p))} opacity={0.9} /></svg>;
};

export const Board: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>{children}</AbsoluteFill>
);

/* ---- ported from original Ep03 kit ---- */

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

/* ---- Chalk: back-compat alias for Ep03 scenes (maps onto Txt) ---- */
export const Chalk: React.FC<{
  children: string; start: number; x: number; y: number; size?: number; color?: string;
  font?: "marker" | "hand" | "arch"; align?: "left" | "center" | "right"; rotate?: number;
  lh?: number; letterSpacing?: number; perChar?: number; dust?: boolean; maxWidth?: number; weight?: number;
}> = ({ children, font, ...rest }) => {
  const mapped = font === "hand" ? "hand" : "caa"; // marker/arch headlines -> Caacupe
  return <Txt {...rest} font={mapped as any}>{children}</Txt>;
};
