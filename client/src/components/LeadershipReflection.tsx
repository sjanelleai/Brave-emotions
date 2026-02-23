import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Crown } from "lucide-react";
import { motion } from "framer-motion";

export default function LeadershipReflection({
  question,
  isTogether,
  onDone,
}: {
  question: string;
  isTogether: boolean;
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
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center"
      >
        <Crown className="w-10 h-10 text-amber-500" />
      </motion.div>

      <div>
        <h2 className="text-2xl font-bold mb-1" data-testid="text-leadership-header">Leadership Question</h2>
        <p className="text-sm text-muted-foreground">
          {isTogether ? "Talk about this together" : "Think about this"}
        </p>
      </div>

      <Card className="w-full">
        <CardContent className="p-6">
          <p className="text-lg font-bold leading-relaxed" data-testid="text-leadership-question">
            {question}
          </p>
        </CardContent>
      </Card>

      <Button
        onClick={onDone}
        className="w-full text-base"
        size="lg"
        data-testid="button-leadership-done"
      >
        {isTogether ? "We talked about it" : "I thought about it"}
      </Button>
    </motion.div>
  );
}
