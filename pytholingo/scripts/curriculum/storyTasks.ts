/** Сюжетная обёртка заданий — лаборатория под атакой */

import { LEVELS_PER_RANK } from "./config";

const LAB_NODES = [
  "мониторинг",
  "периметр",
  "лог трафика",
  "дешифратор",
  "узел связи",
  "барьер",
  "агент",
  "туннель",
  "сервер",
  "резерв",
  "архив",
  "шлюз",
];

const ACT_INTRO: Record<"beginner" | "intermediate" | "advanced", string[]> = {
  beginner: [
    "Данил Евгеньевич поручает восстановить",
    "Пелагея просит починить",
    "Хакеры испортили",
    "Стажёр, спаси",
  ],
  intermediate: [
    "Профессор шепчет из кабинета: восстанови",
    "Пелагея ведёт оборону — чини",
    "Вуаль атакует",
    "Улика ведёт к",
  ],
  advanced: [
    "Пелагея одна держит фронт — восстанови",
    "Страж сбоит, почини",
    "Глитч в",
    "Финальный рывок: спаси",
  ],
};

export function getLabNode(levelId: number): string {
  return LAB_NODES[(levelId - 1) % LAB_NODES.length];
}

export function getStoryRank(
  levelId: number
): "beginner" | "intermediate" | "advanced" {
  if (levelId <= LEVELS_PER_RANK) return "beginner";
  if (levelId <= LEVELS_PER_RANK * 2) return "intermediate";
  return "advanced";
}

function storyHook(levelId: number): string {
  const rank = getStoryRank(levelId);
  const node = getLabNode(levelId);
  const hooks = ACT_INTRO[rank];
  const hook = hooks[(levelId - 1) % hooks.length];
  return `${hook} узел «${node}»`;
}

/** Оборачивает текст задания в сюжет лаборатории */
export function frameTaskWithStory(
  levelId: number,
  task: string
): string {
  const stripped = task.replace(/^Узел \d+:\s*/i, "").trim();
  const lower =
    stripped.charAt(0).toLowerCase() + stripped.slice(1).replace(/\.$/, "");
  return `Узел ${levelId}: ${storyHook(levelId)}. ${lower}.`;
}
