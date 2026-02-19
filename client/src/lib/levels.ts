import type { LevelName } from "./storage";

export function computeLevel(sessionsCompleted: number): LevelName {
  if (sessionsCompleted >= 12) return "Leader";
  if (sessionsCompleted >= 8) return "Brave";
  if (sessionsCompleted >= 4) return "Steady";
  return "Beginner";
}

export function getNextLevel(current: LevelName): LevelName | null {
  switch (current) {
    case "Beginner": return "Steady";
    case "Steady": return "Brave";
    case "Brave": return "Leader";
    case "Leader": return null;
  }
}

export function getSessionsForNextLevel(current: LevelName): number {
  switch (current) {
    case "Beginner": return 4;
    case "Steady": return 8;
    case "Brave": return 12;
    case "Leader": return 12;
  }
}

export const levelConfig: Record<LevelName, { color: string; icon: string; description: string }> = {
  Beginner: {
    color: "hsl(38, 75%, 55%)",
    icon: "Sprout",
    description: "Just getting started",
  },
  Steady: {
    color: "hsl(174, 58%, 39%)",
    icon: "TreePine",
    description: "Building inner strength",
  },
  Brave: {
    color: "hsl(280, 45%, 55%)",
    icon: "Shield",
    description: "Standing tall with courage",
  },
  Leader: {
    color: "hsl(340, 55%, 55%)",
    icon: "Crown",
    description: "Helping others be brave too",
  },
};
