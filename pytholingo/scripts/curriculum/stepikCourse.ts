/**
 * Структура курса Stepik «Поколение Python»
 * https://stepik.org/course/58852 · https://stepik.org/course/68343
 */

import { LEVELS_PER_RANK, TOTAL_LEVELS } from "./config";

export const STEPIK_BEGINNER_COURSE = {
  id: 58852,
  title: "Поколение Python: курс для начинающих",
  url: "https://stepik.org/course/58852",
  authors: "Баюн, Куликов",
} as const;

export const STEPIK_ADVANCED_COURSE = {
  id: 68343,
  title: "Поколение Python: курс для продвинутых",
  url: "https://stepik.org/course/68343",
} as const;

export interface StepikModule {
  id: number;
  title: string;
  topics: string;
  levelFrom: number;
  levelTo: number;
}

/** Ранг 1: Stepik 58852 модули 1–8 → уровни 1–50 */
export const STEPIK_BEGINNER_MODULES: StepikModule[] = [
  { id: 1, title: "Ввод-вывод данных", topics: "print, input, переменные", levelFrom: 1, levelTo: 6 },
  { id: 2, title: "Условный оператор", topics: "if, else, elif", levelFrom: 7, levelTo: 12 },
  { id: 3, title: "Типы данных", topics: "int, float, str, math", levelFrom: 13, levelTo: 17 },
  { id: 4, title: "Циклы for и while", topics: "range, break, continue", levelFrom: 18, levelTo: 23 },
  { id: 5, title: "Строковый тип данных", topics: "индексы, срезы, методы", levelFrom: 24, levelTo: 28 },
  { id: 6, title: "Списки", topics: "list, методы, сортировка", levelFrom: 29, levelTo: 34 },
  { id: 7, title: "Разогрев", topics: "циклы, списки, условия", levelFrom: 35, levelTo: 39 },
  { id: 8, title: "Мини-проекты", topics: "угадайка, пароль, шифр", levelFrom: 40, levelTo: 50 },
];

/** Ранг 2: конец 58852 + 68343 модули 1–6 → уровни 51–100 */
export const STEPIK_INTERMEDIATE_MODULES: StepikModule[] = [
  { id: 9, title: "Функции", topics: "def, return, область видимости", levelFrom: 51, levelTo: 58 },
  { id: 10, title: "Словари и коллекции", topics: "dict, set, tuple", levelFrom: 59, levelTo: 66 },
  { id: 11, title: "Строки и обработка", topics: "split, join, comprehension", levelFrom: 67, levelTo: 74 },
  { id: 12, title: "Ошибки и логика", topics: "try/except, and/or", levelFrom: 75, levelTo: 82 },
  { id: 13, title: "Comprehension", topics: "list/dict comprehension", levelFrom: 83, levelTo: 90 },
  { id: 14, title: "Мини-проекты", topics: "шифр, пароль, парсинг", levelFrom: 91, levelTo: 100 },
];

/** Ранг 3: 68343 модули 7–11 → уровни 101–150 */
export const STEPIK_ADVANCED_MODULES: StepikModule[] = [
  { id: 15, title: "Файлы и JSON", topics: "files, json, tuples", levelFrom: 101, levelTo: 108 },
  { id: 16, title: "Рекурсия и lambda", topics: "recursion, lambda", levelFrom: 109, levelTo: 116 },
  { id: 17, title: "map/filter и классы", topics: "map, filter, classes", levelFrom: 117, levelTo: 124 },
  { id: 18, title: "ООП и структуры", topics: "classes, json", levelFrom: 125, levelTo: 132 },
  { id: 19, title: "Автоматизация", topics: "files, парсинг логов", levelFrom: 133, levelTo: 140 },
  { id: 20, title: "Финальные испытания", topics: "комбо-задачи, IP хакеров", levelFrom: 141, levelTo: TOTAL_LEVELS },
];

export function getStepikModule(levelId: number): StepikModule | null {
  const all = [
    ...STEPIK_BEGINNER_MODULES,
    ...STEPIK_INTERMEDIATE_MODULES,
    ...STEPIK_ADVANCED_MODULES,
  ];
  return all.find((m) => levelId >= m.levelFrom && levelId <= m.levelTo) ?? null;
}

export function getStepikLevelTitle(
  levelId: number,
  topicTitle: string,
  inRank: number
): string {
  const mod = getStepikModule(levelId);
  if (!mod) return `${topicTitle} · шаг ${inRank}`;
  return `Stepik ${mod.id}: ${topicTitle} · ${inRank}`;
}
