export interface PrayerData {
  city: string;
  currentPrayer: string;
  nextPrayer: string;
  remainingTime: string; // "HH:MM:SS"
  qiblaDirection: number; // degrees
}
