import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { scenarios } from "@/data/scenarios";
import { getProgress, getSessions, saveProgress, saveSessions } from "@/lib/storage";
import { computeLevel } from "@/lib/levels";
import type { ResponseType, LevelName } from "@/lib/storage";
import ScenarioCard from "./ScenarioCard";
import CalmBreathing from "./CalmBreathing";
import VoicePractice from "./VoicePractice";
import SessionComplete from "./SessionComplete";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

type TrainStep = "scenario" | "calm" | "voice" | "complete";

export default function TrainFlow({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState<TrainStep>("scenario");
  const [choice, setChoice] = useState<ResponseType | null>(null);
  const [previousLevel, setPreviousLevel] = useState<LevelName>("Beginner");
  const [newLevel, setNewLevel] = useState<LevelName>("Beginner");
  const [newSessionCount, setNewSessionCount] = useState(0);

  const scenario = useMemo(() => {
    const sessions = getSessions();
    const usedIds = new Set(sessions.slice(-5).map((s) => s.scenarioId));
    const unused = scenarios.filter((s) => !usedIds.has(s.id));
    const pool = unused.length > 0 ? unused : scenarios;
    return pool[Math.floor(Math.random() * pool.length)];
  }, []);

  function handleScenarioChoice(type: ResponseType) {
    setChoice(type);
    setStep("calm");
  }

  function handleCalmDone() {
    setStep("voice");
  }

  function handleVoiceDone() {
    const progress = getProgress();
    const sessions = getSessions();

    const prevLevel = progress.level;
    setPreviousLevel(prevLevel);

    sessions.push({
      id: crypto.randomUUID(),
      dateISO: new Date().toISOString(),
      scenarioId: scenario.id,
      responseChosen: choice ?? "brave",
    });
    saveSessions(sessions);

    const newCount = progress.sessionsCompleted + 1;
    const level = computeLevel(newCount);
    saveProgress({ sessionsCompleted: newCount, level });

    setNewLevel(level);
    setNewSessionCount(newCount);
    setStep("complete");
  }

  return (
    <div className="flex flex-col min-h-screen">
      {step !== "complete" && (
        <div className="p-4">
          <Button variant="ghost" size="icon" onClick={onDone} data-testid="button-back-home">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </div>
      )}

      <div className="flex-1 flex items-center justify-center p-6">
        <AnimatePresence mode="wait">
          {step === "scenario" && (
            <motion.div key="scenario" className="w-full" exit={{ opacity: 0, x: -50 }}>
              <ScenarioCard scenario={scenario} onChoice={handleScenarioChoice} />
            </motion.div>
          )}

          {step === "calm" && (
            <motion.div
              key="calm"
              className="w-full"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <CalmBreathing onDone={handleCalmDone} />
            </motion.div>
          )}

          {step === "voice" && (
            <motion.div
              key="voice"
              className="w-full"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <VoicePractice braveScript={scenario.braveScript} onDone={handleVoiceDone} />
            </motion.div>
          )}

          {step === "complete" && (
            <motion.div
              key="complete"
              className="w-full"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <SessionComplete
                sessionsCompleted={newSessionCount}
                currentLevel={newLevel}
                previousLevel={previousLevel}
                onGoHome={onDone}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {step !== "complete" && (
        <div className="flex justify-center gap-2 pb-6">
          {(["scenario", "calm", "voice"] as const).map((s, i) => (
            <div
              key={s}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: step === s ? 32 : 12,
                backgroundColor: step === s || (["scenario", "calm", "voice"].indexOf(step) > i)
                  ? "hsl(174, 58%, 39%)"
                  : "hsl(var(--muted))",
              }}
              data-testid={`progress-dot-${s}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
