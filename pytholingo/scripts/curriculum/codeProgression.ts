import type { Tier } from "./types";

/** ур. 25 → 5 строк, ур. 50 → 10, ур. 100 → 20, ур. 150 → 30 */
export function getTargetSolutionLines(levelId: number): number {
  return Math.min(30, Math.max(1, Math.round(levelId / 5)));
}

/** Маппинг целевых строк → ветка сложности в генераторах */
export function getNgPlusTierBump(newGamePlus: boolean): number {
  return newGamePlus ? 1 : 0;
}

export function getEffectiveTier(levelId: number, newGamePlus = false): Tier {
  const bump = getNgPlusTierBump(newGamePlus);
  return Math.min(
    7,
    Math.max(1, Math.ceil(getTargetSolutionLines(levelId) / 4) + bump)
  ) as Tier;
}

export function countCodeLines(code: string): number {
  return code
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#")).length;
}

/** Добивает solution до целевой длины (только для проверки курса, не для редактора) */
export function padSolutionToTarget(
  solution: string,
  starterCode: string,
  levelId: number
): { solution: string; starterCode: string } {
  const target = getTargetSolutionLines(levelId);
  const minLines = Math.max(1, target - 2);
  const maxLines = target + 3;
  const current = countCodeLines(solution);
  if (current >= minLines && current <= maxLines) {
    return { solution, starterCode };
  }
  if (current > maxLines) {
    return { solution, starterCode };
  }

  const pad: string[] = [`_lvl = ${levelId}`];
  while (current + pad.length < minLines) {
    pad.push(`_step_${pad.length} = ${pad.length}`);
  }
  return {
    solution: `${pad.join("\n")}\n${solution}`,
    starterCode,
  };
}
