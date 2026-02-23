import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wind, SkipForward } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const BREATH_IN_MS = 3000;
const BREATH_OUT_MS = 4000;
const TOTAL_BREATHS = 3;

type BreathPhase = "in" | "out" | "done";

export default function CalmBreathing({ onDone }: { onDone: () => void }) {
  const [breathCount, setBreathCount] = useState(0);
  const [phase, setPhase] = useState<BreathPhase>("in");
  const [started, setStarted] = useState(false);

  const advanceBreath = useCallback(() => {
    if (phase === "in") {
      setPhase("out");
    } else if (phase === "out") {
      const next = breathCount + 1;
      if (next >= TOTAL_BREATHS) {
        setPhase("done");
      } else {
        setBreathCount(next);
        setPhase("in");
      }
    }
  }, [phase, breathCount]);

  useEffect(() => {
    if (!started || phase === "done") return;
    const duration = phase === "in" ? BREATH_IN_MS : BREATH_OUT_MS;
    const timer = setTimeout(advanceBreath, duration);
    return () => clearTimeout(timer);
  }, [phase, started, advanceBreath]);

  if (!started) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="flex flex-col items-center justify-center gap-6 text-center w-full max-w-md mx-auto"
      >
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
          <Wind className="w-10 h-10 text-primary" />
        </div>
        <h2 className="text-2xl font-bold">3 Calm Breaths</h2>
        <p className="text-muted-foreground text-sm max-w-xs">
          Let's settle your body first. Calm breathing helps brave words come out clearly.
        </p>
        <div className="flex flex-col gap-3 w-full">
          <Button
            onClick={() => setStarted(true)}
            className="w-full text-base"
            size="lg"
            data-testid="button-start-breathing"
          >
            <Wind className="w-5 h-5 mr-2" />
            Start Breathing
          </Button>
          <Button
            variant="ghost"
            onClick={onDone}
            className="w-full text-muted-foreground"
            data-testid="button-skip-breathing"
          >
            <SkipForward className="w-4 h-4 mr-1" />
            Skip
          </Button>
        </div>
      </motion.div>
    );
  }

  if (phase === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center gap-6 text-center w-full max-w-md mx-auto"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-24 h-24 rounded-full bg-primary/15 flex items-center justify-center"
        >
          <Wind className="w-12 h-12 text-primary" />
        </motion.div>
        <h2 className="text-2xl font-bold" data-testid="text-calm-complete">You feel calmer now.</h2>
        <p className="text-muted-foreground text-sm">
          Your body is ready. Let's practice.
        </p>
        <Button
          onClick={onDone}
          className="w-full text-base"
          size="lg"
          data-testid="button-continue-breathing"
        >
          Next
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center gap-8 text-center w-full max-w-md mx-auto"
    >
      <div className="flex gap-2 mb-2">
        {Array.from({ length: TOTAL_BREATHS }).map((_, i) => (
          <div
            key={i}
            className="w-3 h-3 rounded-full transition-all duration-300"
            style={{
              backgroundColor: i <= breathCount ? "hsl(174, 58%, 39%)" : "hsl(var(--muted))",
              transform: i === breathCount ? "scale(1.3)" : "scale(1)",
            }}
            data-testid={`indicator-breath-${i}`}
          />
        ))}
      </div>

      <div className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
        <motion.div
          className="absolute rounded-full"
          style={{ backgroundColor: "hsl(174, 58%, 39%, 0.08)" }}
          animate={{
            width: phase === "in" ? 200 : 100,
            height: phase === "in" ? 200 : 100,
          }}
          transition={{
            duration: phase === "in" ? BREATH_IN_MS / 1000 : BREATH_OUT_MS / 1000,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{ backgroundColor: "hsl(174, 58%, 39%, 0.15)" }}
          animate={{
            width: phase === "in" ? 160 : 70,
            height: phase === "in" ? 160 : 70,
          }}
          transition={{
            duration: phase === "in" ? BREATH_IN_MS / 1000 : BREATH_OUT_MS / 1000,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute rounded-full flex items-center justify-center"
          style={{ backgroundColor: "hsl(174, 58%, 39%, 0.25)" }}
          animate={{
            width: phase === "in" ? 120 : 50,
            height: phase === "in" ? 120 : 50,
          }}
          transition={{
            duration: phase === "in" ? BREATH_IN_MS / 1000 : BREATH_OUT_MS / 1000,
            ease: "easeInOut",
          }}
        >
          <Wind className="w-6 h-6 text-primary" />
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={phase}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <h2 className="text-2xl font-bold" data-testid="text-breath-phase">
            {phase === "in" ? "Breathe In..." : "Breathe Out..."}
          </h2>
        </motion.div>
      </AnimatePresence>

      <Badge variant="outline" className="text-xs" data-testid="badge-breath-count">
        Breath {breathCount + 1} of {TOTAL_BREATHS}
      </Badge>

      <Button
        variant="ghost"
        onClick={onDone}
        className="text-muted-foreground text-sm"
        data-testid="button-skip-calm"
      >
        <SkipForward className="w-4 h-4 mr-1" />
        Skip
      </Button>
    </motion.div>
  );
}
