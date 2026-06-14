/** Шаблоны сюжетных реплик — без кода и без ответа */

import { getBeatPreview } from "../data/story/arcBeats";
import { getCheckpointIntro } from "../data/story/arcCheckpoints";
import { getMilestoneDescription } from "../data/story/milestones";

type Rank = "beginner" | "intermediate" | "advanced";

const NODES = [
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

function nodeName(id: number): string {
  return NODES[(id - 1) % NODES.length];
}

const TOPIC_STORY: Record<
  string,
  (id: number, rank: Rank, node: string) => string
> = {
  print: (id, rank, node) => {
    if (rank === "beginner")
      return `Данил Евгеньевич: «Хакеры испортили экран ${node}. Стажёр, задание справа — восстанови сигнал!»`;
    if (rank === "intermediate")
      return `Данил (из кабинета): «Меня заперли, но я слышу тебя. Узел «${node}» — задание в панели справа.»`;
    return `Пелагея: «Профессор молчит… Я держу оборону на «${node}». Смотри задание справа!»`;
  },
  variables: (id, rank, node) => {
    if (rank === "beginner")
      return `Пелагея: «Они стёрли переменные в ${node}! Данил Евгеньевич говорит — читай задание и действуй.»`;
    if (rank === "intermediate")
      return `Пелагея: «В ${node} пропали данные. Профессор шепчет: справка поможет, ответ — в твоей голове!»`;
    return `Пелагея: «${node} без питания… Задание справа — наш шанс!»`;
  },
  strings: (id, rank, node) =>
    rank === "advanced"
      ? `Пелагея: «Хакеры перепутали строки в ${node}. Задание — справа, я рядом!»`
      : `Данил Евгеньевич: «В ${node} перепутали текст. Задание в редакторе — разберись сам!»`,
  numbers: (id, rank, node) =>
    `Данил Евгеньевич: «Хакеры сломали счётчик в ${node}. Восстанови числа — задание справа.»`,
  if: (id, rank, node) =>
    `Пелагея: «В ${node} сработала ложная тревога. Нужно правильное условие — смотри задание!»`,
  lists: (id, rank, node) =>
    `Данил Евгеньевич: «Список файлов в ${node} перемешан. Задание справа — ты справишься!»`,
  for: (id, rank, node) =>
    `Пелагея: «Хакеры зациклили ${node}! Нужен цикл — задание в панели.»`,
  while: (id, rank, node) =>
    `Данил Евгеньевич: «${node} завис в цикле. Останови хаос — задание справа.»`,
  functions: (id, rank, node) =>
    `Пелагея: «Профессор заперт, но ${node} ждёт функцию. Задание — только справа!»`,
  dict: (id, rank, node) =>
    `Данил (тихо): «Словарь ключей в ${node} украден. Восстанови — задание в редакторе.»`,
  slices: (id, rank, node) =>
    `Пелагея: «Из ${node} вырезали куски данных. Задание справа!»`,
  comprehension: (id, rank, node) =>
    `Данил: «${node} — сложная структура. Справка объяснит, задание справа.»`,
  try: (id, rank, node) =>
    `Пелагея: «${node} падает с ошибками! Поймай их — задание в панели.»`,
  recursion: (id, rank, node) =>
    `Пелагея: «${node} развалился! Связи нет, но задание справа — наш рычаг.»`,
  lambda: (id, rank, node) =>
    `Пелагея: «Хакеры усложнили ${node}. Короткий код спасёт — смотри задание!»`,
  map_filter: (id, rank, node) =>
    `Пелагея: «В ${node} тысячи записей. Отфильтруй зло — задание справа!»`,
  classes: (id, rank, node) =>
    `Пелагея: «Нужен новый класс защиты для ${node}. Задание в редакторе!»`,
  json: (id, rank, node) =>
    `Пелагея: «IP хакеров спрятан в ${node}! Задание справа — близко к финалу!»`,
  files: (id, rank, node) =>
    `Пелагея: «Файл ${node} повреждён. Прочитай задание и чини данные!»`,
  comments: (id, rank, node) =>
    `Данил Евгеньевич: «В ${node} запутали код комментариями. Разберись — задание справа!»`,
  if_else: (id, rank, node) =>
    `Пелагея: «В ${node} сломали ветвление if/else. Восстанови логику — задание справа!»`,
  elif: (id, rank, node) =>
    `Данил Евгеньевич: «Хакеры перепутали приоритеты в ${node}. elif поможет — смотри задание!»`,
  len: (id, rank, node) =>
    `Пелагея: «Нужно посчитать данные в ${node}. Задание в панели справа!»`,
  list_methods: (id, rank, node) =>
    `Данил Евгеньевич: «Список в ${node} неполный. append и insert — твои инструменты!»`,
  string_concat: (id, rank, node) =>
    `Пелагея: «Строки в ${node} разорваны. Склей их — задание справа!»`,
  boolean: (id, rank, node) =>
    `Данил: «Логика ${node} нарушена. and/or/not — задание в редакторе!»`,
  enumerate: (id, rank, node) =>
    `Пелагея: «Нумерация в ${node} сбита. enumerate выручит — задание справа!»`,
  tuples: (id, rank, node) =>
    `Пелагея: «Координаты ${node} в кортеже. Задание справа — почти финал!»`,
  boss_combo: (id, rank, node) =>
    `Пелагея: «Босс-узел ${node}! Комбинируй всё, чему научился — задание справа!»`,
  input_io: (id, rank, node) =>
  rank === "beginner"
    ? `Данил Евгеньевич: «Хакеры перехватили ввод в ${node}. Восстанови приём данных — задание справа!»`
    : `Пелагея: «В ${node} нет ответа оператора. input() ждёт тебя — смотри задание!»`,
  range: (id, rank, node) =>
    `Пелагея: «В ${node} зациклили счётчик. range() и for помогут — задание в панели!»`,
  math_ops: (id, rank, node) =>
    `Данил Евгеньевич: «В ${node} исказили вычисления. Проверь числа — задание справа!»`,
  break_continue: (id, rank, node) =>
    `Пелагея: «Цикл в ${node} не останавливается! break/continue — задание справа!»`,
  mini_project: (id, rank, node) => {
    if (rank === "beginner")
      return `Данил Евгеньевич: «Мини-проект для ${node}! Как в Stepik — собери код по заданию справа!»`;
    if (rank === "intermediate")
      return `Пелагея: «Проект Stepik для узла «${node}». Профессор верит в тебя — задание справа!»`;
    return `Пелагея: «Финальный проект «${node}»! После этого — победа над Теневым Реестром!»`;
  },
  strings_split: (id, rank, node) =>
    `Данил: «Логи ${node} разбиты на куски. split() спасёт — задание справа!»`,
};

const DEFAULT_STORY = (id: number, rank: Rank, node: string) => {
  if (rank === "beginner")
    return `Данил Евгеньевич: «Уровень ${id}. Узел «${node}» под ударом — задание справа!»`;
  if (rank === "intermediate")
    return `Пелагея: «Профессор взаперти. ${node} — задание в панели, ты можешь!»`;
  return `Пелагея: «${node}, уровень ${id}. Хакеры близко — задание справа!»`;
};

export function getStoryDialogue(
  id: number,
  rank: Rank,
  topic: string
): string {
  if (id % 10 === 0) {
    const milestone = getMilestoneDescription(id);
    const intro = getCheckpointIntro(id);
    if (milestone) {
      return `Пелагея: «${milestone}. ${intro}»`;
    }
    return `Пелагея: «${intro}»`;
  }
  if (id % 5 === 0) {
    const preview = getBeatPreview(id);
    if (preview) return preview;
  }
  const node = nodeName(id);
  const fn = TOPIC_STORY[topic] ?? DEFAULT_STORY;
  return fn(id, rank, node);
}
