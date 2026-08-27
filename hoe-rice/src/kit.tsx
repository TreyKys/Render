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

type FontKey = "kanit" | "kanitB" | "hand" | "marker";
const FONT: Record<FontKey, string> = {
  kanit: "'Kanit', sans-serif",
  kanitB: "'KanitBlack', sans-serif",
  hand: "'Caveat', cursive",
  marker: "'PermanentMarker', cursive",
};
export const measure = (text: string, fk: FontKey, size: number, ls = 0) => {
  const tbl: Record<string, number> = (METRICS as any)[fk];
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
  const p = easeInOut(Math.min(1, Math.max(0, f / Math.max(1, dur))));

  // pick a move deterministically if not specified
  const moves: CamMove[] = ["in", "out", "left", "right", "up", "down"];
  const m: CamMove = move ?? moves[Math.floor(rnd(seed, 1) * moves.length)];

  const Z = 0.055 * amount;   // zoom range
  const Pn = 34 * amount;     // pan range in px

  let scale = 1.045, tx = 0, ty = 0;
  switch (m) {
    case "in":    scale = 1.02 + Z * p; break;
    case "out":   scale = 1.02 + Z * (1 - p); break;
    case "left":  scale = 1.05; tx = interpolate(p, [0, 1], [Pn, -Pn]); break;
    case "right": scale = 1.05; tx = interpolate(p, [0, 1], [-Pn, Pn]); break;
    case "up":    scale = 1.05; ty = interpolate(p, [0, 1], [Pn, -Pn]); break;
    case "down":  scale = 1.05; ty = interpolate(p, [0, 1], [-Pn, Pn]); break;
    default:      scale = 1.03;
  }
  // gentle secondary drift so even "in/out" isn't purely axial
  const dx = Math.sin(p * Math.PI) * (rnd(seed, 7) - 0.5) * 16 * amount;
  const dy = Math.cos(p * Math.PI) * (rnd(seed, 9) - 0.5) * 12 * amount;

  return (
    <AbsoluteFill style={{ transform: `scale(${scale}) translate(${tx + dx}px, ${ty + dy}px)`, transformOrigin: "50% 50%" }}>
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
  return (
    <div style={{
      position: "absolute", left: x, top: y,
      transform: `translate(${align === "center" ? "-50%" : align === "right" ? "-100%" : "0"}, -50%) rotate(${rotate}deg) scale(${fit})`,
      fontFamily: FONT[font], fontSize: size, lineHeight: lh, letterSpacing, color, textAlign: align, whiteSpace: "pre",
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
