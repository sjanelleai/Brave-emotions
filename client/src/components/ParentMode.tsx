import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Sprout, TreePine, Crown, ArrowLeft, RotateCcw, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { getProgress, getSessions, resetAllData } from "@/lib/storage";
import { levelConfig } from "@/lib/levels";
import type { LevelName } from "@/lib/storage";

const levelIcons: Record<LevelName, typeof Shield> = {
  Beginner: Sprout,
  Steady: TreePine,
  Brave: Shield,
  Leader: Crown,
};

export default function ParentMode({ onBack }: { onBack: () => void }) {
  const progress = getProgress();
  const sessions = getSessions();
  const [confirmReset, setConfirmReset] = useState(false);
  const [wasReset, setWasReset] = useState(false);

  const LevelIcon = levelIcons[progress.level];
  const config = levelConfig[progress.level];

  const braveChoices = sessions.filter((s) => s.responseChosen === "brave").length;
  const bravePercent = sessions.length > 0 ? Math.round((braveChoices / sessions.length) * 100) : 0;

  const lastSession = sessions.length > 0 ? sessions[sessions.length - 1] : null;
  const lastDate = lastSession ? new Date(lastSession.dateISO).toLocaleDateString() : "Never";

  function handleReset() {
    resetAllData();
    setConfirmReset(false);
    setWasReset(true);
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
              <span className="text-sm" data-testid="text-reset-confirmed">All progress has been reset. Your child starts fresh!</span>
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

          <div className="mt-4 pt-4 border-t">
            <p className="text-xs text-muted-foreground" data-testid="text-last-session">
              Last session: {lastDate}
            </p>
          </div>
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

      <div className="w-full">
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
      </div>
    </motion.div>
  );
}
