/** Типы уровней Pytholingo (150 уровней, 3 ранга) */

export type Rank = "beginner" | "intermediate" | "advanced";

export type TensionFactor = "none" | "warning" | "danger" | "explosion";

export type Helper = "professor" | "pelageechka" | "none";

/** Один мини-задание внутри checkpoint-уровня */
export interface CheckpointTask {
  task: string;
  starterCode: string;
  expectedOutput: string;
  expectedVariables?: Record<string, unknown>;
  solution: string;
  hint: string;
}

export interface GameLevel {
  id: number;
  rank: Rank;
  title: string;
  theory: string;
  task: string;
  starterCode: string;
  expectedOutput: string;
  expectedVariables?: Record<string, unknown>;
  solution: string;
  hint: string;
  tensionFactor: TensionFactor;
  helper: Helper;
  timerSeconds?: number;
  xpReward: number;
  isCheckpoint?: boolean;
  checkpointTasks?: CheckpointTask[];
  /** Сюжетная реплика персонажа (без кода и без ответа) */
  storyDialogue: string;
  /** ID мини-катсены при входе (уровни 5, 10, 15…) */
  storyBeatId?: string;
  /** @deprecated используй storyDialogue */
  storyIntro?: string;
  topic?: string;
}

/** Алиасы для обратной совместимости со старым levels.ts */
export type StoryHelper = Helper;
export type StepType = "narration" | "code" | "complete";

export interface DialogueStep {
  type?: StepType;
  text: string;
  expectedOutput?: {
    output?: string;
    variables?: Record<string, unknown>;
    expectedCode?: string;
  };
  hints?: string[];
  codeImport?: string;
}

export interface Dialogue {
  steps: DialogueStep[];
}

/** Устаревший интерфейс Level — адаптер из GameLevel */
export interface Level {
  number: number;
  title: string;
  description: string;
  task: string;
  hints: string[];
  dialogue: Dialogue;
  codeTemplate: string;
  solutionCode: string;
  tensionFactor: TensionFactor;
  helper: StoryHelper;
  timerSeconds?: number;
  xpReward: number;
  lessonId: string;
  backgroundSrc?: string;
  /** Новые поля из GameLevel */
  theory?: string;
  rank?: Rank;
  isCheckpoint?: boolean;
  checkpointTasks?: CheckpointTask[];
  storyDialogue?: string;
  storyIntro?: string;
}
