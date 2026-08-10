import React from "react";
import { Composition, continueRender, delayRender, staticFile } from "remotion";
import { Episode } from "./Video";
import { W, H, FPS } from "./kit";

const TOTAL = Math.round(333 * FPS);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Ep03"
        component={Episode}
        durationInFrames={TOTAL}
        fps={FPS}
        width={W}
        height={H}
        defaultProps={{ withAudio: true }}
      />
      <Composition
        id="Ep03Silent"
        component={Episode}
        durationInFrames={TOTAL}
        fps={FPS}
        width={W}
        height={H}
        defaultProps={{ withAudio: false }}
      />
    </>
  );
};
