import {Composition} from "remotion";
import {UntanglePromo, VIDEO_DURATION_FRAMES, VIDEO_FPS} from "./UntanglePromo";

export const RemotionRoot = () => {
  return (
    <Composition
      id="UntanglePromo"
      component={UntanglePromo}
      durationInFrames={VIDEO_DURATION_FRAMES}
      fps={VIDEO_FPS}
      width={1920}
      height={1080}
    />
  );
};
