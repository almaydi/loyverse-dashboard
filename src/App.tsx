import { PrayerTimesDisplay } from "./components/PrayerTimesDisplay";
import type { PrayerData } from "./types";
import "./App.css";

const mockData: PrayerData = {
  city: "Hatta",
  currentPrayer: "الفجر",
  nextPrayer: "الظهر",
  remainingTime: "01:24:15",
  qiblaDirection: 244,
};

export default function App() {
  return (
    <div className="app-bg">
      <PrayerTimesDisplay data={mockData} />
    </div>
  );
}
