/** Мини-катсены каждые 5 уровней (5, 10, 15, …, 150) */

import type { Cutscene } from "@/data/cutscenes";
import { ARC_BEATS_BY_LEVEL } from "@/data/story/arcBeats";

export const STORY_BEATS: Record<string, Cutscene> = Object.fromEntries(
  Object.values(ARC_BEATS_BY_LEVEL).map((beat) => [beat.id, beat])
);

/** Уровень → ID катсены (каждые 5) */
export const STORY_BEAT_LEVELS: Partial<Record<number, string>> = Object.fromEntries(
  Object.keys(ARC_BEATS_BY_LEVEL).map((level) => [
    Number(level),
    `beat_${level}`,
  ])
);

export function getStoryBeat(id: string): Cutscene | undefined {
  return STORY_BEATS[id];
}
