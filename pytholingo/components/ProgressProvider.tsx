"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  addPlayTime as addPlayTimeStorage,
  completeLevel as completeLevelStorage,
  addBonusXp,
  DEFAULT_PROGRESS,
  getLevel,
  getProgress,
  getCurrentRank,
  recordDailyVisit,
  clearUnlockAll,
  getUnlockAllRemainingSeconds,
  grantUnlockAll,
  isUnlockAllActive,
  resetProgress as resetProgressStorage,
  type UserProgress,
} from "@/lib/progress";
import {
  applyIntegrityDrop,
  DEFAULT_STORY,
  enqueuePendingCutscenes,
  getStoryState,
  markCutsceneSeen,
  markCutscenesSeen,
  completeCharacterIntro as completeCharacterIntroStorage,
  markPrologueComplete,
  markStoryComplete,
  resetStoryState as resetStoryStateStorage,
  setProfessorStatus,
  setSelectedCharacter as setSelectedCharacterStorage,
  setSelectedSkin as setSelectedSkinStorage,
  rewardBeat,
  restoreIntegrity,
  addArtifact,
  setStoryBranch,
  enableNewGamePlus,
  refreshUnlockedSkins,
  beginInfiltrationSelect as beginInfiltrationSelectStorage,
  setSelectedHacker as setSelectedHackerStorage,
  advanceInfiltrationProgress,
  blowCover as blowCoverStorage,
  type StoryState,
  type ProfessorStatus,
  type StoryBranch,
} from "@/lib/storyProgress";
import {
  getIntegrityDropAfterLevel,
  getProfessorStatusForLevel,
  getTotalLevels,
} from "@/lib/levels";
import type { Rank } from "@/lib/levels/types";
import type { Lesson } from "@/lib/lessons";
import type { CharacterId } from "@/data/playableCharacters";
import type { HackerId } from "@/data/story/hackers";
import { LEVEL_COMPLETE_CUTSCENES } from "@/data/cutscenes";
import { getArtifactForCheckpoint } from "@/data/story/artifacts";
import { applyXpBonus, getIntegrityMultiplier } from "@/lib/characterBonuses";
import VictoryModal from "@/components/VictoryModal";
import PendingCutsceneHost from "@/components/PendingCutsceneHost";

export interface VictoryInfo {
  lessonId: string;
  lessonTitle: string;
  xpEarned: number;
  nextLessonRoute: string | null;
  nextLessonTitle: string | null;
  leveledUp: boolean;
  newLevel: number;
  levelNumber: number;
}

interface ProgressContextValue {
  progress: UserProgress;
  storyState: StoryState;
  level: number;
  rank: Rank;
  currentLevel: number;
  completedLevels: number[];
  lessons: Lesson[];
  isCutscenePlaying: boolean;
  professorStatus: ProfessorStatus;
  explosionActive: boolean;
  refreshProgress: () => void;
  refreshStory: () => void;
  setCutscenePlaying: (v: boolean) => void;
  completeLevelAndRefresh: (
    levelId: number,
    xpReward: number,
    levelTitle?: string
  ) => boolean;
  completeLessonAndRefresh: (
    lessonId: string,
    xpReward: number,
    lessonTitle?: string,
    levelNumber?: number
  ) => boolean;
  onLevelCompleted: (levelNumber: number) => void;
  markCutsceneSeen: (id: string) => void;
  markCutscenesSeen: (ids: string[]) => void;
  markPrologueComplete: () => void;
  setSelectedCharacter: (id: CharacterId) => void;
  setSelectedSkin: (skinId: string) => void;
  completeCharacterIntro: () => void;
  triggerExplosion: () => void;
  drainIntegrity: (amount: number, freeRetryAvailable?: boolean) => void;
  claimBeatReward: (beatId: string) => void;
  setStoryBranchChoice: (branch: StoryBranch) => void;
  beginInfiltrationSelect: () => void;
  setSelectedHacker: (id: HackerId) => void;
  advanceInfiltration: () => void;
  blowCover: (amount?: number) => void;
  startNewGamePlus: () => void;
  syncProfessorForLevel: (levelNumber: number) => void;
  getCurrentRank: () => Rank;
  unlockNextLevel: () => void;
  victory: VictoryInfo | null;
  dismissVictory: () => void;
  resetGame: () => void;
  addPlayTime: (seconds: number) => void;
  hasActiveSave: () => boolean;
  isUnlockAllActive: boolean;
  unlockAllRemainingSeconds: number;
  grantUnlockAllLevels: (minutes?: number) => void;
  /** true после чтения localStorage — до этого редиректы небезопасны */
  isStorageReady: boolean;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used within ProgressProvider");
  }
  return ctx;
}

export default function ProgressProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [progress, setProgress] = useState<UserProgress>(DEFAULT_PROGRESS);
  const [storyState, setStoryState] = useState<StoryState>(DEFAULT_STORY);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [victory, setVictory] = useState<VictoryInfo | null>(null);
  const [isCutscenePlaying, setCutscenePlaying] = useState(false);
  const [explosionActive, setExplosionActive] = useState(false);
  const [unlockAllRemainingSeconds, setUnlockAllRemainingSeconds] = useState(0);
  const [isStorageReady, setIsStorageReady] = useState(false);

  const refreshProgress = useCallback(() => {
    setProgress(getProgress());
  }, []);

  const refreshStory = useCallback(() => {
    setStoryState(getStoryState());
  }, []);

  useEffect(() => {
    const updated = recordDailyVisit();
    setProgress(updated);
    setStoryState(getStoryState());
    setUnlockAllRemainingSeconds(getUnlockAllRemainingSeconds(updated));
    setIsStorageReady(true);

    fetch("/api/lessons")
      .then((res) => res.json())
      .then((data: { lessons: Lesson[] }) => setLessons(data.lessons))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const tick = () => {
      const p = getProgress();
      if (isUnlockAllActive(p)) {
        setUnlockAllRemainingSeconds(getUnlockAllRemainingSeconds(p));
      } else if (p.unlockAllUntil) {
        setProgress(clearUnlockAll());
        setUnlockAllRemainingSeconds(0);
      } else {
        setUnlockAllRemainingSeconds(0);
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [progress.unlockAllUntil]);

  const triggerExplosion = useCallback(() => {
    setExplosionActive(true);
    setTimeout(() => setExplosionActive(false), 2500);
  }, []);

  const drainIntegrity = useCallback(
    (amount: number, freeRetryAvailable = false) => {
      if (amount <= 0) return;
      const charId = getStoryState().selectedCharacterId;
      const adjusted = Math.max(
        0,
        Math.round(amount * getIntegrityMultiplier(charId, freeRetryAvailable))
      );
      if (adjusted <= 0) return;
      setStoryState(applyIntegrityDrop(adjusted));
    },
    []
  );

  const claimBeatReward = useCallback((beatId: string) => {
    const state = getStoryState();
    if (state.rewardedBeats.includes(beatId)) return;
    setStoryState(rewardBeat(beatId));
    setStoryState(restoreIntegrity(5));
    setProgress(addBonusXp(5));
  }, []);

  const setStoryBranchChoice = useCallback((branch: StoryBranch) => {
    setStoryState(setStoryBranch(branch));
  }, []);

  const beginInfiltrationSelectHandler = useCallback(() => {
    setStoryState(beginInfiltrationSelectStorage());
  }, []);

  const setSelectedHackerHandler = useCallback((id: HackerId) => {
    setStoryState(setSelectedHackerStorage(id));
  }, []);

  const advanceInfiltrationHandler = useCallback(() => {
    setStoryState(advanceInfiltrationProgress());
  }, []);

  const blowCoverHandler = useCallback((amount = 1) => {
    setStoryState(blowCoverStorage(amount));
  }, []);

  const startNewGamePlus = useCallback(() => {
    setStoryState(enableNewGamePlus());
    setProgress(resetProgressStorage());
    setVictory(null);
  }, []);

  const syncProfessorForLevel = useCallback((levelNumber: number) => {
    const status = getProfessorStatusForLevel(levelNumber);
    setStoryState((prev) => {
      if (prev.professorStatus === status) return prev;
      return setProfessorStatus(status);
    });
  }, []);

  const markCutsceneSeenHandler = useCallback((id: string) => {
    const next = markCutsceneSeen(id);
    setStoryState(next);
  }, []);

  const markCutscenesSeenHandler = useCallback((ids: string[]) => {
    const next = markCutscenesSeen(ids);
    setStoryState(next);
  }, []);

  const markPrologueCompleteHandler = useCallback(() => {
    setStoryState(markPrologueComplete());
  }, []);

  const setSelectedCharacterHandler = useCallback((id: CharacterId) => {
    setStoryState(setSelectedCharacterStorage(id));
  }, []);

  const setSelectedSkinHandler = useCallback((skinId: string) => {
    setStoryState(setSelectedSkinStorage(skinId));
  }, []);

  const completeCharacterIntroHandler = useCallback(() => {
    setStoryState(completeCharacterIntroStorage());
  }, []);

  const onLevelCompleted = useCallback((levelNumber: number) => {
    const drop = getIntegrityDropAfterLevel(levelNumber);
    if (drop > 0) {
      const charId = getStoryState().selectedCharacterId;
      const adjusted = Math.round(drop * getIntegrityMultiplier(charId, false));
      setStoryState(applyIntegrityDrop(adjusted));
    }

    const status = getProfessorStatusForLevel(levelNumber);
    setStoryState(setProfessorStatus(status));

    const toQueue: string[] = [];
    if (levelNumber % 10 === 0) {
      toQueue.push(`checkpoint_${levelNumber}`);
      const artifact = getArtifactForCheckpoint(levelNumber);
      if (artifact) {
        setStoryState(addArtifact(artifact.id));
      }
    }
    const rankCutscene = LEVEL_COMPLETE_CUTSCENES[levelNumber];
    if (rankCutscene) {
      toQueue.push(rankCutscene);
    }
    if (toQueue.length > 0) {
      setStoryState(enqueuePendingCutscenes(toQueue));
      setCutscenePlaying(true);
    }

    if (levelNumber >= getTotalLevels()) {
      setStoryState(markStoryComplete());
    }
  }, []);

  const completeLevelAndRefresh = useCallback(
    (levelId: number, xpReward: number, levelTitle?: string): boolean => {
      const before = getProgress();
      const wasCompleted = before.completedLevels.includes(levelId);
      const oldXpLevel = getLevel(before.xp);

      if (wasCompleted) {
        refreshProgress();
        return false;
      }

      const charId = getStoryState().selectedCharacterId;
      const boostedXp = applyXpBonus(xpReward, charId);
      const after = completeLevelStorage(levelId, boostedXp);
      setProgress(after);
      setStoryState(refreshUnlockedSkins(levelId));
      onLevelCompleted(levelId);

      const newXpLevel = getLevel(after.xp);
      const title = levelTitle ?? `Уровень ${levelId}`;
      const nextId = levelId < getTotalLevels() ? levelId + 1 : null;

      setVictory({
        lessonId: `level-${levelId}`,
        lessonTitle: title,
        xpEarned: Math.max(5, boostedXp),
        nextLessonRoute: nextId ? `/game/${nextId}` : "/rank",
        nextLessonTitle: nextId ? `Уровень ${nextId}` : null,
        leveledUp: newXpLevel > oldXpLevel,
        newLevel: newXpLevel,
        levelNumber: levelId,
      });

      return true;
    },
    [refreshProgress, onLevelCompleted]
  );

  const completeLessonAndRefresh = useCallback(
    (
      lessonId: string,
      xpReward: number,
      lessonTitle?: string,
      levelNumber?: number
    ): boolean => {
      const m = lessonId.match(/(?:lesson-|level-)(\d+)/);
      const id = levelNumber ?? (m ? parseInt(m[1], 10) : null);
      if (id) return completeLevelAndRefresh(id, xpReward, lessonTitle);
      return false;
    },
    [completeLevelAndRefresh]
  );

  const dismissVictory = useCallback(() => setVictory(null), []);

  const unlockNextLevelHandler = useCallback(() => {
    refreshProgress();
  }, [refreshProgress]);

  const resetGameHandler = useCallback(() => {
    setProgress(resetProgressStorage());
    setStoryState(resetStoryStateStorage());
    setVictory(null);
    setCutscenePlaying(false);
    setExplosionActive(false);
  }, []);

  const addPlayTimeHandler = useCallback((seconds: number) => {
    setProgress(addPlayTimeStorage(seconds));
  }, []);

  const hasActiveSaveHandler = useCallback(() => {
    return getStoryState().characterSelectComplete;
  }, []);

  const grantUnlockAllLevelsHandler = useCallback((minutes = 15) => {
    const next = grantUnlockAll(minutes);
    setProgress(next);
    setUnlockAllRemainingSeconds(getUnlockAllRemainingSeconds(next));
  }, []);

  const unlockAllActive = isUnlockAllActive(progress);

  const value = useMemo(
    () => ({
      progress,
      storyState,
      level: getLevel(progress.xp),
      rank: progress.rank,
      currentLevel: progress.currentLevel,
      completedLevels: progress.completedLevels,
      lessons,
      isCutscenePlaying,
      professorStatus: storyState.professorStatus,
      explosionActive,
      refreshProgress,
      refreshStory,
      setCutscenePlaying,
      completeLevelAndRefresh,
      completeLessonAndRefresh,
      onLevelCompleted,
      markCutsceneSeen: markCutsceneSeenHandler,
      markCutscenesSeen: markCutscenesSeenHandler,
      markPrologueComplete: markPrologueCompleteHandler,
      setSelectedCharacter: setSelectedCharacterHandler,
      setSelectedSkin: setSelectedSkinHandler,
      completeCharacterIntro: completeCharacterIntroHandler,
      triggerExplosion,
      drainIntegrity,
      claimBeatReward,
      setStoryBranchChoice,
      beginInfiltrationSelect: beginInfiltrationSelectHandler,
      setSelectedHacker: setSelectedHackerHandler,
      advanceInfiltration: advanceInfiltrationHandler,
      blowCover: blowCoverHandler,
      startNewGamePlus,
      syncProfessorForLevel,
      getCurrentRank: () => getCurrentRank(progress),
      unlockNextLevel: unlockNextLevelHandler,
      victory,
      dismissVictory,
      resetGame: resetGameHandler,
      addPlayTime: addPlayTimeHandler,
      hasActiveSave: hasActiveSaveHandler,
      isUnlockAllActive: unlockAllActive,
      unlockAllRemainingSeconds,
      grantUnlockAllLevels: grantUnlockAllLevelsHandler,
      isStorageReady,
    }),
    [
      progress,
      storyState,
      lessons,
      isCutscenePlaying,
      isStorageReady,
      explosionActive,
      refreshProgress,
      refreshStory,
      completeLevelAndRefresh,
      completeLessonAndRefresh,
      onLevelCompleted,
      markCutsceneSeenHandler,
      markCutscenesSeenHandler,
      markPrologueCompleteHandler,
      setSelectedCharacterHandler,
      setSelectedSkinHandler,
      completeCharacterIntroHandler,
      triggerExplosion,
      drainIntegrity,
      claimBeatReward,
      setStoryBranchChoice,
      beginInfiltrationSelectHandler,
      setSelectedHackerHandler,
      advanceInfiltrationHandler,
      blowCoverHandler,
      startNewGamePlus,
      syncProfessorForLevel,
      unlockNextLevelHandler,
      victory,
      dismissVictory,
      resetGameHandler,
      addPlayTimeHandler,
      hasActiveSaveHandler,
      unlockAllActive,
      unlockAllRemainingSeconds,
      grantUnlockAllLevelsHandler,
    ]
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
      <VictoryModal />
      <PendingCutsceneHost />
    </ProgressContext.Provider>
  );
}
