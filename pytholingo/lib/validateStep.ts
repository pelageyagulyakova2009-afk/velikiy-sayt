import type { DialogueStep } from "@/levels";
import type { GameLevel } from "@/lib/levels/types";
import type { ExecuteResult } from "@/lib/runPython";
import { formatExecuteOutput } from "@/lib/runPython";

/** Проверка шага с кодом: вывод и/или переменные */
export function validateCodeStep(
  step: DialogueStep,
  result: ExecuteResult
): boolean {
  if (result.error || !step.expectedOutput) return false;

  const expected = step.expectedOutput;
  const output = formatExecuteOutput(result).trim();

  if (expected.output !== undefined && expected.output !== "") {
    if (output !== expected.output.trim()) return false;
  }

  if (expected.variables && result.variables) {
    for (const [key, exp] of Object.entries(expected.variables)) {
      const actual = result.variables[key];
      if (actual === undefined) return false;

      if (typeof exp === "string" && ["string", "number", "boolean"].includes(exp)) {
        const typeMap: Record<string, string> = {
          string: "string",
          number: "number",
          boolean: "boolean",
        };
        if (typeof actual !== typeMap[exp]) return false;
        continue;
      }

      if (JSON.stringify(actual) !== JSON.stringify(exp)) return false;
    }
  }

  return true;
}

/** Проверка GameLevel или checkpoint-задания */
export function validateGameLevel(
  expectedOutput: string,
  expectedVariables: Record<string, unknown> | undefined,
  result: ExecuteResult
): boolean {
  if (result.error) return false;

  const output = formatExecuteOutput(result).trim();

  if (expectedOutput && expectedOutput !== "") {
    if (output !== expectedOutput.trim()) return false;
  }

  if (expectedVariables && result.variables) {
    for (const [key, exp] of Object.entries(expectedVariables)) {
      const actual = result.variables[key];
      if (actual === undefined) return false;
      if (JSON.stringify(actual) !== JSON.stringify(exp)) return false;
    }
  }

  return true;
}

export function validateLevel(level: GameLevel, result: ExecuteResult): boolean {
  return validateGameLevel(
    level.expectedOutput,
    level.expectedVariables,
    result
  );
}
