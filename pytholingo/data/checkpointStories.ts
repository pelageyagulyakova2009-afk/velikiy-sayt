/** Сюжет после прохождения каждого 10-го уровня (с участием игрока) */

import type { Cutscene } from "@/data/cutscenes";
import { ARC_CHECKPOINTS_BY_LEVEL } from "@/data/story/arcCheckpoints";

export { getCheckpointIntro } from "@/data/story/arcCheckpoints";

export const CHECKPOINT_STORIES: Record<string, Cutscene> = Object.fromEntries(
  Object.values(ARC_CHECKPOINTS_BY_LEVEL).map((story) => [story.id, story])
);

export const CHECKPOINT_COMPLETE_LEVELS: Partial<Record<number, string>> =
  Object.fromEntries(
    Object.keys(ARC_CHECKPOINTS_BY_LEVEL).map((level) => [
      Number(level),
      `checkpoint_${level}`,
    ])
  );

export function getCheckpointStory(id: string): Cutscene | undefined {
  return CHECKPOINT_STORIES[id];
}
