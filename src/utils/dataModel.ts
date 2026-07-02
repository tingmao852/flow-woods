const STORAGE_KEY = 'flow_woods_data';

export interface DailyEntry {
  date: string; // "2026-07-02"
  diary?: string;
  stressLevel?: number; // 0-10
  stressSource?: string;
  controllability?: {
    controllable: string[];
    uncontrollable: string[];
  };
  solutions?: string[];
  chosenAction?: string;
  relaxationType?: 'breathing' | 'muscle' | 'visualization' | null;
  relaxationDuration?: number; // seconds
}

export interface UserSettings {
  nickname: string;
  favoriteScene?: 'forest' | 'mountain' | 'ocean' | 'lake';
  favoriteSkills?: string[];
}

export interface AppData {
  settings: UserSettings;
  entries: Record<string, DailyEntry>;
  skillBook: string[];
  totalDays: number;
  lastVisitDate: string;
}

function defaultData(): AppData {
  return {
    settings: { nickname: '' },
    entries: {},
    skillBook: [],
    totalDays: 0,
    lastVisitDate: '',
  };
}

export function loadData(): AppData {
  if (typeof window === 'undefined') return defaultData();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultData();
    const parsed = JSON.parse(raw);
    return { ...defaultData(), ...parsed, settings: { ...defaultData().settings, ...parsed.settings } };
  } catch {
    return defaultData();
  }
}

export function saveData(data: AppData): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getToday(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getTodayEntry(): DailyEntry | null {
  const data = loadData();
  return data.entries[getToday()] ?? null;
}

export function updateTodayEntry(entry: Partial<DailyEntry>): AppData {
  const data = loadData();
  const today = getToday();
  const existing = data.entries[today] ?? { date: today };
  data.entries[today] = { ...existing, ...entry };
  saveData(data);
  return data;
}

// Registers today's visit: bumps totalDays / lastVisitDate once per day.
// Returns whether this is the first visit of a new day (used to trigger the diary ritual).
export function registerVisit(): { data: AppData; isNewDay: boolean } {
  const data = loadData();
  const today = getToday();
  const isNewDay = data.lastVisitDate !== today;
  if (isNewDay) {
    data.totalDays += 1;
    data.lastVisitDate = today;
    if (!data.entries[today]) data.entries[today] = { date: today };
    saveData(data);
  }
  return { data, isNewDay };
}

export function daysSinceLastVisit(data: AppData): number {
  if (!data.lastVisitDate) return 0;
  const last = new Date(data.lastVisitDate).getTime();
  const today = new Date(getToday()).getTime();
  return Math.round((today - last) / 86400000);
}

// Last N days of entries in chronological order, oldest first.
export function recentEntries(data: AppData, days = 7): DailyEntry[] {
  const out: DailyEntry[] = [];
  const base = new Date(getToday());
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(d.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (data.entries[key]) out.push(data.entries[key]);
  }
  return out;
}

export function addSkill(skill: string): void {
  const data = loadData();
  if (!data.skillBook.includes(skill)) {
    data.skillBook.push(skill);
    saveData(data);
  }
}
