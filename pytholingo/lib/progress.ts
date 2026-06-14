import type { Lesson } from "./lessons";
import type { Rank } from "@/lib/levels/types";
import { getRankForLevel, getTotalLevels } from "@/lib/levels";

export interface UserProgress {
  xp: number;
  streak: number;
  lastActiveDate: string;
  completedLessons: string[];
  completedLevels: number[];
  currentLevel: number;
  rank: Rank;
  version?: number;
  editorTutorialSeen?: boolean;
  seenTheoryTopics?: string[];
  autoCheckEnabled?: boolean;
  playTimeSeconds?: number;
  /** Unix ms — до этого момента открыты все уровни */
  unlockAllUntil?: number | null;
}

const STORAGE_KEY = "pytholingo_progress";
const PROGRESS_VERSION = 4;

/** Дефолт для SSR (без localStorage) — совпадает с первым рендером клиента */
export const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  streak: 0,
  lastActiveDate: "",
  completedLessons: [],
  completedLevels: [],
  currentLevel: 1,
  rank: "beginner",
  version: PROGRESS_VERSION,
  editorTutorialSeen: false,
  seenTheoryTopics: [],
  autoCheckEnabled: true,
  playTimeSeconds: 0,
  unlockAllUntil: null,
};

/** Конвертирует lesson-0N в номер уровня */
function lessonIdToLevel(lessonId: string): number | null {
  const m = lessonId.match(/^lesson-(\d+)$/);
  if (m) return parseInt(m[1], 10);
  const m2 = lessonId.match(/^level-(\d+)$/);
  if (m2) return parseInt(m2[1], 10);
  return null;
}

function computeCurrentLevel(completedLevels: number[]): number {
  if (completedLevels.length === 0) return 1;
  const max = Math.max(...completedLevels);
  return Math.min(max + 1, getTotalLevels());
}

/** Миграция v2 → v3: lesson IDs → completedLevels */
function migrateProgress(raw: Partial<UserProgress>): UserProgress {
  const merged: UserProgress = { ...DEFAULT_PROGRESS, ...raw };

  if ((merged.version ?? 1) < 3) {
    const fromLessons = (merged.completedLessons ?? [])
      .map(lessonIdToLevel)
      .filter((n): n is number => n !== null);

    const existing = merged.completedLevels ?? [];
    const combined = [...new Set([...existing, ...fromLessons])].sort(
      (a, b) => a - b
    );

    merged.completedLevels = combined;
    merged.currentLevel = computeCurrentLevel(combined);

    for (const id of combined) {
      const lessonId = `level-${id}`;
      if (!merged.completedLessons.includes(lessonId)) {
        merged.completedLessons.push(lessonId);
      }
      const legacyId = `lesson-${String(id).padStart(2, "0")}`;
      if (id <= 10 && !merged.completedLessons.includes(legacyId)) {
        merged.completedLessons.push(legacyId);
      }
    }

    merged.rank = getCurrentRank(merged);
    merged.version = PROGRESS_VERSION;
  }

  if ((merged.version ?? 1) < 4) {
    merged.playTimeSeconds = merged.playTimeSeconds ?? 0;
    merged.version = PROGRESS_VERSION;
  }

  if (!merged.completedLevels) merged.completedLevels = [];
  if (!merged.currentLevel) merged.currentLevel = 1;
  if (!merged.rank) merged.rank = getCurrentRank(merged);
  if (merged.playTimeSeconds == null) merged.playTimeSeconds = 0;
  if (merged.unlockAllUntil === undefined) merged.unlockAllUntil = null;
  if (merged.unlockAllUntil && merged.unlockAllUntil <= Date.now()) {
    merged.unlockAllUntil = null;
  }

  return merged;
}

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function getToday(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function getProgress(): UserProgress {
  if (!isBrowser()) return { ...DEFAULT_PROGRESS };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    return migrateProgress({ ...DEFAULT_PROGRESS, ...JSON.parse(raw) });
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: UserProgress): void {
  if (!isBrowser()) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function recordDailyVisit(): UserProgress {
  const progress = getProgress();
  const today = getToday();

  if (progress.lastActiveDate === today) {
    return progress;
  }

  if (progress.lastActiveDate === yesterday()) {
    progress.streak += 1;
  } else if (progress.lastActiveDate === "") {
    progress.streak = 1;
  } else {
    progress.streak = 1;
  }

  progress.lastActiveDate = today;
  saveProgress(progress);
  return progress;
}

export function getLevel(xp: number): number {
  return Math.floor(xp / 100) + 1;
}

export function getCurrentRank(progress?: UserProgress): Rank {
  const p = progress ?? getProgress();
  const level = p.currentLevel || 1;
  return getRankForLevel(level);
}

export function isLevelCompleted(levelId: number): boolean {
  return getProgress().completedLevels.includes(levelId);
}

export function isUnlockAllActive(progress?: UserProgress): boolean {
  const p = progress ?? getProgress();
  const until = p.unlockAllUntil;
  if (!until) return false;
  if (until <= Date.now()) return false;
  return true;
}

export function getUnlockAllRemainingSeconds(progress?: UserProgress): number {
  const p = progress ?? getProgress();
  const until = p.unlockAllUntil;
  if (!until) return 0;
  return Math.max(0, Math.ceil((until - Date.now()) / 1000));
}

export function grantUnlockAll(minutes: number, progress?: UserProgress): UserProgress {
  const p = progress ? { ...progress } : getProgress();
  p.unlockAllUntil = Date.now() + minutes * 60 * 1000;
  p.version = PROGRESS_VERSION;
  saveProgress(p);
  return p;
}

export function clearUnlockAll(): UserProgress {
  const p = getProgress();
  p.unlockAllUntil = null;
  saveProgress(p);
  return p;
}

export function isLevelUnlocked(levelId: number, progress?: UserProgress): boolean {
  const p = progress ?? getProgress();
  if (isUnlockAllActive(p)) return levelId >= 1 && levelId <= getTotalLevels();
  return levelId <= p.currentLevel;
}

export function unlockNextLevel(): UserProgress {
  const progress = getProgress();
  progress.currentLevel = Math.min(
    computeCurrentLevel(progress.completedLevels),
    getTotalLevels()
  );
  progress.rank = getCurrentRank(progress);
  saveProgress(progress);
  return progress;
}

export function isLessonCompleted(lessonId: string): boolean {
  const levelNum = lessonIdToLevel(lessonId);
  if (levelNum) return isLevelCompleted(levelNum);
  return getProgress().completedLessons.includes(lessonId);
}

export function isLessonUnlocked(lesson: Lesson, lessons: Lesson[]): boolean {
  if (!lesson.unlock_after) return true;
  const levelNum = lessonIdToLevel(lesson.unlock_after);
  if (levelNum) return isLevelCompleted(levelNum);
  return isLessonCompleted(lesson.unlock_after);
}

export function addBonusXp(amount: number): UserProgress {
  const progress = recordDailyVisit();
  progress.xp += Math.max(0, amount);
  saveProgress(progress);
  return progress;
}

export function completeLevel(levelId: number, xpReward: number): UserProgress {
  const progress = recordDailyVisit();

  if (!progress.completedLevels.includes(levelId)) {
    progress.completedLevels.push(levelId);
    progress.completedLevels.sort((a, b) => a - b);

    const lessonId = `level-${levelId}`;
    if (!progress.completedLessons.includes(lessonId)) {
      progress.completedLessons.push(lessonId);
    }

    progress.xp += Math.max(5, xpReward);
    progress.currentLevel = computeCurrentLevel(progress.completedLevels);
    progress.rank = getCurrentRank(progress);
    progress.version = PROGRESS_VERSION;
    saveProgress(progress);
  }

  return progress;
}

export function completeLesson(lessonId: string, xpReward: number): UserProgress {
  const levelNum = lessonIdToLevel(lessonId);
  if (levelNum) return completeLevel(levelNum, xpReward);

  const progress = recordDailyVisit();
  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
    progress.xp += Math.max(5, xpReward);
    progress.version = PROGRESS_VERSION;
    saveProgress(progress);
  }
  return progress;
}

export function getLessonStatus(
  lesson: Lesson,
  lessons: Lesson[]
): "locked" | "available" | "completed" {
  if (isLessonCompleted(lesson.id)) return "completed";
  if (isLessonUnlocked(lesson, lessons)) return "available";
  return "locked";
}

export function getContinueLesson(
  lessons: Lesson[],
  progress?: UserProgress
): Lesson | null {
  const p = progress ?? getProgress();
  const current = p.currentLevel;
  const match = lessons.find((l) => {
    const n = lessonIdToLevel(l.id);
    return n === current;
  });
  if (match && isLessonUnlocked(match, lessons)) return match;

  for (const lesson of lessons) {
    if (!isLessonCompleted(lesson.id) && isLessonUnlocked(lesson, lessons)) {
      return lesson;
    }
  }
  return null;
}

export function markEditorTutorialSeen(): UserProgress {
  const progress = getProgress();
  progress.editorTutorialSeen = true;
  saveProgress(progress);
  return progress;
}

export function addSeenTheoryTopic(topic: string): UserProgress {
  const progress = getProgress();
  if (!progress.seenTheoryTopics) progress.seenTheoryTopics = [];
  if (!progress.seenTheoryTopics.includes(topic)) {
    progress.seenTheoryTopics.push(topic);
    saveProgress(progress);
  }
  return progress;
}

export function resetProgress(): UserProgress {
  const fresh = { ...DEFAULT_PROGRESS, unlockAllUntil: null };
  saveProgress(fresh);
  return fresh;
}

export function addPlayTime(seconds: number): UserProgress {
  if (seconds <= 0) return getProgress();
  const progress = getProgress();
  progress.playTimeSeconds = (progress.playTimeSeconds ?? 0) + seconds;
  progress.version = PROGRESS_VERSION;
  saveProgress(progress);
  return progress;
}

export function formatUnlockRemaining(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function formatPlayTime(seconds: number): string {
  const total = Math.max(0, Math.floor(seconds));
  if (total < 60) return `${total} сек`;
  const minutes = Math.floor(total / 60);
  if (minutes < 60) return `${minutes} мин`;
  const hours = Math.floor(minutes / 60);
  const rem = minutes % 60;
  return rem > 0 ? `${hours} ч ${rem} мин` : `${hours} ч`;
}
