import React from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { nearestBeatPulse } from "./beatUtils";

type Particle = {
  size: number;
  color: string;
  xPercent: number;
  driftAmplitude: number;
  speed: number;
  delay: number;
  blur: number;
};

const PARTICLE_COUNT = 22;
const COLORS = ["#b97bff", "#7b2ff7", "#f7c8ff", "#5ec8ff"];

const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
  const seed = i + 1;
  return {
    size: 3 + random(`size-${seed}`) * 7,
    color: COLORS[i % COLORS.length],
    xPercent: random(`x-${seed}`) * 100,
    driftAmplitude: 10 + random(`drift-${seed}`) * 30,
    speed: 0.4 + random(`speed-${seed}`) * 0.9,
    delay: random(`delay-${seed}`) * 240,
    blur: random(`blur-${seed}`) > 0.6 ? 1.5 : 0,
  };
});

export const Particles: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();
  const beatBoost = nearestBeatPulse(frame);

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {particles.map((p, i) => {
        const t = (frame + p.delay) * p.speed;
        const cycleHeight = height + 200;
        const yRaw = ((t * 2) % cycleHeight) - 100;
        const y = height - yRaw;
        const x = p.xPercent + Math.sin(t / 25) * (p.driftAmplitude / 10);
        const fadeIn = Math.min(1, (cycleHeight - yRaw) / 80);
        const fadeOut = Math.min(1, yRaw / 80);
        const op = Math.max(0, Math.min(fadeIn, fadeOut));
        const size = p.size * (1 + beatBoost * 0.6);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: p.color,
              opacity: op * (0.6 + beatBoost * 0.4),
              filter: p.blur ? `blur(${p.blur}px)` : undefined,
              boxShadow: `0 0 ${size * 2}px ${p.color}`,
            }}
          />
        );
      })}
    </div>
  );
};
