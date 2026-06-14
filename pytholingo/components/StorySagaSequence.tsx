"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import ComicCutscenePlayer from "@/components/ComicCutscenePlayer";
import type { Cutscene } from "@/data/cutscenes";

interface StorySagaSequenceProps {
  scenes: Cutscene[];
  playerCharacterId?: string | null;
  selectedSkinId?: string | null;
  onComplete: () => void;
  onExplosion?: () => void;
  sagaMode?: boolean;
  darkMode?: boolean;
}

export default function StorySagaSequence({
  scenes,
  playerCharacterId = null,
  selectedSkinId = null,
  onComplete,
  onExplosion,
  sagaMode = true,
  darkMode = true,
}: StorySagaSequenceProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const scene = scenes[sceneIndex];

  const handleSceneDone = () => {
    if (sceneIndex < scenes.length - 1) {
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
          playerCharacterId={playerCharacterId}
          selectedSkinId={selectedSkinId}
          darkMode={darkMode}
          sagaMode={sagaMode}
          showLocationBackground
          onComplete={handleSceneDone}
          onExplosion={onExplosion}
        />
      )}
    </AnimatePresence>
  );
}
