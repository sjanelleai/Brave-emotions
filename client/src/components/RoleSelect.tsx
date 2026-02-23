import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Zap, Wind } from "lucide-react";
import { motion } from "framer-motion";
import type { Role } from "@/data/scenarios";

export default function RoleSelect({
  playerName,
  onSelect,
  onCalmFirst,
  showCalmFirst,
}: {
  playerName: string;
  onSelect: (role: Role) => void;
  onCalmFirst?: () => void;
  showCalmFirst?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center gap-6 text-center w-full max-w-md mx-auto"
    >
      <div>
        <h2 className="text-2xl font-bold mb-2" data-testid="text-role-header">
          {playerName}, choose your role
        </h2>
        <p className="text-sm text-muted-foreground">
          How do you feel in this situation?
        </p>
      </div>

      <div className="flex flex-col gap-4 w-full">
        <motion.div whileTap={{ scale: 0.98 }}>
          <Card
            className="cursor-pointer transition-all hover:border-blue-400"
            onClick={() => onSelect("hurt")}
            data-testid="card-role-hurt"
          >
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                <Heart className="w-7 h-7 text-blue-500" />
              </div>
              <div className="text-left">
                <p className="font-bold text-lg">I feel hurt / left out</p>
                <p className="text-sm text-muted-foreground">Someone did something that bothered me</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileTap={{ scale: 0.98 }}>
          <Card
            className="cursor-pointer transition-all hover:border-amber-400"
            onClick={() => onSelect("powerful")}
            data-testid="card-role-powerful"
          >
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
                <Zap className="w-7 h-7 text-amber-500" />
              </div>
              <div className="text-left">
                <p className="font-bold text-lg">I have the power right now</p>
                <p className="text-sm text-muted-foreground">I'm the one in charge of this situation</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {showCalmFirst && onCalmFirst && (
        <Button
          variant="ghost"
          onClick={onCalmFirst}
          className="text-muted-foreground"
          data-testid="button-calm-first"
        >
          <Wind className="w-4 h-4 mr-2" />
          Calm First (3 breaths)
        </Button>
      )}
    </motion.div>
  );
}
