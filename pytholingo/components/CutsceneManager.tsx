"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import ComicCutscenePlayer from "@/components/ComicCutscenePlayer";
import StorySagaSequence from "@/components/StorySagaSequence";
import {
  getCutscene,
  RANK_TRANSITION_CUTSCENES,
  STORY_BEAT_LEVELS,
} from "@/data/cutscenes";
import {
  getSagaMilestone,
  shouldPlaySagaEnter,
} from "@/data/story/sagaMilestones";
import {
  BRANCH_CHOICE_LEVELS,
  getBranchChoices,
  getBranchCutscene,
} from "@/data/story/branchChoices";
import { useProgress } from "@/components/ProgressProvider";

interface CutsceneManagerProps {
  levelNumber: number;
  onTransitionComplete?: () => void;
}

/**
 * Катсены при входе: переходы рангов, мини-сюжет каждые 5 уровней,
 * расширенные саги на уровнях 50, 100, 150, выбор ветки на 30/80.
 */
export default function CutsceneManager({
  levelNumber,
  onTransitionComplete,
}: CutsceneManagerProps) {
  const {
    storyState,
    markCutscenesSeen,
    triggerExplosion,
    setCutscenePlaying,
    claimBeatReward,
    setStoryBranchChoice,
    beginInfiltrationSelect,
  } = useProgress();

  const [activeId, setActiveId] = useState<string | null>(null);
  const [entrySagaLevel, setEntrySagaLevel] = useState<number | null>(null);
  const [branchLevel, setBranchLevel] = useState<number | null>(null);
  const entrySagaDismissedRef = useRef(false);

  const saga = getSagaMilestone(levelNumber);

  useEffect(() => {
    entrySagaDismissedRef.current = false;
    setEntrySagaLevel(null);
    setBranchLevel(null);
    setActiveId(null);
  }, [levelNumber]);

  useEffect(() => {
    if (
      saga &&
      shouldPlaySagaEnter(levelNumber, storyState.seenCutscenes) &&
      !entrySagaDismissedRef.current
    ) {
      setEntrySagaLevel(levelNumber);
      setCutscenePlaying(true);
      return;
    }

    if (!saga || !shouldPlaySagaEnter(levelNumber, storyState.seenCutscenes)) {
      setEntrySagaLevel(null);
    }

    const needsBranch =
      BRANCH_CHOICE_LEVELS.includes(levelNumber as 30 | 80) &&
      !storyState.storyBranch &&
      !storyState.seenCutscenes.includes(`branch_choice_${levelNumber}`);

    if (needsBranch) {
      setBranchLevel(levelNumber);
      setCutscenePlaying(true);
      return;
    }

    const cutsceneId =
      RANK_TRANSITION_CUTSCENES[levelNumber] ??
      STORY_BEAT_LEVELS[levelNumber];

    if (!cutsceneId) {
      setActiveId(null);
      if (!entrySagaLevel && !needsBranch) setCutscenePlaying(false);
      return;
    }
    if (saga && cutsceneId === saga.skipBeatId) {
      setActiveId(null);
      if (!entrySagaLevel) setCutscenePlaying(false);
      return;
    }
    if (storyState.seenCutscenes.includes(cutsceneId)) {
      setActiveId(null);
      if (!entrySagaLevel) setCutscenePlaying(false);
      return;
    }

    setActiveId(cutsceneId);
    setCutscenePlaying(true);
  }, [
    levelNumber,
    storyState.seenCutscenes,
    storyState.storyBranch,
    setCutscenePlaying,
    saga,
    entrySagaLevel,
  ]);

  const cutscene = activeId ? getCutscene(activeId) : null;
  const branchCutscene =
    branchLevel !== null ? getBranchCutscene(branchLevel) : null;
  const entrySaga = entrySagaLevel
    ? getSagaMilestone(entrySagaLevel)?.entrySaga
    : null;

  const finish = () => {
    if (activeId) {
      if (activeId.startsWith("beat_")) {
        claimBeatReward(activeId);
      }
      markCutscenesSeen([activeId]);
    }
    setActiveId(null);
    setCutscenePlaying(false);
    onTransitionComplete?.();
  };

  const finishEntrySaga = () => {
    if (!entrySagaLevel) return;
    const config = getSagaMilestone(entrySagaLevel);
    if (!config) return;

    entrySagaDismissedRef.current = true;
    setEntrySagaLevel(null);
    setCutscenePlaying(false);

    markCutscenesSeen([
      config.enterId,
      ...(config.extraMarkOnEnter ?? []),
    ]);

    if (
      entrySagaLevel === 100 &&
      storyState.infiltrationPhase === "none"
    ) {
      beginInfiltrationSelect();
    }

    onTransitionComplete?.();
  };

  const finishBranch = (branch: "monitoring" | "archive") => {
    if (!branchLevel) return;
    setStoryBranchChoice(branch);
    markCutscenesSeen([`branch_choice_${branchLevel}`]);
    setBranchLevel(null);
    setCutscenePlaying(false);
    onTransitionComplete?.();
  };

  return (
    <AnimatePresence>
      {entrySaga && entrySagaLevel !== null && (
        <StorySagaSequence
          key={`saga-entry-${entrySagaLevel}`}
          scenes={entrySaga}
          playerCharacterId={storyState.selectedCharacterId}
          selectedSkinId={storyState.selectedSkinId}
          darkMode={entrySagaLevel >= 100}
          onComplete={finishEntrySaga}
          onExplosion={triggerExplosion}
        />
      )}
      {branchCutscene && branchLevel !== null && entrySagaLevel === null && (
        <ComicCutscenePlayer
          key={`branch-${branchLevel}`}
          cutscene={branchCutscene}
          playerCharacterId={storyState.selectedCharacterId}
          selectedSkinId={storyState.selectedSkinId}
          showLocationBackground
          choices={getBranchChoices(branchLevel)}
          onChoice={(c) => finishBranch(c.branch!)}
          onComplete={() => {}}
          onExplosion={triggerExplosion}
        />
      )}
      {cutscene && entrySagaLevel === null && branchLevel === null && (
        <ComicCutscenePlayer
          key={activeId}
          cutscene={cutscene}
          playerCharacterId={storyState.selectedCharacterId}
          selectedSkinId={storyState.selectedSkinId}
          darkMode={levelNumber >= 100}
          sagaMode={
            activeId === "rank_intermediate" || activeId === "rank_advanced"
          }
          showLocationBackground={Boolean(cutscene.locationKey)}
          onComplete={finish}
          onExplosion={triggerExplosion}
        />
      )}
    </AnimatePresence>
  );
}
