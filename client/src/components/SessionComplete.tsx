import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Sprout, TreePine, Crown, Star, Home } from "lucide-react";
import { motion } from "framer-motion";
import type { LevelName } from "@/lib/storage";
import { levelConfig } from "@/lib/levels";

const levelIcons: Record<LevelName, typeof Shield> = {
  Beginner: Sprout,
  Steady: TreePine,
  Brave: Shield,
  Leader: Crown,
};

const encouragements = [
  "You practiced brave words.",
  "Strong and calm is real power.",
  "That was clear and kind.",
  "You're training your voice.",
  "Every practice makes you braver.",
  "Calm courage builds trust.",
];

export default function SessionComplete({
  sessionsCompleted,
  currentLevel,
  previousLevel,
  onGoHome,
}: {
  sessionsCompleted: number;
  currentLevel: LevelName;
  previousLevel: LevelName;
  onGoHome: () => void;
}) {
  const leveledUp = currentLevel !== previousLevel;
  const LevelIcon = levelIcons[currentLevel];
  const config = levelConfig[currentLevel];

  const encouragement = useMemo(() => {
    return encouragements[Math.floor(Math.random() * encouragements.length)];
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center gap-6 text-center w-full max-w-md mx-auto"
    >
      {leveledUp ? (
        <>
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.2 }}
            className="w-28 h-28 rounded-full flex items-center justify-center"
            style={{ backgroundColor: config.color + "20" }}
          >
            <LevelIcon className="w-14 h-14" style={{ color: config.color }} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Badge
              variant="secondary"
              className="text-sm px-4 py-1 mb-2"
              style={{ color: config.color }}
              data-testid="badge-level-up"
            >
              Level Up!
            </Badge>
            <h2 className="text-3xl font-bold" data-testid="text-new-level">
              You're now <span style={{ color: config.color }}>{currentLevel}</span>!
            </h2>
            <p className="text-muted-foreground text-sm mt-2">{config.description}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex gap-1"
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.9 + i * 0.1, type: "spring", stiffness: 400 }}
              >
                <Star className="w-6 h-6" style={{ color: config.color, fill: config.color }} />
              </motion.div>
            ))}
          </motion.div>
        </>
      ) : (
        <>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center"
          >
            <Star className="w-12 h-12 text-primary" />
          </motion.div>

          <div>
            <h2 className="text-2xl font-bold" data-testid="text-session-done">Nice work!</h2>
            <p className="text-muted-foreground text-sm mt-1" data-testid="text-encouragement">
              {encouragement}
            </p>
          </div>
        </>
      )}

      <Card className="w-full">
        <CardContent className="p-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <LevelIcon className="w-5 h-5" style={{ color: config.color }} />
              <span className="text-sm font-medium" data-testid="text-complete-level">{currentLevel}</span>
            </div>
            <span className="text-sm text-muted-foreground" data-testid="text-total-sessions">
              {sessionsCompleted} session{sessionsCompleted !== 1 ? "s" : ""} completed
            </span>
          </div>
        </CardContent>
      </Card>

      <Button
        onClick={onGoHome}
        className="w-full text-base"
        size="lg"
        data-testid="button-go-home"
      >
        <Home className="w-5 h-5 mr-2" />
        Back Home
      </Button>
    </motion.div>
  );
}
