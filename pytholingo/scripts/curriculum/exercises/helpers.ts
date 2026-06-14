import type { Exercise } from "../types";

export function pick<T>(arr: T[], i: number): T {
  return arr[Math.abs(i) % arr.length];
}

/** Стабильный уникальный seed для уровня */
export function seed(levelId: number, variant = 0): number {
  return levelId * 17 + variant * 31;
}

export function ex(
  task: string,
  starterCode: string,
  expectedOutput: string,
  solution: string,
  hint: string,
  expectedVariables?: Record<string, unknown>
): Exercise {
  return { task, starterCode, expectedOutput, solution, hint, expectedVariables };
}

/** Префикс узла гарантирует уникальность формулировки задания */
export function nodeTask(levelId: number, task: string): string {
  const trimmed = task.endsWith(".") ? task.slice(0, -1) : task;
  return `Узел ${levelId}: ${trimmed}.`;
}
