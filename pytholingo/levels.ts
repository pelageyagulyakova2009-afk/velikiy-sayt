/**
 * Реэкспорт уровней из lib/levels (150 уровней, 3 ранга).
 * Сохранён для обратной совместимости импортов @/levels.
 */
export {
  levels,
  allLevels,
  getLevelByNumber,
  getLevelById,
  getTotalLevels,
  getRankForLevel,
  getRankBounds,
  getRankLabel,
  getLevelInRank,
  getProfessorStatusForLevel,
  getIntegrityDropAfterLevel,
  getStepType,
  gameLevelToLegacy,
  getTheoryForCompletedLevels,
  TOTAL_LEVELS,
} from "@/lib/levels";

export type {
  GameLevel,
  Rank,
  Level,
  DialogueStep,
  Dialogue,
  CheckpointTask,
  StepType,
  TensionFactor,
  Helper,
  StoryHelper,
} from "@/lib/levels/types";
