import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Particles } from "./Particles";
import { FocusGlow } from "./FocusGlow";

export const AD_DURATION_FRAMES = 240;

const CAMERA = {
  frames: [0, 20, 95, 170, 178, 205, 224, 239],
  scale: [1.55, 1.55, 1.0, 1.0, 1.0, 1.55, 1.55, 1.3],
  x: [50, 50, 50, 50, 50, 50, 50, 65],
  y: [64, 64, 50, 50, 50, 90, 90, 16],
};

const ease = Easing.inOut(Easing.cubic);

const camValue = (frame: number, values: number[]) =>
  interpolate(frame, CAMERA.frames, values, {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const MountainBurgerAd: React.FC = () => {
  const frame = useCurrentFrame();

  const scale =
    camValue(frame, CAMERA.scale) + Math.sin(frame / 18) * 0.012;
  const x = camValue(frame, CAMERA.x);
  const y = camValue(frame, CAMERA.y);

  const introOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const introFlash = interpolate(frame, [0, 10, 22], [1, 0.35, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lightSweepX = interpolate(frame, [100, 158], [-160, 160], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lightSweepOpacity = interpolate(
    frame,
    [100, 118, 140, 158],
    [0, 0.5, 0.5, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const vignettePulse = 0.42 + Math.sin(frame / 40) * 0.05;

  const outroFade = interpolate(frame, [230, 239], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <AbsoluteFill
        style={{
          opacity: introOpacity,
          backgroundImage: `url(${staticFile("images/mountain-burger-ad.png")})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: `${scale * 100}% ${scale * 100}%`,
          backgroundPosition: `${x}% ${y}%`,
        }}
      />

      <Particles opacity={interpolate(frame, [20, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />

      <AbsoluteFill
        style={{
          mixBlendMode: "overlay",
          opacity: lightSweepOpacity,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-20%",
            left: `${lightSweepX}%`,
            width: "55%",
            height: "140%",
            transform: "rotate(12deg)",
            background:
              "linear-gradient(100deg, transparent, rgba(255,255,255,0.85), transparent)",
          }}
        />
      </AbsoluteFill>

      <FocusGlow
        xPercent={50}
        yPercent={90}
        startFrame={185}
        endFrame={222}
        baseSize={420}
        scale={scale}
        color="#ffd23f"
      />

      <FocusGlow
        xPercent={65}
        yPercent={16}
        startFrame={228}
        endFrame={239}
        fadeFrames={6}
        baseSize={360}
        scale={scale}
        color="#ffffff"
      />

      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,${vignettePulse}) 100%)`,
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          opacity: 0.05,
          mixBlendMode: "overlay",
          backgroundImage:
            "repeating-conic-gradient(rgba(255,255,255,0.5) 0% 0.25%, transparent 0% 0.5%)",
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          backgroundColor: "#fff",
          opacity: introFlash,
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          backgroundColor: "#000",
          opacity: outroFade,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
