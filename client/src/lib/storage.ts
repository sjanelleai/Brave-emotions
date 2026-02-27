import type { Role, ResponseType } from "@/data/scenarios";

export type LevelName = "Beginner" | "Steady" | "Brave" | "Leader";

export type Progress = {
  sessionsCompleted: number;
  level: LevelName;
};

export type SessionParticipant = {
  name: string;
  role: Role;
  responseChosen: ResponseType;
};

export type SessionLog = {
  id: string;
  dateISO: string;
  scenarioId: string;
  participants: SessionParticipant[];
  usedBreathing?: boolean;
};

export type BreathCadence = "everySession" | "oncePerDay" | "random30" | "manualOnly";

export type Settings = {
  secondPlayerEnabled: boolean;
  player1Name: string;
  player2Name: string;
  breathCadence: BreathCadence;
  lastBreathDateISO?: string;
};

const PROGRESS_KEY = "bp_progress_v2";
const SESSIONS_KEY = "bp_sessions_v2";
const SETTINGS_KEY = "bp_settings_v1";

const DEFAULT_SETTINGS: Settings = {
  secondPlayerEnabled: false,
  player1Name: "Kid 1",
  player2Name: "Kid 2",
  breathCadence: "oncePerDay",
};

export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveJSON<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getProgress(): Progress {
  return loadJSON<Progress>(PROGRESS_KEY, {
    sessionsCompleted: 0,
    level: "Beginner",
  });
}

export function saveProgress(progress: Progress) {
  saveJSON(PROGRESS_KEY, progress);
}

export function getSessions(): SessionLog[] {
  return loadJSON<SessionLog[]>(SESSIONS_KEY, []);
}

export function saveSessions(sessions: SessionLog[]) {
  saveJSON(SESSIONS_KEY, sessions);
}

export function getSettings(): Settings {
  return loadJSON<Settings>(SETTINGS_KEY, DEFAULT_SETTINGS);
}

export function saveSettings(settings: Settings) {
  saveJSON(SETTINGS_KEY, settings);
}

export function getTodayISO(): string {
  return new Date().toISOString().split("T")[0];
}

export function shouldShowBreath(settings: Settings): boolean {
  switch (settings.breathCadence) {
    case "everySession":
      return true;
    case "oncePerDay":
      return settings.lastBreathDateISO !== getTodayISO();
    case "random30":
      return Math.random() < 0.3;
    case "manualOnly":
      return false;
  }
}

export function markBreathUsed(settings: Settings): Settings {
  return { ...settings, lastBreathDateISO: getTodayISO() };
}

export function resetAllData() {
  localStorage.removeItem(PROGRESS_KEY);
  localStorage.removeItem(SESSIONS_KEY);
  const settings = getSettings();
  if (settings.lastBreathDateISO) {
    saveJSON(SETTINGS_KEY, { ...settings, lastBreathDateISO: undefined });
  }
}

export function clearSessionLogs() {
  localStorage.removeItem(SESSIONS_KEY);
}

export function resetSettings() {
  localStorage.removeItem(SETTINGS_KEY);
}
