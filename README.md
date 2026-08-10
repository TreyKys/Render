# How E Be — Episode 03: Remittances

Code-rendered chalkboard animation. Deterministic — no AI generation, no garbled text,
frame-exact to the voiceover.

- **Output:** 1080 × 1920 (9:16 vertical), 30fps, ~5m33s
- **Scenes:** 69, each cut to a real boundary in the VO audio
- **Audio:** already wired in at `public/vo.mp3`

---

## Run it

You need **Node.js 20 or newer**. Check with `node -v`.

```bash
npm install
```

**Preview live (do this first):**

```bash
npx remotion studio
```

Opens in your browser. Scrub the timeline, watch with audio, find what needs fixing.

**Render the final file:**

```bash
npx remotion render Ep03 out/ep03.mp4
```

Takes a few minutes. `Ep03` includes the voiceover. Use `Ep03Silent` if you want
picture only.

---

## How it's organised

| File | What's in it |
|---|---|
| `src/kit.tsx` | Primitives: `Chalk`, `Spray`, `Draw`, `Strike`, `Rule`, `Dust`, `Board` |
| `src/art.tsx` | Illustrations: banknotes, receipt, phone, Africa map, arrows, buildings |
| `src/scenes.tsx` | The 69 scenes **and** the `CUES` timeline at the bottom |
| `src/Video.tsx` | Assembles scenes, handles crossfades, mounts audio |
| `src/metrics.json` | Real glyph widths, so text auto-scales and can never overflow |
| `public/` | Fonts, chalkboard texture, grain, `vo.mp3` |

---

## The three things you'll actually want to change

### 1. Timing

Everything lives in the `CUES` array at the bottom of `src/scenes.tsx`. Seconds, not frames.

```ts
{ c: S52, at: 243.2, to: 247.6 },   // the 14% reveal
```

Nudge `at` / `to` and the scene moves. Nothing else needs touching.

### 2. Words on screen

Each scene is a small component. Edit the text directly:

```tsx
export const S19 = () => (
  <Board>
    <Chalk start={2} x={CX} y={740} size={190} align="center" color={C.chalk}>
      $68 ARRIVED
    </Chalk>
    <Spray start={40} x={CX} y={1180} size={280} align="center">31%</Spray>
  </Board>
);
```

`start` is in frames **from the start of that scene**, not from the start of the video.
At 30fps, `start={40}` means 1.33 seconds in.

### 3. Colour

Top of `src/kit.tsx`:

```ts
export const C = {
  board:  "#171C1B",  // chalkboard
  chalk:  "#F2EFE6",  // white chalk — neutral information
  amber:  "#F0A03C",  // marker illustrations, emphasis
  red:    "#E8483C",  // spray paint — the punch moments
  green:  "#5FD39A",  // what works
};
```

---

## Adding Episode 04

Don't touch `kit.tsx` or `art.tsx`. Copy `scenes.tsx` to `scenes-ep04.tsx`, write new
scene components against the same primitives, register a new `<Composition>` in
`src/Root.tsx`. The engine is reusable — that's the whole point of it.

---

## Notes

- `Ep03` and `Ep03Silent` are two compositions off the same code. Silent is useful when
  you want to re-cut audio separately.
- Text auto-shrinks if a line would exceed 940px, using real font metrics. You can't
  accidentally push a word off frame.
- If render feels slow, drop `Config.setChromiumOpenGlRenderer("angle")` from
  `remotion.config.ts` and let Remotion pick.
