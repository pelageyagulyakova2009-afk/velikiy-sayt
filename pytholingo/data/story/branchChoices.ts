import type { Cutscene } from "@/data/cutscenes";

export type StoryBranchChoice = "monitoring" | "archive";

export interface ComicChoice {
  id: string;
  label: string;
  branch: StoryBranchChoice;
}

export const BRANCH_CHOICE_LEVELS = [30, 80] as const;

export const BRANCH_CUTSCENES: Record<number, Cutscene> = {
  30: {
    id: "branch_choice_30",
    title: "Развилка · ур. 30",
    locationKey: "monitoring",
    panelStyle: "glitch",
    comicLayout: "split",
    lines: [
      {
        speaker: "professor",
        text: "NullReference разделил сеть. Два пути: зал мониторинга или архив данных. Куда идём?",
      },
      {
        speaker: "pelageechka",
        text: "Стажёр, выбор сейчас определит темы на следующих пяти уровнях!",
      },
      {
        speaker: "hacker",
        text: "[ NullReference ] Любой путь ведёт к нам. Выбирайте.",
      },
    ],
  },
  80: {
    id: "branch_choice_80",
    title: "Развилка · ур. 80",
    locationKey: "archive",
    panelStyle: "alarm",
    comicLayout: "split",
    lines: [
      {
        speaker: "professor",
        text: "Второй развилочный узел. Мониторинг атак или глубокий архив — реши сейчас.",
      },
      {
        speaker: "player",
        text: "NullReference ждёт ошибку. Не получит.",
      },
      {
        speaker: "pelageechka",
        text: "Пять уровней впереди зависят от твоего выбора!",
      },
    ],
  },
};

export const BRANCH_CHOICES: Record<number, ComicChoice[]> = {
  30: [
    { id: "monitoring", label: "Зал мониторинга — циклы и защита", branch: "monitoring" },
    { id: "archive", label: "Архив данных — списки и структуры", branch: "archive" },
  ],
  80: [
    { id: "monitoring", label: "Перехват атак — функции и try", branch: "monitoring" },
    { id: "archive", label: "Глубокий архив — dict и comprehension", branch: "archive" },
  ],
};

export function getBranchCutscene(level: number): Cutscene | undefined {
  return BRANCH_CUTSCENES[level];
}

export function getBranchChoices(level: number): ComicChoice[] {
  return BRANCH_CHOICES[level] ?? [];
}
