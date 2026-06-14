"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import ComicCutscenePlayer from "@/components/ComicCutscenePlayer";
import { PROLOGUE_SCENES } from "@/data/prologue";

interface PrologueSequenceProps {
  onComplete: () => void;
}

export default function PrologueSequence({ onComplete }: PrologueSequenceProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const scene = PROLOGUE_SCENES[sceneIndex];

  const handleSceneDone = () => {
    if (sceneIndex < PROLOGUE_SCENES.length - 1) {
      setSceneIndex((i) => i + 1);
      return;
    }
    onComplete();
  };

  return (
    <AnimatePresence>
      {scene && (
        <ComicCutscenePlayer
          key={scene.id}
          cutscene={scene}
          showLocationBackground={Boolean(scene.locationKey)}
          onComplete={handleSceneDone}
        />
      )}
    </AnimatePresence>
  );
}
