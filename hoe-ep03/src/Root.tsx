import React from "react";
import { Composition } from "remotion";
import { Episode } from "./Video";
import { W, H, FPS } from "./kit";
const TOTAL = Math.round(333 * FPS);
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Ep03" component={Episode} durationInFrames={TOTAL} fps={FPS} width={W} height={H} defaultProps={{ withAudio: true, withCaptions: true }} />
    <Composition id="Ep03NoCaps" component={Episode} durationInFrames={TOTAL} fps={FPS} width={W} height={H} defaultProps={{ withAudio: true, withCaptions: false }} />
    <Composition id="Ep03Silent" component={Episode} durationInFrames={TOTAL} fps={FPS} width={W} height={H} defaultProps={{ withAudio: false, withCaptions: true }} />
  </>
);
