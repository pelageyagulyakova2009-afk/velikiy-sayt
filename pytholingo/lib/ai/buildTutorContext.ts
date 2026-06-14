import { getLevelById } from "@/lib/levels";
import { answerOfflineQuestion } from "./offlineAnswers";
import type { TutorMode } from "./providers/types";

export interface TutorContextInput {
  levelId: number;
  userCode: string;
  lastOutput?: string;
  hintLevel?: number;
  checkpointIndex?: number;
}

export function buildTutorContextBlock(input: TutorContextInput): string {
  const level = getLevelById(input.levelId);
  if (!level) {
    return "Уровень не найден.";
  }

  const task =
    level.isCheckpoint && level.checkpointTasks?.length
      ? level.checkpointTasks[input.checkpointIndex ?? 0]?.task ?? level.task
      : level.task;

  const staticHint =
    level.isCheckpoint && level.checkpointTasks?.length
      ? level.checkpointTasks[input.checkpointIndex ?? 0]?.hint ?? level.hint
      : level.hint;

  const theoryExcerpt = (level.theory ?? "").slice(0, 1200);

  const parts = [
    `Уровень: ${input.levelId}`,
    `Ранг: ${level.rank}`,
    `Тема: ${level.topic ?? "python"}`,
    `Задание: ${task}`,
    `Статичная подсказка (уже показана): ${staticHint}`,
    `Теория (кратко):\n${theoryExcerpt}`,
    `Код ребёнка:\n${input.userCode || "(пусто)"}`,
  ];

  if (input.lastOutput?.trim()) {
    parts.push(`Последний вывод / ошибка:\n${input.lastOutput.trim()}`);
  }

  parts.push(`Уровень подсказки ИИ: ${input.hintLevel ?? 1}`);

  return parts.join("\n\n");
}

export function getFallbackHint(levelId: number, checkpointIndex = 0): string {
  const level = getLevelById(levelId);
  if (!level) {
    return "Попробуй ещё раз. Загляни в справку слева!";
  }
  if (level.isCheckpoint && level.checkpointTasks?.[checkpointIndex]) {
    return level.checkpointTasks[checkpointIndex].hint;
  }
  return level.hint;
}

export function getFallbackTheory(levelId: number): string {
  const level = getLevelById(levelId);
  if (!level?.theory) {
    return getFallbackHint(levelId);
  }
  const plain = level.theory
    .replace(/[#*`]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return plain.length > 500 ? `${plain.slice(0, 500)}…` : plain;
}

export function getOfflinePelageyaMessage(
  levelId: number,
  mode: TutorMode,
  checkpointIndex = 0,
  hintLevel = 1,
  userQuestion?: string,
  apiError = false
): string {
  if (mode === "ask" && userQuestion?.trim()) {
    const direct = answerOfflineQuestion(userQuestion);
    if (direct) return direct;
    if (apiError) {
      return "Сейчас не смогла ответить — нажми ещё раз через пару секунд. Или загляни в «Справку» сверху.";
    }
    return `Хороший вопрос! Сейчас ИИ не подключён — загляни в «Справку» сверху или попробуй: ${getFallbackHint(levelId, checkpointIndex)}`;
  }

  const hint = getFallbackHint(levelId, checkpointIndex);
  if (mode === "explain_theory") {
    return `Вот кратко из справки:\n\n${getFallbackTheory(levelId)}`;
  }
  if (hintLevel >= 2) {
    return `${hint}\n\nПодсказка ${hintLevel}: разбей задачу на шаги — сначала данные, потом вывод. Загляни в «Справку» сверху.`;
  }
  return hint;
}

export type { TutorMode };
