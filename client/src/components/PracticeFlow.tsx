import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { getRandomScenario } from "@/data/scenarios";
import type { Role, ResponseType, Scenario } from "@/data/scenarios";
import {
  getProgress,
  getSessions,
  getSettings,
  saveProgress,
  saveSessions,
  saveSettings,
  shouldShowBreath,
  markBreathUsed,
} from "@/lib/storage";
import type { LevelName, SessionParticipant } from "@/lib/storage";
import { computeLevel } from "@/lib/levels";
import CalmBreathing from "./CalmBreathing";
import RoleSelect from "./RoleSelect";
import ResponseSelect from "./ResponseSelect";
import ReflectionStep from "./ReflectionStep";
import LeadershipReflection from "./LeadershipReflection";
import SessionComplete from "./SessionComplete";

type FlowStep =
  | "scenario"
  | "turn_select"
  | "breathing"
  | "role"
  | "response"
  | "reflection"
  | "turn_switch"
  | "breathing_p2"
  | "role_p2"
  | "response_p2"
  | "reflection_p2"
  | "leadership"
  | "complete";

export default function PracticeFlow({ onDone }: { onDone: () => void }) {
  const settings = getSettings();
  const isTogether = settings.secondPlayerEnabled;
  const p1Name = settings.player1Name || "Kid 1";
  const p2Name = settings.player2Name || "Kid 2";

  const scenario = useMemo<Scenario>(() => {
    const sessions = getSessions();
    const recentIds = sessions.slice(-5).map((s) => s.scenarioId);
    return getRandomScenario(recentIds);
  }, []);

  const showBreathAuto = useMemo(() => shouldShowBreath(settings), []);

  const [step, setStep] = useState<FlowStep>("scenario");
  const [firstPlayerIndex, setFirstPlayerIndex] = useState<0 | 1>(0);
  const [p1Role, setP1Role] = useState<Role | null>(null);
  const [p1Response, setP1Response] = useState<ResponseType | null>(null);
  const [p2Role, setP2Role] = useState<Role | null>(null);
  const [p2Response, setP2Response] = useState<ResponseType | null>(null);
  const [usedBreathing, setUsedBreathing] = useState(false);
  const [previousLevel, setPreviousLevel] = useState<LevelName>("Beginner");
  const [newLevel, setNewLevel] = useState<LevelName>("Beginner");
  const [newSessionCount, setNewSessionCount] = useState(0);

  const currentP1Name = firstPlayerIndex === 0 ? p1Name : p2Name;
  const currentP2Name = firstPlayerIndex === 0 ? p2Name : p1Name;

  function handleScenarioStart() {
    if (isTogether) {
      setStep("turn_select");
    } else if (showBreathAuto) {
      setStep("breathing");
    } else {
      setStep("role");
    }
  }

  function handleTurnSelect(first: 0 | 1) {
    setFirstPlayerIndex(first);
    if (showBreathAuto) {
      setStep("breathing");
    } else {
      setStep("role");
    }
  }

  function handleBreathDone() {
    setUsedBreathing(true);
    const updated = markBreathUsed(settings);
    saveSettings(updated);
    setStep("role");
  }

  function handleCalmFirst() {
    setStep("breathing");
  }

  function handleP1Role(role: Role) {
    setP1Role(role);
    setStep("response");
  }

  function handleP1Response(type: ResponseType) {
    setP1Response(type);
    setStep("reflection");
  }

  function handleP1ReflectionDone() {
    if (isTogether) {
      setStep("turn_switch");
    } else {
      setStep("leadership");
    }
  }

  function handleTurnSwitchContinue() {
    if (showBreathAuto && !usedBreathing) {
      setStep("breathing_p2");
    } else {
      setStep("role_p2");
    }
  }

  function handleBreathP2Done() {
    setUsedBreathing(true);
    const updated = markBreathUsed(settings);
    saveSettings(updated);
    setStep("role_p2");
  }

  function handleP2Role(role: Role) {
    setP2Role(role);
    setStep("response_p2");
  }

  function handleP2Response(type: ResponseType) {
    setP2Response(type);
    setStep("reflection_p2");
  }

  function handleP2ReflectionDone() {
    setStep("leadership");
  }

  function handleLeadershipDone() {
    const progress = getProgress();
    const sessions = getSessions();

    const prevLevel = progress.level;
    setPreviousLevel(prevLevel);

    const participants: SessionParticipant[] = [
      { name: currentP1Name, role: p1Role!, responseChosen: p1Response! },
    ];
    if (isTogether && p2Role && p2Response) {
      participants.push({ name: currentP2Name, role: p2Role, responseChosen: p2Response });
    }

    sessions.push({
      id: crypto.randomUUID(),
      dateISO: new Date().toISOString(),
      scenarioId: scenario.id,
      participants,
      usedBreathing,
    });
    saveSessions(sessions);

    const newCount = progress.sessionsCompleted + 1;
    const level = computeLevel(newCount);
    saveProgress({ sessionsCompleted: newCount, level });

    setNewLevel(level);
    setNewSessionCount(newCount);
    setStep("complete");
  }

  function handleBack() {
    const backMap: Partial<Record<FlowStep, FlowStep>> = {
      turn_select: "scenario",
      breathing: isTogether ? "turn_select" : "scenario",
      role: showBreathAuto ? "breathing" : (isTogether ? "turn_select" : "scenario"),
      response: "role",
      reflection: "response",
      turn_switch: "reflection",
      breathing_p2: "turn_switch",
      role_p2: "turn_switch",
      response_p2: "role_p2",
      reflection_p2: "response_p2",
      leadership: isTogether ? "reflection_p2" : "reflection",
    };
    const prev = backMap[step];
    if (prev) setStep(prev);
    else onDone();
  }

  const stepLabels: FlowStep[] = isTogether
    ? ["scenario", "role", "response", "reflection", "role_p2", "response_p2", "reflection_p2", "leadership", "complete"]
    : ["scenario", "role", "response", "reflection", "leadership", "complete"];

  const dotStepMap: Partial<Record<FlowStep, FlowStep>> = {
    turn_select: "scenario",
    breathing: "scenario",
    turn_switch: "reflection",
    breathing_p2: "reflection",
  };
  const dotStep = dotStepMap[step] ?? step;
  const currentStepIndex = stepLabels.indexOf(dotStep);
  const normalizedIndex = currentStepIndex >= 0 ? currentStepIndex : 0;

  return (
    <div className="flex flex-col min-h-screen">
      {step !== "complete" && (
        <div className="p-4">
          <Button variant="ghost" size="icon" onClick={handleBack} data-testid="button-back">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </div>
      )}

      <div className="flex-1 flex items-center justify-center p-6">
        <AnimatePresence mode="wait">
          {step === "scenario" && (
            <motion.div key="scenario" className="w-full max-w-md mx-auto text-center" exit={{ opacity: 0 }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-6"
              >
                <h2 className="text-2xl font-bold leading-relaxed" data-testid="text-scenario-prompt">
                  {scenario.prompt}
                </h2>
                <Button
                  onClick={handleScenarioStart}
                  className="w-full text-base"
                  size="lg"
                  data-testid="button-start-scenario"
                >
                  Start
                </Button>
              </motion.div>
            </motion.div>
          )}

          {step === "turn_select" && (
            <motion.div
              key="turn_select"
              className="w-full max-w-md mx-auto text-center"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <div className="flex flex-col items-center gap-6">
                <h2 className="text-2xl font-bold" data-testid="text-who-first">Who goes first?</h2>
                <div className="flex flex-col gap-4 w-full">
                  <Button
                    onClick={() => handleTurnSelect(0)}
                    className="w-full text-lg"
                    size="lg"
                    data-testid="button-player1-first"
                  >
                    {p1Name}
                  </Button>
                  <Button
                    onClick={() => handleTurnSelect(1)}
                    variant="outline"
                    className="w-full text-lg"
                    size="lg"
                    data-testid="button-player2-first"
                  >
                    {p2Name}
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {(step === "breathing" || step === "breathing_p2") && (
            <motion.div
              key={step}
              className="w-full"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <CalmBreathing onDone={step === "breathing" ? handleBreathDone : handleBreathP2Done} />
            </motion.div>
          )}

          {step === "role" && (
            <motion.div
              key="role"
              className="w-full"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <RoleSelect
                playerName={currentP1Name}
                onSelect={handleP1Role}
                onCalmFirst={handleCalmFirst}
                showCalmFirst={!usedBreathing && !showBreathAuto}
              />
            </motion.div>
          )}

          {step === "response" && (
            <motion.div
              key="response"
              className="w-full"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <ResponseSelect scenario={scenario} onChoice={handleP1Response} />
            </motion.div>
          )}

          {step === "reflection" && p1Role && (
            <motion.div
              key="reflection"
              className="w-full"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <ReflectionStep
                questions={scenario.reflections[p1Role]}
                role={p1Role}
                onDone={handleP1ReflectionDone}
              />
            </motion.div>
          )}

          {step === "turn_switch" && (
            <motion.div
              key="turn_switch"
              className="w-full max-w-md mx-auto text-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex flex-col items-center gap-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="w-20 h-20 rounded-full bg-accent/30 flex items-center justify-center"
                >
                  <span className="text-3xl">🔄</span>
                </motion.div>
                <h2 className="text-2xl font-bold" data-testid="text-turn-switch">
                  Now it's {currentP2Name}'s turn
                </h2>
                <p className="text-sm text-muted-foreground">Same scenario, your perspective</p>
                <Button
                  onClick={handleTurnSwitchContinue}
                  className="w-full text-base"
                  size="lg"
                  data-testid="button-continue-turn"
                >
                  Continue
                </Button>
              </div>
            </motion.div>
          )}

          {step === "role_p2" && (
            <motion.div
              key="role_p2"
              className="w-full"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <RoleSelect
                playerName={currentP2Name}
                onSelect={handleP2Role}
                onCalmFirst={handleCalmFirst}
                showCalmFirst={false}
              />
            </motion.div>
          )}

          {step === "response_p2" && (
            <motion.div
              key="response_p2"
              className="w-full"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <ResponseSelect scenario={scenario} onChoice={handleP2Response} />
            </motion.div>
          )}

          {step === "reflection_p2" && p2Role && (
            <motion.div
              key="reflection_p2"
              className="w-full"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <ReflectionStep
                questions={scenario.reflections[p2Role]}
                role={p2Role}
                onDone={handleP2ReflectionDone}
              />
            </motion.div>
          )}

          {step === "leadership" && (
            <motion.div
              key="leadership"
              className="w-full"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <LeadershipReflection
                question={scenario.leadershipQuestion}
                isTogether={isTogether}
                onDone={handleLeadershipDone}
              />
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
        <div className="flex justify-center gap-1.5 pb-6">
          {stepLabels.slice(0, -1).map((s, i) => (
            <div
              key={s}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: i === normalizedIndex ? 24 : 8,
                backgroundColor: i <= normalizedIndex
                  ? "hsl(174, 58%, 39%)"
                  : "hsl(var(--muted))",
              }}
              data-testid={`progress-dot-${i}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
