import { EXERCISE_MAP } from '../data/exercises';
import { AppState, CustomProgram, IncompleteSession, SessionRecord, WeekdayKey } from '../types';

export const SHORT_SESSION_THRESHOLD_SEC = 30;

const STORAGE_KEY = 'esne_mobility_app_v1';

export const ALL_WEEKDAYS: WeekdayKey[] = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
export const SHORT_WEEKDAY_LETTERS: Record<WeekdayKey, string> = {
  Pzt: 'P',
  Sal: 'S',
  Çar: 'Ç',
  Per: 'P',
  Cum: 'C',
  Cmt: 'C',
  Paz: 'P',
};

const TR_MONTHS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

export const DEFAULT_APP_STATE: AppState = {
  gender: 'female',
  reminder: {
    enabled: false,
    days: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'],
    time: '08:30',
  },
  sound: {
    soundEnabled: true,
    vibrationEnabled: true,
    voiceTone: 'calm',
    voiceSpeed: 'normal',
    breathGuideAudio: true,
    voiceCountdown: true,
  },
  programs: [],
  incompleteSession: null,
  history: [],
};

function sanitizeIncompleteSession(raw: unknown): IncompleteSession | null {
  if (!raw || typeof raw !== 'object') return null;
  const s = raw as Partial<IncompleteSession>;
  if (!Array.isArray(s.movements) || s.movements.length === 0) return null;
  const validMovements = s.movements.filter(
    (m) => m && typeof m.exerciseId === 'string' && Boolean(EXERCISE_MAP[m.exerciseId])
  );
  if (validMovements.length === 0) return null;
  const rawIdx = typeof s.currentIndex === 'number' && Number.isFinite(s.currentIndex) ? s.currentIndex : 0;
  const currentIndex = Math.max(0, Math.min(validMovements.length - 1, Math.floor(rawIdx)));
  return {
    ...(s as IncompleteSession),
    movements: validMovements,
    currentIndex,
    gender: s.gender === 'male' ? 'male' : 'female',
    remainingSec:
      typeof s.remainingSec === 'number' && s.remainingSec > 0 ? s.remainingSec : 5,
    activeElapsedSec: typeof s.activeElapsedSec === 'number' ? Math.max(0, s.activeElapsedSec) : 0,
    totalElapsedSec: typeof s.totalElapsedSec === 'number' ? Math.max(0, s.totalElapsedSec) : 0,
    completedMovements:
      typeof s.completedMovements === 'number' ? Math.max(0, s.completedMovements) : 0,
    skippedCount: typeof s.skippedCount === 'number' ? Math.max(0, s.skippedCount) : 0,
  };
}

function sanitizePrograms(raw: unknown): CustomProgram[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((p): p is CustomProgram => Boolean(p && typeof p === 'object' && typeof (p as CustomProgram).id === 'string'))
    .map((p) => ({
      ...p,
      movements: Array.isArray(p.movements)
        ? p.movements.filter((m) => m && typeof m.exerciseId === 'string' && Boolean(EXERCISE_MAP[m.exerciseId]))
        : [],
      days: Array.isArray(p.days)
        ? p.days.filter((d): d is WeekdayKey => ALL_WEEKDAYS.includes(d))
        : [],
    }))
    .filter((p) => p.movements.length > 0);
}

export function loadAppState(): AppState {
  if (typeof window === 'undefined') return DEFAULT_APP_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APP_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const validDays = Array.isArray(parsed.reminder?.days)
      ? parsed.reminder.days.filter((d): d is WeekdayKey => ALL_WEEKDAYS.includes(d))
      : DEFAULT_APP_STATE.reminder.days;
    return {
      gender: parsed.gender === 'male' ? 'male' : 'female',
      reminder: {
        enabled: Boolean(parsed.reminder?.enabled),
        days: validDays,
        time: typeof parsed.reminder?.time === 'string' ? parsed.reminder.time : '08:30',
      },
      sound: {
        soundEnabled: parsed.sound?.soundEnabled ?? true,
        vibrationEnabled: parsed.sound?.vibrationEnabled ?? true,
        voiceTone:
          parsed.sound?.voiceTone === 'soft' || parsed.sound?.voiceTone === 'energetic'
            ? parsed.sound.voiceTone
            : 'calm',
        voiceSpeed:
          parsed.sound?.voiceSpeed === 'slow' || parsed.sound?.voiceSpeed === 'fast'
            ? parsed.sound.voiceSpeed
            : 'normal',
        breathGuideAudio: parsed.sound?.breathGuideAudio ?? true,
        voiceCountdown: parsed.sound?.voiceCountdown ?? true,
      },
      programs: sanitizePrograms(parsed.programs),
      incompleteSession: sanitizeIncompleteSession(parsed.incompleteSession),
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch {
    return DEFAULT_APP_STATE;
  }
}

export function saveAppState(state: AppState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function toLocalDateISO(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getWeekdayKey(date: Date = new Date()): WeekdayKey {
  // JS getDay(): 0 = Sun, 1 = Mon ... 6 = Sat
  const map: WeekdayKey[] = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  return map[date.getDay()];
}

export function getWeekDates(weekOffset = 0): { key: WeekdayKey; letter: string; dayNum: number; dateISO: string; isToday: boolean }[] {
  const now = new Date();
  const todayISO = toLocalDateISO(now);
  const jsDay = now.getDay(); // 0=Sun..6=Sat
  const diffToMonday = jsDay === 0 ? -6 : 1 - jsDay;
  const monday = new Date(now);
  monday.setHours(12, 0, 0, 0);
  monday.setDate(now.getDate() + diffToMonday + weekOffset * 7);

  return ALL_WEEKDAYS.map((key, idx) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + idx);
    const dateISO = toLocalDateISO(d);
    return {
      key,
      letter: SHORT_WEEKDAY_LETTERS[key],
      dayNum: d.getDate(),
      dateISO,
      isToday: dateISO === todayISO,
    };
  });
}

export function formatTurkishDate(dateISO: string): string {
  const [y, m, d] = dateISO.split('-').map(Number);
  if (!y || !m || !d || m < 1 || m > 12) return dateISO;
  return `${d} ${TR_MONTHS[m - 1]} ${y}`;
}

export function formatDurationShort(totalSeconds: number): string {
  const rounded = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  if (mins === 0) return `${secs} sn`;
  if (secs === 0) return `${mins} dk`;
  return `${mins} dk ${secs} sn`;
}

export function formatMinutesRounded(totalSeconds: number): string {
  const mins = Math.max(1, Math.round(totalSeconds / 60));
  return `${mins} dk`;
}

export function formatTimerMMSS(seconds: number): string {
  const s = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function isShortOrEmptySession(
  completedMovements: number,
  activeSeconds: number
): boolean {
  return completedMovements <= 0 || activeSeconds < SHORT_SESSION_THRESHOLD_SEC;
}

export function deleteSessionRecordById(
  history: SessionRecord[],
  recordId: string
): SessionRecord[] {
  if (!recordId) return history;
  return history.filter((record) => record.id !== recordId);
}
