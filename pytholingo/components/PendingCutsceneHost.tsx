"use client";

import { useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import ComicCutscenePlayer from "@/components/ComicCutscenePlayer";
import StorySagaSequence from "@/components/StorySagaSequence";
import { FLASHBACKS_BY_LEVEL } from "@/data/story/flashbacks";
import { getCutscene } from "@/data/cutscenes";
import {
  getSagaMilestone,
  shouldPlaySagaExit,
} from "@/data/story/sagaMilestones";
import { useProgress } from "@/components/ProgressProvider";

/** Глобальная очередь катсен после победы на уровне */
export default function PendingCutsceneHost() {
  const {
    storyState,
    victory,
    markCutscenesSeen,
    setCutscenePlaying,
    triggerExplosion,
  } = useProgress();

  const pendingId = storyState.pendingCutscene;
  const alreadySeen =
    pendingId && storyState.seenCutscenes.includes(pendingId);

  const checkpointLevel =
    pendingId?.startsWith("checkpoint_") ?
      Number(pendingId.replace("checkpoint_", ""))
    : null;

  const sagaForCheckpoint =
    checkpointLevel ? getSagaMilestone(checkpointLevel) : undefined;

  const shouldPlayExitSaga =
    Boolean(sagaForCheckpoint) &&
    Boolean(checkpointLevel) &&
    shouldPlaySagaExit(checkpointLevel!, storyState.seenCutscenes) &&
    !victory;

  const exitScenes = useMemo(() => {
    if (!shouldPlayExitSaga || !checkpointLevel) return null;
    const config = getSagaMilestone(checkpointLevel);
    if (!config) return null;
    const flashback = FLASHBACKS_BY_LEVEL[checkpointLevel];
    return flashback ? [...config.exitSaga, flashback] : config.exitSaga;
  }, [shouldPlayExitSaga, checkpointLevel]);

  const cutscene =
    pendingId && !alreadySeen && !victory && !shouldPlayExitSaga
      ? getCutscene(pendingId)
      : null;

  const finishExitSaga = () => {
    if (!checkpointLevel) return;
    const config = getSagaMilestone(checkpointLevel);
    if (!config) return;

    setCutscenePlaying(false);

    const ids = [
      config.exitId,
      ...(config.extraMarkOnExit ?? []),
      ...(config.markFinaleOnExit ? ["finale_interpol"] : []),
    ];
    markCutscenesSeen(ids);
  };

  return (
    <AnimatePresence>
      {exitScenes && checkpointLevel !== null && (
        <StorySagaSequence
          key={`saga-exit-${checkpointLevel}`}
          scenes={exitScenes}
          playerCharacterId={storyState.selectedCharacterId}
          selectedSkinId={storyState.selectedSkinId}
          darkMode={checkpointLevel >= 100}
          onComplete={finishExitSaga}
          onExplosion={triggerExplosion}
        />
      )}
      {cutscene && !shouldPlayExitSaga && (
        <ComicCutscenePlayer
          key={pendingId}
          cutscene={cutscene}
          playerCharacterId={storyState.selectedCharacterId}
          selectedSkinId={storyState.selectedSkinId}
          darkMode={pendingId?.startsWith("checkpoint_") ?? false}
          sagaMode={
            pendingId === "rank_intermediate" || pendingId === "rank_advanced"
          }
          showLocationBackground={Boolean(cutscene.locationKey)}
          onComplete={() => {
            if (pendingId) markCutscenesSeen([pendingId]);
            setCutscenePlaying(false);
          }}
          onExplosion={triggerExplosion}
        />
      )}
    </AnimatePresence>
  );
}
