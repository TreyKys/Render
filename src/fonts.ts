import { FONT_CSS } from "./fontcss";

let done = false;

/* Fonts are inlined as base64 data URIs, so they are available to the
   document immediately — no network fetch, no delayRender needed. */
export const loadFonts = () => {
  if (done || typeof document === "undefined") return;
  done = true;
  const style = document.createElement("style");
  style.textContent = FONT_CSS;
  document.head.appendChild(style);
  try {
    (document as any).fonts.load("400 100px PermanentMarker");
    (document as any).fonts.load("400 100px Caveat");
    (document as any).fonts.load("400 100px ArchitectsDaughter");
  } catch (e) {}
};
