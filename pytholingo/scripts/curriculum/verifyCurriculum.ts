/**
 * Проверка спирального курса: уникальность заданий, решения, длина кода.
 * Запуск: npm run test:curriculum
 */
import { spawnSync } from "child_process";
import path from "path";
import { TOTAL_LEVELS } from "./config";
import {
  countCodeLines,
  getTargetSolutionLines,
} from "./codeProgression";
import { SPIRAL_MAP, getLevelSpec } from "./spiralMap";
import { getExerciseForLevel } from "./exerciseBank";
import { getRank } from "./topics";

const ROOT = path.join(__dirname, "..", "..");
const PYTHON = path.join(ROOT, "scripts", "execute_python.py");

interface PythonResult {
  output: string;
  error?: boolean;
  variables?: Record<string, unknown>;
}

function runPython(code: string): PythonResult {
  const proc = spawnSync("python3", [PYTHON], {
    input: JSON.stringify({ code }),
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024,
  });
  if (proc.error || proc.status !== 0) {
    return { output: proc.stderr || proc.stdout || "spawn failed", error: true };
  }
  try {
    return JSON.parse(proc.stdout) as PythonResult;
  } catch {
    return { output: proc.stdout, error: true };
  }
}

function normalizeOutput(s: string): string {
  return s.replace(/\r\n/g, "\n").trimEnd();
}

function main(): void {
  const errors: string[] = [];
  const tasks = new Map<string, number>();
  const topicTierHistory = new Map<string, number>();
  let lastRank = "";

  for (let id = 1; id <= TOTAL_LEVELS; id++) {
    const rank = getRank(id);
    if (rank !== lastRank) {
      topicTierHistory.clear();
      lastRank = rank;
    }

    const spec = getLevelSpec(id);
    if (spec.isCheckpoint) continue;

    const ex = getExerciseForLevel(id, spec);

    if (tasks.has(ex.task)) {
      errors.push(`Дубликат task на ур. ${id} и ${tasks.get(ex.task)}: ${ex.task.slice(0, 60)}...`);
    } else {
      tasks.set(ex.task, id);
    }

    const prevTier = topicTierHistory.get(spec.topic) ?? 0;
    if (spec.tier < prevTier) {
      errors.push(
        `Тема ${spec.topic}: tier ${spec.tier} на ур. ${id} после tier ${prevTier}`
      );
    }
    topicTierHistory.set(spec.topic, Math.max(prevTier, spec.tier));

    const target = getTargetSolutionLines(id);
    const lines = countCodeLines(ex.solution);
    if (lines < target - 2 || lines > target + 3) {
      errors.push(
        `Ур. ${id}: solution ${lines} строк, ожидалось ~${target} (допуск [${target - 2}, ${target + 3}])`
      );
    }

    const result = runPython(ex.solution);
    if (result.error) {
      errors.push(`Ур. ${id}: solution error — ${result.output}`);
      continue;
    }
    if (normalizeOutput(result.output) !== normalizeOutput(ex.expectedOutput)) {
      errors.push(
        `Ур. ${id}: output mismatch\n  expected: ${JSON.stringify(ex.expectedOutput)}\n  got: ${JSON.stringify(result.output)}`
      );
    }

    if (ex.expectedVariables) {
      for (const [key, expected] of Object.entries(ex.expectedVariables)) {
        const actual = result.variables?.[key];
        if (JSON.stringify(actual) !== JSON.stringify(expected)) {
          errors.push(`Ур. ${id}: variable ${key} expected ${expected}, got ${actual}`);
        }
      }
    }
  }

  for (let id = 10; id <= TOTAL_LEVELS; id += 10) {
    const reviewIds = [id - 9, id - 6, id - 3];
    const mainSpec = getLevelSpec(id);
    if (!mainSpec.isCheckpoint) continue;

    for (const refId of reviewIds) {
      const refSpec = getLevelSpec(refId);
      const ex = getExerciseForLevel(refId, refSpec);
      const result = runPython(ex.solution);
      if (result.error) {
        errors.push(`Checkpoint ${id} review ${refId}: solution error`);
      } else if (normalizeOutput(result.output) !== normalizeOutput(ex.expectedOutput)) {
        errors.push(`Checkpoint ${id} review ${refId}: output mismatch`);
      }
    }
  }

  const rankCounts = { beginner: 0, intermediate: 0, advanced: 0 };
  for (let id = 1; id <= TOTAL_LEVELS; id++) {
    if (!getLevelSpec(id).isCheckpoint) {
      rankCounts[getRank(id)]++;
    }
  }

  console.log(`Проверено ${tasks.size} уникальных заданий.`);
  console.log(`  beginner: ${rankCounts.beginner}, intermediate: ${rankCounts.intermediate}, advanced: ${rankCounts.advanced}`);

  if (errors.length > 0) {
    console.error(`\nОшибки (${errors.length}):`);
    errors.slice(0, 30).forEach((e) => console.error(`  - ${e}`));
    if (errors.length > 30) console.error(`  ... и ещё ${errors.length - 30}`);
    process.exit(1);
  }

  console.log("OK: все проверки пройдены.");
}

main();
