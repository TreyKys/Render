import React from "react";
import { Composition } from "remotion";
import { Episode } from "./Video";
import { W, H, FPS } from "./kit";
const TOTAL = Math.round(520 * FPS);
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Rice" component={Episode} durationInFrames={TOTAL} fps={FPS} width={W} height={H} defaultProps={{ withAudio: true, withCaptions: true }} />
    <Composition id="RiceNoCaps" component={Episode} durationInFrames={TOTAL} fps={FPS} width={W} height={H} defaultProps={{ withAudio: true, withCaptions: false }} />
    <Composition id="RiceSilent" component={Episode} durationInFrames={TOTAL} fps={FPS} width={W} height={H} defaultProps={{ withAudio: false, withCaptions: true }} />
  </>
);
