import type { Cutscene } from "@/data/cutscenes";
import {
  LEVEL_50_ENTRY_SAGA,
  LEVEL_50_EXIT_SAGA,
  LEVEL_50_SAGA_ENTER_ID,
  LEVEL_50_SAGA_EXIT_ID,
} from "@/data/story/level50Saga";
import {
  LEVEL_100_ENTRY_SAGA,
  LEVEL_100_EXIT_SAGA,
  LEVEL_100_SAGA_ENTER_ID,
  LEVEL_100_SAGA_EXIT_ID,
} from "@/data/story/level100Saga";
import {
  LEVEL_150_ENTRY_SAGA,
  LEVEL_150_EXIT_SAGA,
  LEVEL_150_SAGA_ENTER_ID,
  LEVEL_150_SAGA_EXIT_ID,
} from "@/data/story/level150Saga";

export interface SagaMilestoneConfig {
  level: number;
  enterId: string;
  exitId: string;
  entrySaga: Cutscene[];
  exitSaga: Cutscene[];
  skipBeatId: string;
  extraMarkOnEnter?: string[];
  extraMarkOnExit?: string[];
  markFinaleOnExit?: boolean;
  flashbackId?: string;
}

export const SAGA_MILESTONES: Record<number, SagaMilestoneConfig> = {
  50: {
    level: 50,
    enterId: LEVEL_50_SAGA_ENTER_ID,
    exitId: LEVEL_50_SAGA_EXIT_ID,
    entrySaga: LEVEL_50_ENTRY_SAGA,
    exitSaga: LEVEL_50_EXIT_SAGA,
    skipBeatId: "beat_50",
    extraMarkOnEnter: ["beat_50"],
    extraMarkOnExit: ["checkpoint_50", "flashback_50"],
    flashbackId: "flashback_50",
  },
  100: {
    level: 100,
    enterId: LEVEL_100_SAGA_ENTER_ID,
    exitId: LEVEL_100_SAGA_EXIT_ID,
    entrySaga: LEVEL_100_ENTRY_SAGA,
    exitSaga: LEVEL_100_EXIT_SAGA,
    skipBeatId: "beat_100",
    extraMarkOnEnter: ["beat_100"],
    extraMarkOnExit: ["checkpoint_100", "flashback_100"],
    flashbackId: "flashback_100",
  },
  150: {
    level: 150,
    enterId: LEVEL_150_SAGA_ENTER_ID,
    exitId: LEVEL_150_SAGA_EXIT_ID,
    entrySaga: LEVEL_150_ENTRY_SAGA,
    exitSaga: LEVEL_150_EXIT_SAGA,
    skipBeatId: "beat_150",
    extraMarkOnEnter: ["beat_150"],
    extraMarkOnExit: ["checkpoint_150"],
    markFinaleOnExit: true,
  },
};

export function getSagaMilestone(level: number): SagaMilestoneConfig | undefined {
  return SAGA_MILESTONES[level];
}

export function shouldPlaySagaEnter(
  level: number,
  seenCutscenes: string[]
): boolean {
  const saga = getSagaMilestone(level);
  return saga ? !seenCutscenes.includes(saga.enterId) : false;
}

export function shouldPlaySagaExit(
  checkpointLevel: number,
  seenCutscenes: string[]
): boolean {
  const saga = getSagaMilestone(checkpointLevel);
  return saga ? !seenCutscenes.includes(saga.exitId) : false;
}
