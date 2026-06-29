import beatFrames from "./beatFrames.json";

const BEATS: number[] = beatFrames;

export const nearestBeatPulse = (frame: number, attack = 4, decay = 14): number => {
  let pulse = 0;
  for (const beat of BEATS) {
    if (beat > frame + decay) break;
    if (beat < frame - decay) continue;
    const delta = frame - beat;
    const value =
      delta < 0
        ? 1 - Math.min(1, -delta / attack)
        : Math.max(0, 1 - delta / decay);
    pulse = Math.max(pulse, value);
  }
  return pulse;
};

export const isOnBeat = (frame: number, tolerance = 2): boolean =>
  BEATS.some((beat) => Math.abs(beat - frame) <= tolerance);
