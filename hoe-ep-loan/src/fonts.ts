import { FONT_CSS } from "./fontcss";
let done = false;
export const loadFonts = () => {
  if (done || typeof document === "undefined") return;
  done = true;
  const style = document.createElement("style");
  style.textContent = FONT_CSS;
  document.head.appendChild(style);
  try {
    ["700 100px Kanit","900 100px KanitBlack","400 100px CaacupeOne","400 100px IndieFlower","400 100px PermanentMarker"]
      .forEach(s => (document as any).fonts.load(s));
  } catch (e) {}
};
