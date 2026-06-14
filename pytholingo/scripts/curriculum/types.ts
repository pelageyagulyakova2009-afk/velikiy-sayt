/** Типы спирального курса Pytholingo */

export type Tier = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type ExerciseMode = "write" | "debug" | "extend";

export type Rank = "beginner" | "intermediate" | "advanced";

export interface Exercise {
  task: string;
  starterCode: string;
  expectedOutput: string;
  expectedVariables?: Record<string, unknown>;
  solution: string;
  hint: string;
  title?: string;
}

export interface LevelSpec {
  topic: string;
  tier: Tier;
  /** Уникальный индекс варианта внутри topic+tier */
  variant: number;
  isCheckpoint?: boolean;
  isBoss?: boolean;
  exerciseMode?: ExerciseMode;
}

export interface ResolvedLevel {
  spec: LevelSpec;
  exercise: Exercise;
  levelId: number;
}
