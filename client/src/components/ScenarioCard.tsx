import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, AlertTriangle, Lightbulb } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Scenario, ScenarioOption } from "@/data/scenarios";
import type { ResponseType } from "@/lib/storage";

const responseConfig: Record<ResponseType, { label: string; color: string; darkColor: string; icon: typeof CheckCircle }> = {
  passive: { label: "Too Quiet", color: "hsl(38, 75%, 55%)", darkColor: "hsl(38, 75%, 25%)", icon: AlertTriangle },
  aggressive: { label: "Too Loud", color: "hsl(0, 65%, 48%)", darkColor: "hsl(0, 65%, 28%)", icon: XCircle },
  brave: { label: "Brave", color: "hsl(174, 58%, 39%)", darkColor: "hsl(174, 58%, 20%)", icon: CheckCircle },
};

export default function ScenarioCard({
  scenario,
  onChoice,
}: {
  scenario: Scenario;
  onChoice: (type: ResponseType) => void;
}) {
  const [selected, setSelected] = useState<ResponseType | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  function handleSelect(type: ResponseType) {
    if (selected) return;
    setSelected(type);
    setShowFeedback(true);
  }

  function handleContinue() {
    if (selected) {
      onChoice(selected);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full max-w-md mx-auto"
    >
      <div className="text-center mb-6">
        <Badge variant="outline" className="mb-4 text-xs" data-testid="badge-scenario-label">
          What would you do?
        </Badge>
        <h2 className="text-2xl font-bold mb-2" data-testid="text-scenario-question">{scenario.text}</h2>
        <p className="text-sm text-muted-foreground" data-testid="text-scenario-context">{scenario.context}</p>
      </div>

      <div className="flex flex-col gap-3 mb-6">
        {scenario.options.map((option: ScenarioOption) => {
          const config = responseConfig[option.type];
          const isSelected = selected === option.type;
          const isDisabled = selected !== null && !isSelected;

          return (
            <motion.div
              key={option.type}
              whileTap={!selected ? { scale: 0.98 } : {}}
            >
              <Card
                className={`cursor-pointer transition-all duration-300 ${
                  isDisabled ? "opacity-40" : ""
                } ${isSelected ? "ring-2" : ""}`}
                style={isSelected ? { 
                  borderColor: config.color,
                  ringColor: config.color,
                  boxShadow: `0 0 0 2px ${config.color}30`
                } : {}}
                onClick={() => handleSelect(option.type)}
                data-testid={`card-option-${option.type}`}
              >
                <CardContent className="p-4 flex items-center gap-3">
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    >
                      <config.icon
                        className="w-6 h-6 shrink-0"
                        style={{ color: config.color }}
                      />
                    </motion.div>
                  )}
                  <span className="text-base font-medium flex-1" data-testid={`text-option-${option.type}`}>{option.text}</span>
                  {isSelected && (
                    <Badge
                      variant="secondary"
                      className="text-xs shrink-0"
                      style={{ color: config.color }}
                      data-testid={`badge-result-${option.type}`}
                    >
                      {config.label}
                    </Badge>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {showFeedback && selected && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="mb-6" style={{ borderColor: responseConfig[selected].color + "40" }}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{ backgroundColor: responseConfig[selected].color + "20" }}
                  >
                    <Lightbulb className="w-4 h-4" style={{ color: responseConfig[selected].color }} />
                  </div>
                  <div>
                    {selected === "brave" ? (
                      <p className="text-sm font-medium" style={{ color: responseConfig.brave.color }} data-testid="text-feedback-brave">
                        Great choice!
                      </p>
                    ) : (
                      <p className="text-sm font-medium text-muted-foreground" data-testid="text-feedback-other">
                        {selected === "passive" ? "It's okay to speak up!" : "Let's try calmer words."}
                      </p>
                    )}
                    <p className="text-sm text-muted-foreground mt-1" data-testid="text-why-brave">{scenario.whyBrave}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={handleContinue}
              className="w-full text-base"
              size="lg"
              data-testid="button-continue-scenario"
            >
              Continue
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
