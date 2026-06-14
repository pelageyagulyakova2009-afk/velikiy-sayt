/** Метаданные тем спирального курса */

import { LEVELS_PER_RANK } from "./config";
import type { Rank } from "./types";

export const TOPIC_TITLES: Record<string, string> = {
  print: "Команда print",
  variables: "Переменные",
  strings: "Строки",
  numbers: "Числа",
  if: "Условие if",
  if_else: "Условие else",
  elif: "Цепочка elif",
  lists: "Списки",
  list_methods: "Методы списков",
  for: "Цикл for",
  while: "Цикл while",
  comments: "Комментарии",
  len: "Функция len",
  string_concat: "Склейка строк",
  functions: "Функции def",
  dict: "Словари",
  strings_split: "Строки и split",
  slices: "Срезы",
  comprehension: "List comprehension",
  try: "try/except",
  boolean: "Логика and/or",
  enumerate: "Функция enumerate",
  recursion: "Рекурсия",
  lambda: "Lambda",
  map_filter: "map и filter",
  classes: "Классы",
  json: "Данные JSON",
  files: "Работа с текстом",
  tuples: "Кортежи",
  input_io: "Ввод input",
  range: "Функция range",
  math_ops: "Математика Python",
  break_continue: "break и continue",
  mini_project: "Мини-проект Stepik",
  boss_combo: "Босс-испытание",
  checkpoint: "Мини-проверка",
};

/** Ключ теории в theoryContent.ts */
export const TOPIC_THEORY_KEY: Record<string, string> = {
  print: "print",
  variables: "variables",
  strings: "strings",
  numbers: "numbers",
  if: "if",
  if_else: "if",
  elif: "if",
  lists: "lists",
  list_methods: "lists",
  for: "for",
  while: "while",
  comments: "comments",
  len: "len",
  string_concat: "strings",
  functions: "functions",
  dict: "dict",
  strings_split: "strings_split",
  slices: "slices",
  comprehension: "comprehension",
  try: "try",
  boolean: "boolean",
  enumerate: "enumerate",
  recursion: "recursion",
  lambda: "lambda",
  map_filter: "map_filter",
  classes: "classes",
  json: "json",
  files: "files",
  tuples: "tuples",
  input_io: "print",
  range: "for",
  math_ops: "numbers",
  break_continue: "while",
  mini_project: "functions",
  boss_combo: "functions",
};

export function getLevelTitle(topic: string, tier: number, inRank: number): string {
  const base = TOPIC_TITLES[topic] ?? topic;
  return `${base} · шаг ${inRank}`;
}

export function getRank(levelId: number): Rank {
  if (levelId <= LEVELS_PER_RANK) return "beginner";
  if (levelId <= LEVELS_PER_RANK * 2) return "intermediate";
  return "advanced";
}
