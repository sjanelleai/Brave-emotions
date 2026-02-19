import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Shield, Sprout, TreePine, Crown, Play, BarChart3 } from "lucide-react";
import { getProgress } from "@/lib/storage";
import { getSessionsForNextLevel, getNextLevel, levelConfig } from "@/lib/levels";
import type { LevelName } from "@/lib/storage";

const levelIcons: Record<LevelName, typeof Shield> = {
  Beginner: Sprout,
  Steady: TreePine,
  Brave: Shield,
  Leader: Crown,
};

export default function Home({ onStartTrain, onOpenParent }: { onStartTrain: () => void; onOpenParent: () => void }) {
  const [progress, setProgress] = useState(getProgress());
  const [longPressTimer, setLongPressTimer] = useState<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const LevelIcon = levelIcons[progress.level];
  const config = levelConfig[progress.level];
  const nextLevel = getNextLevel(progress.level);
  const sessionsNeeded = getSessionsForNextLevel(progress.level);
  const progressPercent = Math.min((progress.sessionsCompleted / sessionsNeeded) * 100, 100);

  function handleTitlePointerDown() {
    const timer = setTimeout(() => {
      onOpenParent();
    }, 3000);
    setLongPressTimer(timer);
  }

  function handleTitlePointerUp() {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 select-none">
      <div className="w-full max-w-md flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <div
            className="relative w-24 h-24 rounded-full flex items-center justify-center mb-2"
            style={{ backgroundColor: config.color + "20" }}
            data-testid="icon-level-badge"
          >
            <LevelIcon
              className="w-12 h-12"
              style={{ color: config.color }}
            />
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

        <Button
          onClick={onStartTrain}
          className="w-full text-lg gap-3"
          size="lg"
          data-testid="button-start-training"
        >
          <Play className="w-6 h-6" />
          Start Training
        </Button>

        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-4">
          <BarChart3 className="w-4 h-4" />
          <span>5-8 minute practice session</span>
        </div>
      </div>
    </div>
  );
}
