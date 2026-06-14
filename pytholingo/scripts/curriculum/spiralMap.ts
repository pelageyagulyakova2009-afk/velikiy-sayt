/**
 * Спиральная карта 150 уровней.
 * Stepik: лёгкое → сложное. Сюжет: лаборатория под атакой.
 */

import { TOTAL_LEVELS } from "./config";
import type { LevelSpec } from "./types";
import {
  getStepikExerciseMode,
  getStepikTier,
  getStepikTopic,
  getStepikVariant,
  isBossLevel,
} from "./stepikSpiral";

function buildSpiralMap(): LevelSpec[] {
  const specs: LevelSpec[] = [];

  for (let id = 1; id <= TOTAL_LEVELS; id++) {
    if (id % 10 === 0) {
      specs.push({
        topic: "checkpoint",
        tier: 1,
        variant: 0,
        isCheckpoint: true,
        isBoss: isBossLevel(id),
      });
      continue;
    }

    let topic = getStepikTopic(id);
    if (isBossLevel(id)) {
      topic = "boss_combo";
    }

    specs.push({
      topic,
      tier: getStepikTier(id),
      variant: getStepikVariant(id),
      exerciseMode: getStepikExerciseMode(id),
      isBoss: isBossLevel(id),
    });
  }

  return specs;
}

/** Индекс 0 = уровень 1 */
export const SPIRAL_MAP: LevelSpec[] = buildSpiralMap();

export function getLevelSpec(levelId: number): LevelSpec {
  return SPIRAL_MAP[levelId - 1];
}

/** ID уровней для crisis checkpoint (5 из последних 9) */
export function getReviewLevelIds(checkpointId: number): number[] {
  const start = checkpointId - 9;
  return [start, start + 2, start + 4, start + 6, start + 8];
}
