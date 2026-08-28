import React from "react";
import { AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, interpolate } from "remotion";
import { CUES } from "./scenes";
import { FPS, Camera, Captions, W, H } from "./kit";
import { loadFonts } from "./fonts";
import { Ambient } from "./ambient";
import CAPTIONS from "./captions.json";

loadFonts();
const XF = 6;

const Fade: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, XF], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

/* Board pans slightly with the camera so the surface feels alive */
const BoardBg: React.FC = () => {
  const f = useCurrentFrame();
  const drift = Math.sin(f / 260) * 10;
  const drift2 = Math.cos(f / 340) * 8;
  return (
    <AbsoluteFill style={{
      backgroundImage: `url(${staticFile("board.jpg")})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      transform: `scale(1.06) translate(${drift}px, ${drift2}px)`,
    }} />
  );
};

export const Episode: React.FC<{ withAudio?: boolean; withCaptions?: boolean }> = ({
  withAudio = true,
  withCaptions = true,
}) => (
  <AbsoluteFill style={{ background: "#181B1F" }}>
    <BoardBg />
    <Ambient w={W} h={H} dust={40} intensity={1} />
    {withAudio && <Audio src={staticFile("vo.mp3")} />}
    {CUES.map((cue, i) => {
      const from = Math.round(cue.at * FPS);
      const dur = Math.max(2, Math.round((cue.to - cue.at) * FPS));
      const Comp = cue.c;
      return (
        <Sequence key={i} from={from} durationInFrames={dur + XF} name={`S${i + 1}`} layout="none">
          <Fade>
            <Camera dur={dur} move={cue.cam} seed={`s${i}`}>
              <Comp />
            </Camera>
          </Fade>
        </Sequence>
      );
    })}
    {withCaptions && <Captions words={CAPTIONS as any} y={1560} size={60} />}
  </AbsoluteFill>
);
