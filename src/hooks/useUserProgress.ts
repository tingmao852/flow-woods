import { useCallback, useState } from 'react';
import {
  AppData,
  DailyEntry,
  loadData,
  saveData,
  getToday,
  updateTodayEntry as persistTodayEntry,
} from '../utils/dataModel';

// Central reactive wrapper around the localStorage-backed AppData blob.
// Components call the returned setters and get a fresh `data` snapshot back.
export function useUserProgress() {
  const [data, setData] = useState<AppData>(() => loadData());

  const refresh = useCallback(() => setData(loadData()), []);

  const updateSettings = useCallback((patch: Partial<AppData['settings']>) => {
    setData((prev) => {
      const next = { ...prev, settings: { ...prev.settings, ...patch } };
      saveData(next);
      return next;
    });
  }, []);

  const updateEntry = useCallback((patch: Partial<DailyEntry>) => {
    const next = persistTodayEntry(patch);
    setData(next);
  }, []);

  const addSkillToBook = useCallback((skillId: string) => {
    setData((prev) => {
      if (prev.skillBook.includes(skillId)) return prev;
      const next = { ...prev, skillBook: [...prev.skillBook, skillId] };
      saveData(next);
      return next;
    });
  }, []);

  const todayEntry = data.entries[getToday()] ?? null;

  return { data, refresh, updateSettings, updateEntry, addSkillToBook, todayEntry };
}
