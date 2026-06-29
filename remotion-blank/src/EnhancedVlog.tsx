import React from "react";
import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Particles } from "./Particles";
import { BeatGlow } from "./BeatGlow";
import { AnimatedTitle } from "./AnimatedTitle";

const FADE_IN_FRAMES = 18;
const FADE_OUT_FRAMES = 25;

export const EnhancedVlog: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const zoomScale = interpolate(
    frame,
    [0, durationInFrames],
    [1, 1.1],
    { extrapolateRight: "clamp" }
  );

  const fadeOpacity = interpolate(
    frame,
    [
      0,
      FADE_IN_FRAMES,
      durationInFrames - FADE_OUT_FRAMES,
      durationInFrames,
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <AbsoluteFill style={{ opacity: fadeOpacity }}>
        <AbsoluteFill
          style={{
            transform: `scale(${zoomScale})`,
            transformOrigin: "center center",
          }}
        >
          <OffthreadVideo src={staticFile("vlog.mp4")} />
        </AbsoluteFill>

        <BeatGlow />
        <Particles />

        <AnimatedTitle
          text="ضع العنوان هنا"
          subtext="عدّل هذا النص لاحقاً"
          startFrame={6}
          durationInFrames={70}
          position="top"
        />

        <AnimatedTitle
          text="تابعنا للمزيد"
          startFrame={durationInFrames - 70}
          durationInFrames={70}
          position="bottom"
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
