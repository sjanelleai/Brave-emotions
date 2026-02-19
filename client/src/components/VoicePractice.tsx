import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mic, Volume2, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function VoicePractice({
  braveScript,
  onDone,
}: {
  braveScript: string;
  onDone: () => void;
}) {
  const [practiced, setPracticed] = useState(false);
  const [attempts, setAttempts] = useState(0);

  function handlePractice() {
    setAttempts((a) => a + 1);
    setPracticed(true);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center gap-6 text-center w-full max-w-md mx-auto"
    >
      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
        <Volume2 className="w-10 h-10 text-primary" />
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-2" data-testid="text-voice-title">Say Your Brave Words</h2>
        <p className="text-muted-foreground text-sm">
          Read these words out loud in your strongest, calmest voice.
        </p>
      </div>

      <Card className="w-full">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <Mic className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Your Brave Script</span>
          </div>
          <p className="text-xl font-bold leading-relaxed" data-testid="text-brave-script">
            "{braveScript}"
          </p>
        </CardContent>
      </Card>

      <div className="flex flex-col items-center gap-2 w-full">
        <div className="flex items-center gap-3 text-sm text-muted-foreground mb-2">
          <span>Tips:</span>
          <Badge variant="outline" className="text-xs">Stand tall</Badge>
          <Badge variant="outline" className="text-xs">Speak clearly</Badge>
          <Badge variant="outline" className="text-xs">Be calm</Badge>
        </div>
      </div>

      {!practiced ? (
        <motion.div className="w-full" whileTap={{ scale: 0.98 }}>
          <Button
            onClick={handlePractice}
            className="w-full text-base"
            size="lg"
            data-testid="button-i-practiced"
          >
            <Mic className="w-5 h-5 mr-2" />
            I Said It Out Loud!
          </Button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-4 w-full"
        >
          <div className="flex items-center gap-2 text-primary">
            <CheckCircle className="w-6 h-6" />
            <span className="font-semibold" data-testid="text-practice-confirmed">Great job!</span>
          </div>

          <div className="flex gap-3 w-full">
            <Button
              variant="outline"
              onClick={() => setPracticed(false)}
              className="flex-1"
              data-testid="button-try-again"
            >
              Try Again
            </Button>
            <Button
              onClick={onDone}
              className="flex-1"
              data-testid="button-continue-voice"
            >
              Done
            </Button>
          </div>

          {attempts > 1 && (
            <p className="text-xs text-muted-foreground" data-testid="text-attempt-count">
              You practiced {attempts} time{attempts > 1 ? "s" : ""}. Each time builds your courage!
            </p>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
