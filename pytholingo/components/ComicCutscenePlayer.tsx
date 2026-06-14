"use client";

import { motion } from "framer-motion";
import CutscenePlayer from "@/components/CutscenePlayer";
import MarvelComicPage from "@/components/MarvelComicPage";
import type { Cutscene } from "@/data/cutscenes";
import type { ComicChoice } from "@/data/story/branchChoices";
import { Button } from "@/components/ui/button";

interface ComicCutscenePlayerProps {
  cutscene: Cutscene;
  playerCharacterId?: string | null;
  selectedSkinId?: string | null;
  darkMode?: boolean;
  sagaMode?: boolean;
  showLocationBackground?: boolean;
  choices?: ComicChoice[];
  onChoice?: (choice: ComicChoice) => void;
  onComplete: () => void;
  onExplosion?: () => void;
}

function panelClass(style?: Cutscene["panelStyle"], layout?: Cutscene["comicLayout"]): string {
  const parts = ["comic-panel"];
  if (style === "glitch") parts.push("comic-glitch-border");
  if (style === "alarm") parts.push("comic-alarm-border");
  if (style === "calm") parts.push("comic-calm-border");
  if (layout === "split") parts.push("comic-split");
  if (layout === "full") parts.push("comic-full");
  if (style === "alarm") parts.push("comic-shake");
  return parts.join(" ");
}

export default function ComicCutscenePlayer({
  cutscene,
  playerCharacterId = null,
  selectedSkinId = null,
  darkMode = false,
  sagaMode = false,
  showLocationBackground = false,
  choices,
  onChoice,
  onComplete,
  onExplosion,
}: ComicCutscenePlayerProps) {
  const showChoices = Boolean(choices?.length && onChoice);
  const useMarvel = Boolean(cutscene.panels?.length);

  if (useMarvel) {
    return (
      <>
        <MarvelComicPage
          cutscene={cutscene}
          playerCharacterId={playerCharacterId}
          selectedSkinId={selectedSkinId}
          onComplete={showChoices ? () => {} : onComplete}
          onExplosion={onExplosion}
        />
        {showChoices && (
          <motion.div
            className="fixed bottom-8 left-1/2 z-[210] flex w-full max-w-lg -translate-x-1/2 flex-col gap-3 px-4"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            {choices!.map((choice) => (
              <Button
                key={choice.id}
                className="rounded-xl border-2 border-lab-sky/60 bg-zinc-900/90 py-6 text-base font-bold text-white hover:bg-lab-sky/20"
                onClick={() => onChoice!(choice)}
              >
                {choice.label}
              </Button>
            ))}
          </motion.div>
        )}
      </>
    );
  }

  return (
    <motion.div
      className={`fixed inset-0 z-[200] flex items-center justify-center ${panelClass(cutscene.panelStyle, cutscene.comicLayout)}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {cutscene.sfx === "bang" && (
        <motion.div className="comic-sfx comic-sfx-bang pointer-events-none">BANG!</motion.div>
      )}
      {cutscene.sfx === "whoosh" && (
        <motion.div className="comic-sfx comic-sfx-whoosh pointer-events-none">WHOOSH</motion.div>
      )}

      <div className="relative h-full w-full">
        <CutscenePlayer
          cutscene={cutscene}
          playerCharacterId={playerCharacterId}
          selectedSkinId={selectedSkinId}
          darkMode={darkMode}
          sagaMode={sagaMode}
          showLocationBackground={showLocationBackground}
          onComplete={showChoices ? () => {} : onComplete}
          onExplosion={onExplosion}
        />

        {showChoices && (
          <motion.div
            className="absolute bottom-8 left-1/2 z-[210] flex w-full max-w-lg -translate-x-1/2 flex-col gap-3 px-4"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {choices!.map((choice) => (
              <Button
                key={choice.id}
                className="rounded-xl border-2 border-lab-sky/60 bg-zinc-900/90 py-6 text-base font-bold text-white hover:bg-lab-sky/20"
                onClick={() => onChoice!(choice)}
              >
                {choice.label}
              </Button>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
