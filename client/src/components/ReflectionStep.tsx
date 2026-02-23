import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Brain } from "lucide-react";
import { motion } from "framer-motion";
import type { Role } from "@/data/scenarios";

export default function ReflectionStep({
  questions,
  role,
  onDone,
}: {
  questions: string[];
  role: Role;
  onDone: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center gap-6 text-center w-full max-w-md mx-auto"
    >
      <div className="w-16 h-16 rounded-full flex items-center justify-center"
        style={{ backgroundColor: role === "hurt" ? "hsl(220, 70%, 93%)" : "hsl(38, 80%, 92%)" }}
      >
        <Brain className="w-8 h-8" style={{ color: role === "hurt" ? "hsl(220, 60%, 50%)" : "hsl(38, 60%, 45%)" }} />
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-1" data-testid="text-reflection-header">Think about this</h2>
        <p className="text-sm text-muted-foreground">Take a moment with each question</p>
      </div>

      <div className="flex flex-col gap-3 w-full">
        {questions.map((q, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15, duration: 0.3 }}
          >
            <Card>
              <CardContent className="p-4">
                <p className="text-base font-medium text-left" data-testid={`text-reflection-q-${i}`}>{q}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Button
          onClick={onDone}
          className="w-full text-base"
          size="lg"
          data-testid="button-reflection-done"
        >
          I thought about it
        </Button>
      </motion.div>
    </motion.div>
  );
}
