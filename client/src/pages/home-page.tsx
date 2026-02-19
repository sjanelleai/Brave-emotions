import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Home from "@/components/Home";
import TrainFlow from "@/components/TrainFlow";
import ParentMode from "@/components/ParentMode";

type AppView = "home" | "train" | "parent";

export default function HomePage() {
  const [view, setView] = useState<AppView>("home");

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {view === "home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Home
              onStartTrain={() => setView("train")}
              onOpenParent={() => setView("parent")}
            />
          </motion.div>
        )}

        {view === "train" && (
          <motion.div
            key="train"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
          >
            <TrainFlow onDone={() => setView("home")} />
          </motion.div>
        )}

        {view === "parent" && (
          <motion.div
            key="parent"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen flex items-start justify-center pt-8"
          >
            <ParentMode onBack={() => setView("home")} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
