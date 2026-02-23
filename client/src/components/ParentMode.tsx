import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Sprout, TreePine, Crown, ArrowLeft, RotateCcw, CheckCircle, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { getProgress, getSessions, resetAllData, clearSessionLogs } from "@/lib/storage";
import { levelConfig } from "@/lib/levels";
import { scenarios } from "@/data/scenarios";
import type { LevelName } from "@/lib/storage";

const levelIcons: Record<LevelName, typeof Shield> = {
  Beginner: Sprout,
  Steady: TreePine,
  Brave: Shield,
  Leader: Crown,
};

export default function ParentMode({ onBack }: { onBack: () => void }) {
  const [progress, setProgress] = useState(getProgress());
  const [sessions, setSessions] = useState(getSessions());
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmClearLogs, setConfirmClearLogs] = useState(false);
  const [wasReset, setWasReset] = useState(false);

  const LevelIcon = levelIcons[progress.level];
  const config = levelConfig[progress.level];

  const braveChoices = sessions.reduce((count, s) => {
    return count + s.participants.filter((p) => p.responseChosen === "brave").length;
  }, 0);
  const totalChoices = sessions.reduce((count, s) => count + s.participants.length, 0);
  const bravePercent = totalChoices > 0 ? Math.round((braveChoices / totalChoices) * 100) : 0;

  function handleReset() {
    resetAllData();
    setConfirmReset(false);
    setWasReset(true);
    setProgress(getProgress());
    setSessions(getSessions());
  }

  function handleClearLogs() {
    clearSessionLogs();
    setConfirmClearLogs(false);
    setSessions([]);
  }

  function getScenarioTitle(scenarioId: string): string {
    const s = scenarios.find((sc) => sc.id === scenarioId);
    return s ? s.prompt : scenarioId;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center gap-6 w-full max-w-md mx-auto p-6"
    >
      <div className="w-full flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={onBack} data-testid="button-parent-back">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h2 className="text-lg font-bold flex-1">Parent View</h2>
        <Badge variant="outline" className="text-xs">Hidden Mode</Badge>
      </div>

      {wasReset && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="w-full"
        >
          <Card className="border-primary/30">
            <CardContent className="p-4 flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-primary shrink-0" />
              <span className="text-sm" data-testid="text-reset-confirmed">All progress has been reset.</span>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <Card className="w-full">
        <CardContent className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: config.color + "20" }}
            >
              <LevelIcon className="w-6 h-6" style={{ color: config.color }} />
            </div>
            <div>
              <p className="font-semibold" data-testid="text-parent-level">Level: {progress.level}</p>
              <p className="text-sm text-muted-foreground">{config.description}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 rounded-lg bg-muted/50">
              <p className="text-2xl font-bold" data-testid="text-parent-sessions">{progress.sessionsCompleted}</p>
              <p className="text-xs text-muted-foreground">Sessions</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-muted/50">
              <p className="text-2xl font-bold" style={{ color: config.color }} data-testid="text-parent-brave-pct">{bravePercent}%</p>
              <p className="text-xs text-muted-foreground">Brave Choices</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="w-full">
        <CardContent className="p-5">
          <h3 className="text-sm font-semibold mb-3" data-testid="text-logs-heading">Session Logs</h3>
          {sessions.length === 0 ? (
            <p className="text-sm text-muted-foreground" data-testid="text-no-logs">No sessions yet</p>
          ) : (
            <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
              {sessions.slice().reverse().map((session, i) => (
                <div
                  key={session.id}
                  className="text-xs p-3 rounded-lg bg-muted/50"
                  data-testid={`log-entry-${i}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">{new Date(session.dateISO).toLocaleDateString()}</span>
                    <Badge variant="outline" className="text-[10px]">
                      {session.participants.length > 1 ? "Together" : "Solo"}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mb-1 truncate">{getScenarioTitle(session.scenarioId)}</p>
                  <div className="flex gap-2 flex-wrap">
                    {session.participants.map((p, j) => (
                      <span key={j} className="text-muted-foreground">
                        {p.name}: {p.role} / {p.responseChosen}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="w-full">
        <CardContent className="p-5">
          <h3 className="text-sm font-semibold mb-2" data-testid="text-tips-heading">Tips for Parents</h3>
          <ul className="text-sm text-muted-foreground space-y-2" data-testid="list-parent-tips">
            <li>Practice together 1-2 times per week</li>
            <li>Celebrate brave moments you see in real life</li>
            <li>Don't force sessions, let it feel like a "dojo"</li>
            <li>Ask: "What brave words could you use?" in calm moments</li>
          </ul>
        </CardContent>
      </Card>

      <div className="w-full flex flex-col gap-3">
        {!confirmReset ? (
          <Button
            variant="outline"
            onClick={() => setConfirmReset(true)}
            className="w-full text-muted-foreground"
            data-testid="button-reset-progress"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset All Progress
          </Button>
        ) : (
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setConfirmReset(false)}
              className="flex-1"
              data-testid="button-cancel-reset"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleReset}
              className="flex-1"
              data-testid="button-confirm-reset"
            >
              Yes, Reset
            </Button>
          </div>
        )}

        {!confirmClearLogs ? (
          <Button
            variant="outline"
            onClick={() => setConfirmClearLogs(true)}
            className="w-full text-muted-foreground"
            data-testid="button-clear-logs"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear Session Logs
          </Button>
        ) : (
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setConfirmClearLogs(false)}
              className="flex-1"
              data-testid="button-cancel-clear-logs"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleClearLogs}
              className="flex-1"
              data-testid="button-confirm-clear-logs"
            >
              Yes, Clear
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
