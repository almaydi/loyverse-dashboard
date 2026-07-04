import type { PrayerData } from "../types";
import { QiblaCompass } from "./QiblaCompass";
import { Countdown } from "./Countdown";

interface Props {
  data: PrayerData;
}

const PRAYER_ICONS: Record<string, string> = {
  الفجر: "🌙",
  الظهر: "☀️",
  العصر: "🌤️",
  المغرب: "🌅",
  العشاء: "🌃",
};

export function PrayerTimesDisplay({ data }: Props) {
  const icon = PRAYER_ICONS[data.currentPrayer] ?? "🕌";

  return (
    <div className="prayer-card" dir="rtl">
      {/* Header */}
      <div className="card-header">
        <div className="city-row">
          <span className="city-icon">📍</span>
          <span className="city-name">{data.city}</span>
        </div>
        <div className="live-badge">مباشر</div>
      </div>

      {/* Current prayer */}
      <div className="current-prayer-section">
        <div className="prayer-icon">{icon}</div>
        <div className="prayer-info">
          <div className="prayer-label">الصلاة الحالية</div>
          <div className="prayer-name">{data.currentPrayer}</div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider" />

      {/* Countdown */}
      <Countdown initialTime={data.remainingTime} nextPrayer={data.nextPrayer} />

      {/* Divider */}
      <div className="divider" />

      {/* Qibla compass */}
      <QiblaCompass direction={data.qiblaDirection} />
    </div>
  );
}
