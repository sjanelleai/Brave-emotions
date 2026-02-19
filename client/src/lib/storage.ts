export type ResponseType = "passive" | "aggressive" | "brave";

export type Session = {
  id: string;
  dateISO: string;
  scenarioId: string;
  responseChosen: ResponseType;
};

export type LevelName = "Beginner" | "Steady" | "Brave" | "Leader";

export type Progress = {
  sessionsCompleted: number;
  level: LevelName;
};

const SESSIONS_KEY = "bp_sessions_v1";
const PROGRESS_KEY = "bp_progress_v1";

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

export function getSessions(): Session[] {
  return loadJSON<Session[]>(SESSIONS_KEY, []);
}

export function saveSessions(sessions: Session[]) {
  saveJSON(SESSIONS_KEY, sessions);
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

export function resetAllData() {
  localStorage.removeItem(SESSIONS_KEY);
  localStorage.removeItem(PROGRESS_KEY);
}
