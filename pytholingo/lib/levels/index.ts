import beginnerData from "@/data/levels/beginner.json";
import intermediateData from "@/data/levels/intermediate.json";
import advancedData from "@/data/levels/advanced.json";
import type { ProfessorStatus } from "@/lib/storyProgress";
import type {
  GameLevel,
  Rank,
  Level,
  DialogueStep,
  StepType,
  TensionFactor,
  Helper,
  StoryHelper,
} from "./types";

export type {
  GameLevel,
  Rank,
  Level,
  DialogueStep,
  StepType,
  TensionFactor,
  Helper,
  StoryHelper,
  CheckpointTask,
} from "./types";

const beginner = beginnerData as GameLevel[];
const intermediate = intermediateData as GameLevel[];
const advanced = advancedData as GameLevel[];

export const allLevels: GameLevel[] = [...beginner, ...intermediate, ...advanced];

export const TOTAL_LEVELS = 150;
export const LEVELS_PER_RANK = 50;
export const CHECKPOINT_INTERVAL = 10;
export const SAGA_LEVELS = [50, 100, 150] as const;
export const BOSS_LEVELS = [50, 100, 135, 150] as const;

const RANK_LABELS: Record<Rank, string> = {
  beginner: "Начальный",
  intermediate: "Средний",
  advanced: "Продвинутый",
};

export function getRankLabel(rank: Rank): string {
  return RANK_LABELS[rank];
}

export function getTotalLevels(): number {
  return TOTAL_LEVELS;
}

export function getLevelById(id: number): GameLevel | undefined {
  return allLevels.find((l) => l.id === id);
}

/** Алиас для обратной совместимости */
export function getLevelByNumber(n: number): Level | undefined {
  const gl = getLevelById(n);
  if (!gl) return undefined;
  return gameLevelToLegacy(gl);
}

export function getRankForLevel(id: number): Rank {
  if (id <= 50) return "beginner";
  if (id <= 100) return "intermediate";
  return "advanced";
}

export function getRankBounds(rank: Rank): { start: number; end: number } {
  if (rank === "beginner") return { start: 1, end: 50 };
  if (rank === "intermediate") return { start: 51, end: 100 };
  return { start: 101, end: 150 };
}

export function getRankLevelCount(rank: Rank): number {
  const { start, end } = getRankBounds(rank);
  return end - start + 1;
}

export function getLevelInRank(id: number): number {
  const rank = getRankForLevel(id);
  const bounds = getRankBounds(rank);
  return id - bounds.start + 1;
}

export function getProfessorStatusForLevel(levelNumber: number): ProfessorStatus {
  if (levelNumber <= 100) return "free";
  if (levelNumber <= 120) return "locked";
  return "deleted";
}

export function getIntegrityDropAfterLevel(levelNumber: number): number {
  if (levelNumber % 10 === 0 && levelNumber > 0) return 5;
  if (levelNumber === 125) return 15;
  return 0;
}

/** Преобразует GameLevel в старый формат Level для совместимости */
export function gameLevelToLegacy(gl: GameLevel): Level {
  const codeStep: DialogueStep = {
    type: "code",
    text: gl.task,
    expectedOutput: {
      output: gl.expectedOutput || undefined,
      variables: gl.expectedVariables,
    },
    hints: [gl.hint],
  };

  const steps: DialogueStep[] = [];
  const storyText = gl.storyDialogue ?? gl.storyIntro;
  if (storyText) {
    steps.push({ type: "narration", text: storyText });
  }
  steps.push(codeStep);
  steps.push({ type: "complete", text: "Уровень пройден!" });

  return {
    number: gl.id,
    title: gl.title,
    description: gl.task,
    task: gl.task,
    hints: [gl.hint],
    dialogue: { steps },
    codeTemplate: gl.starterCode,
    solutionCode: gl.solution,
    tensionFactor: gl.tensionFactor,
    helper: gl.helper,
    timerSeconds: gl.timerSeconds,
    xpReward: gl.xpReward,
    lessonId: `level-${gl.id}`,
    backgroundSrc: getBackgroundForRank(gl.rank),
    theory: gl.theory,
    rank: gl.rank,
    isCheckpoint: gl.isCheckpoint,
    checkpointTasks: gl.checkpointTasks,
    storyIntro: gl.storyDialogue ?? gl.storyIntro,
  };
}

function getBackgroundForRank(rank: Rank): string {
  if (rank === "beginner") return "/game/bg-lab-pelageya.png";
  if (rank === "intermediate") return "/game/bg-lab-pelageya.png";
  return "/game/bg-lab-pelageya.png";
}

export const levels: Level[] = allLevels.map(gameLevelToLegacy);

export function getStepType(step: DialogueStep): StepType {
  if (step.type) return step.type;
  if (step.expectedOutput) return "code";
  return "narration";
}

/** Теория из пройденных уровней для глоссария */
export function getTheoryForCompletedLevels(completedIds: number[]): Array<{
  id: number;
  title: string;
  theory: string;
  rank: Rank;
  topic?: string;
}> {
  return completedIds
    .map((id) => getLevelById(id))
    .filter((l): l is GameLevel => !!l)
    .map((l) => ({
      id: l.id,
      title: l.title,
      theory: l.theory,
      rank: l.rank,
      topic: l.topic,
    }));
}
