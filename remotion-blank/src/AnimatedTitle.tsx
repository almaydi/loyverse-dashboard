import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type AnimatedTitleProps = {
  text: string;
  subtext?: string;
  startFrame: number;
  durationInFrames: number;
  position?: "top" | "bottom" | "center";
};

export const AnimatedTitle: React.FC<AnimatedTitleProps> = ({
  text,
  subtext,
  startFrame,
  durationInFrames,
  position = "bottom",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - startFrame;
  const endFrame = durationInFrames - 14;

  if (localFrame < -10 || localFrame > durationInFrames + 10) return null;

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.7 },
  });

  const exitOpacity = interpolate(
    localFrame,
    [endFrame, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const translateY = interpolate(enter, [0, 1], [40, 0]);
  const opacity = Math.min(enter, exitOpacity);

  const positionStyle: React.CSSProperties =
    position === "top"
      ? { top: "8%" }
      : position === "center"
      ? { top: "50%", transform: "translateY(-50%)" }
      : { bottom: "10%" };

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        ...positionStyle,
        transform: `translateX(-50%) translateY(${translateY}px) ${
          position === "center" ? "translateY(-50%)" : ""
        }`,
        opacity,
        textAlign: "center",
        width: "92%",
        direction: "rtl",
      }}
    >
      <div
        style={{
          fontFamily: "Tahoma, Arial, sans-serif",
          fontSize: 44,
          fontWeight: 800,
          color: "#fff",
          textShadow: "0 0 18px rgba(155,90,255,0.9), 0 2px 6px rgba(0,0,0,0.6)",
          letterSpacing: 1,
        }}
      >
        {text}
      </div>
      {subtext && (
        <div
          style={{
            marginTop: 8,
            fontFamily: "Tahoma, Arial, sans-serif",
            fontSize: 22,
            fontWeight: 500,
            color: "#e8d9ff",
            textShadow: "0 1px 4px rgba(0,0,0,0.7)",
          }}
        >
          {subtext}
        </div>
      )}
    </div>
  );
};
