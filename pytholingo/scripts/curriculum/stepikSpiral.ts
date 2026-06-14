/**
 * 150 уровней = Stepik (лёгкое → сложное) + сюжет.
 * 135 упражнений + 15 checkpoint.
 */

import { BOSS_LEVELS, LEVELS_PER_RANK } from "./config";
import { getEffectiveTier } from "./codeProgression";
import type { ExerciseMode, Tier } from "./types";

function buildTopicList(
  modules: Array<{ count: number; topics: string[] }>
): string[] {
  const result: string[] = [];
  for (const mod of modules) {
    for (let i = 0; i < mod.count; i++) {
      result.push(mod.topics[i % mod.topics.length]);
    }
  }
  return result;
}

/** Ранг 1: Stepik 58852 — модули 1–8 (45 упражнений) */
const BEGINNER_TOPICS = buildTopicList([
  { count: 6, topics: ["print", "input_io", "variables", "strings", "numbers"] },
  { count: 6, topics: ["if", "if_else", "elif", "comments"] },
  { count: 5, topics: ["numbers", "strings", "math_ops", "string_concat"] },
  { count: 6, topics: ["for", "range", "while", "break_continue"] },
  { count: 5, topics: ["strings", "string_concat", "len"] },
  { count: 6, topics: ["lists", "list_methods", "for", "len"] },
  { count: 5, topics: ["for", "while", "lists", "if_else"] },
  { count: 6, topics: ["mini_project", "for", "lists", "string_concat"] },
]);

/** Ранг 2: Stepik 58852 финал + 68343 модули 1–6 (45) */
const INTERMEDIATE_TOPICS = buildTopicList([
  { count: 8, topics: ["functions", "dict", "try", "boolean", "enumerate"] },
  { count: 8, topics: ["dict", "strings_split", "slices", "comprehension"] },
  { count: 8, topics: ["comprehension", "strings_split", "slices", "try"] },
  { count: 7, topics: ["try", "functions", "dict", "mini_project"] },
  { count: 7, topics: ["boolean", "enumerate", "functions", "dict"] },
  { count: 7, topics: ["strings_split", "slices", "comprehension", "mini_project"] },
]);

/** Ранг 3: Stepik 68343 модули 7–11 + финал (45) */
const ADVANCED_TOPICS = buildTopicList([
  { count: 8, topics: ["files", "tuples", "json", "recursion", "lambda"] },
  { count: 8, topics: ["recursion", "lambda", "map_filter", "classes"] },
  { count: 8, topics: ["classes", "json", "files", "tuples"] },
  { count: 7, topics: ["map_filter", "recursion", "lambda", "mini_project"] },
  { count: 7, topics: ["files", "json", "classes", "tuples"] },
  { count: 7, topics: ["mini_project", "recursion", "lambda", "map_filter"] },
]);

function rankStart(levelId: number): number {
  if (levelId <= LEVELS_PER_RANK) return 1;
  if (levelId <= LEVELS_PER_RANK * 2) return LEVELS_PER_RANK + 1;
  return LEVELS_PER_RANK * 2 + 1;
}

function exerciseIndexInRank(levelId: number): number {
  const start = rankStart(levelId);
  let idx = 0;
  for (let id = start; id < levelId; id++) {
    if (id % 10 !== 0) idx++;
  }
  return idx;
}

function topicsForRank(levelId: number): string[] {
  if (levelId <= LEVELS_PER_RANK) return BEGINNER_TOPICS;
  if (levelId <= LEVELS_PER_RANK * 2) return INTERMEDIATE_TOPICS;
  return ADVANCED_TOPICS;
}

export function getStepikTopic(levelId: number): string {
  if (levelId % 10 === 0) return "checkpoint";
  const idx = exerciseIndexInRank(levelId);
  const topics = topicsForRank(levelId);
  return topics[idx] ?? "print";
}

export function getStepikTier(levelId: number): Tier {
  return getEffectiveTier(levelId);
}

export function getStepikExerciseMode(levelId: number): ExerciseMode {
  const pos = (levelId - 1) % 10;
  const block = Math.floor((levelId - 1) / 10);

  if (levelId <= LEVELS_PER_RANK) {
    if (block >= 2 && pos === 3) return "debug";
    if (block >= 4 && pos === 6) return "extend";
    return "write";
  }
  if (pos === 2 || pos === 8) return "debug";
  if (pos === 5 || pos === 7) return "extend";
  return "write";
}

export function getStepikVariant(levelId: number): number {
  const block = Math.floor((levelId - 1) / 10);
  const pos = (levelId - 1) % 10;
  return block * 9 + pos;
}

export function isBossLevel(levelId: number): boolean {
  return BOSS_LEVELS.has(levelId);
}
