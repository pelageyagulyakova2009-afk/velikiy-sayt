/** Ключевые сюжетные вехи */
export const STORY_MILESTONES = {
  50: "Взлом резервного копирования",
  100: "Штурм серверной · захват Данила",
  120: "Резерв 120 · фейковый взрыв · холодный архив",
  125: "Пожар в ядре сети",
  150: "Финал · Страж · Интерпол",
} as const;

export type MilestoneLevel = keyof typeof STORY_MILESTONES;

export function getMilestoneDescription(level: number): string | undefined {
  return STORY_MILESTONES[level as MilestoneLevel];
}

export function isMilestoneLevel(level: number): boolean {
  return level in STORY_MILESTONES;
}
