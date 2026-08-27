# How E Be — Rice Episode

Code-rendered, deterministic, synced to `public/vo.mp3` (8m39s).
**New in this build: Ken Burns camera + karaoke captions.**

- 1080×1920, 30fps, ~520s, 32 scenes
- Compositions:
  - **Rice** — VO + captions (the one you want)
  - **RiceNoCaps** — VO, no captions (if you'd rather do captions in CapCut)
  - **RiceSilent** — no VO, captions on (for QA)

## Render

```bash
npm install
npx remotion studio                      # preview first
npx remotion render Rice out/rice.mp4
```

Headless server with no GPU:
```bash
sed -i 's/"angle"/"swangle"/' remotion.config.ts
nohup npx remotion render Rice out/rice.mp4 --concurrency=$(nproc) > render.log 2>&1 &
disown
```

---

## The two new features

### 1. Ken Burns camera

Every scene now drifts. No more static slideshow. Set per-scene in `CUES`:

```ts
{ c: S11, at: 144.6, to: 168.2, cam: "in" },
```

Options: `"in"`, `"out"`, `"left"`, `"right"`, `"up"`, `"down"`, `"still"`.
Omit `cam` entirely and it picks one deterministically from the scene seed.

Global intensity lives in `Camera` in `kit.tsx` — `Z` (zoom range) and `Pn` (pan px).
Turn it down if it feels seasick, up if it feels flat.

The board background also drifts independently on a slow sine, so the surface
never sits perfectly still behind the moving content.

### 2. Karaoke captions

Word-level highlight, bottom third, generated from the actual VO.
`src/captions.json` holds `{s, e, w}` per word — start, end, word.

Lines are auto-grouped by `buildLines()` in `kit.tsx`:
- max ~30 chars or 6 words per line
- forced break on >0.55s silence
- forced break after `.`/`!`/`?`

Tune position/size where `<Captions>` is mounted in `Video.tsx`:
```tsx
<Captions words={CAPTIONS} y={1560} size={60} />
```

Active word is gold (`C.gold`), spoken words dim slightly, upcoming words dimmer.
Black stroke + shadow so it stays readable over any scene.

**To fix a caption typo:** edit the `w` field in `src/captions.json`. Timings stay intact.
I already corrected Whisper's mangling of jollof, ofada, tuwo shinkafa, owambe, Cotonou,
Abuja, and "chops first".

---

## Structure

| File | What |
|---|---|
| `src/kit.tsx` | `Txt`, `Spray`, `Draw`, `Camera`, `Captions`, `buildLines`, `Punch` |
| `src/art.tsx` | rice bag, pot, ship, border gate, farmer, mill, pyramid, chain of hands, taps, scale, money |
| `src/scenes.tsx` | 32 scenes + `CUES` timeline (seconds + camera move) |
| `src/captions.json` | word-level caption data |

---

## SFX cue sheet (add in CapCut)

| Time | Beat | Search in CapCut |
|---|---|---|
| 0:14 | "WE WORSHIP IT" | "warm whoosh" |
| 1:14 | "2015: THE BAN" + gate slam | "impact hit" / "metal slam" |
| 1:29 | "IT USED A DIFFERENT DOOR" | "swipe whoosh" |
| 1:50 | "NO WAHALA" | "vine boom" |
| 2:24 | "BORDERS SHUT" | "heavy slam" |
| 3:01 | rice pyramids reveal | "positive rise" |
| 3:39 | price arrow shoots up | "riser / swoosh up" |
| 4:04 | "IT DIDN'T" (strike-through) | "record scratch" or "impact stop" |
| 5:16 | "BOTH TAPS. SAME HANDS." | "dark impact" |
| 5:46 | "SOMEBODY'S THUMB" | "ominous boom" |
| 6:55 | "₦450BN" | "big boom" |
| 7:10 | "THE SALE" | "dramatic sting" |
| 8:23 | "EVERYBODY ELSE CHOPS FIRST" | "vine boom" |
| 8:37 | "HOW E BE" outro | your channel sign-off sting |

Big TikTok hits land best on: **NO WAHALA** (1:50), **IT DIDN'T** (4:04),
**₦450BN** (6:55), **CHOPS FIRST** (8:23). Don't use more than 4-5 big ones.

---

## Verify before publishing

- 2015 = import ban through land borders. August 2019 = full border closure (reopened Dec 2020). Both used correctly in script.
- ₦450.9bn ABP outstanding
- ~$400m Indian parboiled rice through Benin (specify the half-year window)
- "nine years later" — check against your publish date
- The wholesaler/smuggling connection is deliberately hedged in the VO ("hard to prove cleanly"). Keep it hedged.
