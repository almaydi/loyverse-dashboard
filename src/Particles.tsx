import React from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";

type Particle = {
  seed: number;
  size: number;
  color: string;
  xPercent: number;
  driftAmplitude: number;
  speed: number;
  delay: number;
  blur: number;
};

const PARTICLE_COUNT = 18;

const COLORS = ["#ffd23f", "#ffb000", "#fff6d9", "#ff8c1a"];

const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
  const seed = i + 1;
  return {
    seed,
    size: 4 + random(`size-${seed}`) * 9,
    color: COLORS[i % COLORS.length],
    xPercent: random(`x-${seed}`) * 100,
    driftAmplitude: 10 + random(`drift-${seed}`) * 30,
    speed: 0.5 + random(`speed-${seed}`) * 1.1,
    delay: random(`delay-${seed}`) * 240,
    blur: random(`blur-${seed}`) > 0.6 ? 1.5 : 0,
  };
});

export const Particles: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();

  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
      {particles.map((p, i) => {
        const t = (frame + p.delay) * p.speed;
        const cycleHeight = height + 200;
        const yRaw = ((t * 2) % cycleHeight) - 100;
        const y = height - yRaw;
        const x = p.xPercent + Math.sin(t / 25) * (p.driftAmplitude / 10);
        const fadeIn = Math.min(1, (cycleHeight - yRaw) / 80);
        const fadeOut = Math.min(1, yRaw / 80);
        const op = Math.max(0, Math.min(fadeIn, fadeOut));

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: p.color,
              opacity: op * 0.85,
              filter: p.blur ? `blur(${p.blur}px)` : undefined,
              boxShadow: `0 0 ${p.size}px ${p.color}`,
            }}
          />
        );
      })}
    </div>
  );
};
