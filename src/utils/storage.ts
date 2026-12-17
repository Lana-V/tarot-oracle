import { TarotReading } from '../types';

const STORAGE_KEY = 'tarot_yes_no_readings_history_v1';

export function getStoredReadings(): TarotReading[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.warn('Failed to load tarot readings from localStorage:', e);
    return [];
  }
}

export function saveReading(reading: TarotReading): TarotReading[] {
  try {
    const existing = getStoredReadings();
    const updated = [reading, ...existing.filter((r) => r.id !== reading.id)].slice(0, 50);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.warn('Failed to save tarot reading to localStorage:', e);
    return [];
  }
}

export function deleteReading(id: string): TarotReading[] {
  try {
    const existing = getStoredReadings();
    const updated = existing.filter((r) => r.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.warn('Failed to delete tarot reading:', e);
    return [];
  }
}

export function clearAllReadings(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.warn('Failed to clear tarot readings history:', e);
  }
}
