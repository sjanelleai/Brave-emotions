import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Shield, Sprout, TreePine, Crown, Play, Users, UserPlus, Wind } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { BreathCadence } from "@/lib/storage";
import { getProgress, getSettings, saveSettings } from "@/lib/storage";
import { getSessionsForNextLevel, getNextLevel, levelConfig } from "@/lib/levels";
import type { LevelName } from "@/lib/storage";

const levelIcons: Record<LevelName, typeof Shield> = {
  Beginner: Sprout,
  Steady: TreePine,
  Brave: Shield,
  Leader: Crown,
};

export default function Home({
  onStartTrain,
  onOpenParent,
}: {
  onStartTrain: () => void;
  onOpenParent: () => void;
}) {
  const [progress, setProgress] = useState(getProgress());
  const [settings, setSettings] = useState(getSettings());
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (longPressTimer.current) clearTimeout(longPressTimer.current);
    };
  }, []);

  useEffect(() => {
    setProgress(getProgress());
    setSettings(getSettings());
  }, []);

  const LevelIcon = levelIcons[progress.level];
  const config = levelConfig[progress.level];
  const nextLevel = getNextLevel(progress.level);
  const sessionsNeeded = getSessionsForNextLevel(progress.level);
  const progressPercent = Math.min((progress.sessionsCompleted / sessionsNeeded) * 100, 100);

  function handleTitlePointerDown() {
    longPressTimer.current = setTimeout(() => {
      onOpenParent();
    }, 3000);
  }

  function handleTitlePointerUp() {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  }

  function toggleSecondPlayer() {
    const updated = { ...settings, secondPlayerEnabled: !settings.secondPlayerEnabled };
    setSettings(updated);
    saveSettings(updated);
  }

  function updatePlayerName(field: "player1Name" | "player2Name", value: string) {
    const updated = { ...settings, [field]: value };
    setSettings(updated);
    saveSettings(updated);
  }

  function cycleBreathCadence() {
    const order: BreathCadence[] = ["oncePerDay", "everySession", "random30", "manualOnly"];
    const currentIndex = order.indexOf(settings.breathCadence);
    const next = order[(currentIndex + 1) % order.length];
    const updated = { ...settings, breathCadence: next };
    setSettings(updated);
    saveSettings(updated);
  }

  const breathLabels: Record<BreathCadence, string> = {
    oncePerDay: "Once a day",
    everySession: "Every session",
    random30: "Sometimes",
    manualOnly: "Manual only",
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 select-none">
      <div className="w-full max-w-md flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <div
            className="relative w-24 h-24 rounded-full flex items-center justify-center mb-2"
            style={{ backgroundColor: config.color + "20" }}
            data-testid="icon-level-badge"
          >
            <LevelIcon className="w-12 h-12" style={{ color: config.color }} />
            <div
              className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
              style={{ backgroundColor: config.color }}
              data-testid="text-session-count"
            >
              {progress.sessionsCompleted}
            </div>
          </div>

          <h1
            className="text-4xl font-bold tracking-tight cursor-default"
            onPointerDown={handleTitlePointerDown}
            onPointerUp={handleTitlePointerUp}
            onPointerLeave={handleTitlePointerUp}
            data-testid="text-app-title"
          >
            Brave Practice
          </h1>
          <p className="text-muted-foreground text-base max-w-xs">
            Train your brave voice. Be calm, clear, and kind.
          </p>
        </div>

        <Card className="w-full">
          <CardContent className="p-5">
            <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
              <div className="flex items-center gap-2">
                <LevelIcon className="w-5 h-5" style={{ color: config.color }} />
                <span className="font-semibold text-sm" data-testid="text-current-level">{progress.level}</span>
              </div>
              <Badge variant="outline" className="text-xs" data-testid="badge-level-description">
                {config.description}
              </Badge>
            </div>
            <Progress value={progressPercent} className="h-3 mb-2" />
            <p className="text-xs text-muted-foreground" data-testid="text-progress-info">
              {nextLevel
                ? `${progress.sessionsCompleted} of ${sessionsNeeded} sessions to ${nextLevel}`
                : `You've reached the highest level!`}
            </p>
          </CardContent>
        </Card>

        <Card className="w-full">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-muted-foreground" />
                <span className="font-semibold text-sm">Second Player</span>
              </div>
              <Button
                variant={settings.secondPlayerEnabled ? "default" : "outline"}
                size="sm"
                onClick={toggleSecondPlayer}
                data-testid="button-toggle-second-player"
              >
                {settings.secondPlayerEnabled ? "On" : "Off"}
              </Button>
            </div>

            <AnimatePresence>
              {settings.secondPlayerEnabled && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex gap-3 mt-2">
                    <div className="flex-1">
                      <label className="text-xs text-muted-foreground mb-1 block">Player 1</label>
                      <Input
                        value={settings.player1Name}
                        onChange={(e) => updatePlayerName("player1Name", e.target.value)}
                        placeholder="Kid 1"
                        className="text-sm"
                        data-testid="input-player1-name"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs text-muted-foreground mb-1 block">Player 2</label>
                      <Input
                        value={settings.player2Name}
                        onChange={(e) => updatePlayerName("player2Name", e.target.value)}
                        placeholder="Kid 2"
                        className="text-sm"
                        data-testid="input-player2-name"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        <Card className="w-full">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wind className="w-5 h-5 text-muted-foreground" />
                <span className="font-semibold text-sm">Calm Breathing</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={cycleBreathCadence}
                data-testid="button-breath-cadence"
              >
                {breathLabels[settings.breathCadence]}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Button
          onClick={onStartTrain}
          className="w-full text-lg gap-3"
          size="lg"
          data-testid="button-train"
        >
          {settings.secondPlayerEnabled ? (
            <UserPlus className="w-6 h-6" />
          ) : (
            <Play className="w-6 h-6" />
          )}
          Train
        </Button>
      </div>
    </div>
  );
}
