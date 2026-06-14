"use client";

import { AnimatePresence } from "framer-motion";
import ComicCutscenePlayer from "@/components/ComicCutscenePlayer";
import { getCharacterEpilogue } from "@/data/characterEpilogues";
import type { CharacterId } from "@/data/playableCharacters";
import { useProgress } from "@/components/ProgressProvider";

interface CharacterEpilogueProps {
  characterId: CharacterId;
  onComplete: () => void;
}

export default function CharacterEpilogue({
  characterId,
  onComplete,
}: CharacterEpilogueProps) {
  const { storyState } = useProgress();
  const cutscene = getCharacterEpilogue(characterId);

  return (
    <AnimatePresence>
      <ComicCutscenePlayer
        key={cutscene.id}
        cutscene={cutscene}
        playerCharacterId={characterId}
        selectedSkinId={storyState.selectedSkinId}
        showLocationBackground={Boolean(cutscene.locationKey)}
        onComplete={onComplete}
      />
    </AnimatePresence>
  );
}
