import { useState, useEffect } from "react";

interface Props {
  initialTime: string; // "HH:MM:SS"
  nextPrayer: string;
}

function parseSeconds(timeStr: string): number {
  const [h, m, s] = timeStr.split(":").map(Number);
  return h * 3600 + m * 60 + s;
}

function formatTime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
}

export function Countdown({ initialTime, nextPrayer }: Props) {
  const [remaining, setRemaining] = useState(parseSeconds(initialTime));

  useEffect(() => {
    setRemaining(parseSeconds(initialTime));
  }, [initialTime]);

  useEffect(() => {
    if (remaining <= 0) return;
    const id = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => clearInterval(id);
  }, [remaining]);

  const [hh, mm, ss] = formatTime(remaining).split(":");

  return (
    <div className="countdown-wrapper">
      <div className="countdown-label">الوقت المتبقي لـ {nextPrayer}</div>
      <div className="countdown-digits">
        <span className="digit-block">{hh}</span>
        <span className="digit-sep">:</span>
        <span className="digit-block">{mm}</span>
        <span className="digit-sep">:</span>
        <span className="digit-block">{ss}</span>
      </div>
      <div className="countdown-units">
        <span>ساعة</span>
        <span></span>
        <span>دقيقة</span>
        <span></span>
        <span>ثانية</span>
      </div>
    </div>
  );
}
