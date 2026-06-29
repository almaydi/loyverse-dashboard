import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

type FocusGlowProps = {
  xPercent: number;
  yPercent: number;
  startFrame: number;
  endFrame: number;
  fadeFrames?: number;
  baseSize: number;
  scale: number;
  color: string;
};

export const FocusGlow: React.FC<FocusGlowProps> = ({
  xPercent,
  yPercent,
  startFrame,
  endFrame,
  fadeFrames = 8,
  baseSize,
  scale,
  color,
}) => {
  const frame = useCurrentFrame();

  if (frame < startFrame - fadeFrames || frame > endFrame + fadeFrames) {
    return null;
  }

  const opacity = interpolate(
    frame,
    [startFrame - fadeFrames, startFrame, endFrame, endFrame + fadeFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const size = baseSize * scale;
  const cycle = ((frame - startFrame) % 36) / 36;
  const ring1 = cycle;
  const ring2 = (cycle + 0.5) % 1;

  return (
    <div
      style={{
        position: "absolute",
        left: `${xPercent}%`,
        top: `${yPercent}%`,
        width: 0,
        height: 0,
        opacity,
      }}
    >
      {[ring1, ring2].map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transform: `translate(-50%, -50%) scale(${0.55 + c * 0.65})`,
            width: size,
            height: size,
            borderRadius: "50%",
            border: `3px solid ${color}`,
            opacity: 1 - c,
            boxShadow: `0 0 ${20 * scale}px ${color}`,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          transform: "translate(-50%, -50%)",
          width: size * 0.62,
          height: size * 0.62,
          borderRadius: "50%",
          boxShadow: `0 0 ${36 * scale}px ${10 * scale}px ${color}55`,
        }}
      />
    </div>
  );
};
