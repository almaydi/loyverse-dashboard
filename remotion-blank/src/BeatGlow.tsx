import React from "react";
import { useCurrentFrame } from "remotion";
import { nearestBeatPulse } from "./beatUtils";

export const BeatGlow: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = nearestBeatPulse(frame, 3, 16);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        boxShadow: `inset 0 0 ${40 + pulse * 90}px ${10 + pulse * 30}px rgba(155,90,255,${
          0.15 + pulse * 0.35
        })`,
        transition: "none",
      }}
    />
  );
};
