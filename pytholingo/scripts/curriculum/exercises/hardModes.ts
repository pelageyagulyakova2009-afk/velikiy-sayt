import type { Exercise, ExerciseMode, Tier } from "../types";
import { ex } from "./helpers";

type HardGen = (topic: string, tier: Tier, levelId: number) => Exercise | null;

const BEGINNER_DEBUG: Record<string, HardGen> = {
  print: () =>
    ex(
      "В print забыли кавычки у текста. Исправь и выведи «Привет».",
      "print(Привет)\n",
      "Привет\n",
      "print('Привет')",
      "Текст всегда в кавычках."
    ),
  if: () =>
    ex(
      "После if стоит = вместо ==. Исправь: x=5, выведи «Да» если x равно 5.",
      "x = 5\nif x = 5:\n    print('Да')\n",
      "Да\n",
      "x = 5\nif x == 5:\n    print('Да')",
      "Сравнение — двойное ==."
    ),
  for: () =>
    ex(
      "В range перепутаны границы. Исправь: выведи 0, 1, 2.",
      "for i in range(1, 3):\n    print(i)\n",
      "0\n1\n2\n",
      "for i in range(3):\n    print(i)",
      "range(3) даёт 0, 1, 2."
    ),
  lists: () =>
    ex(
      "Индекс списка неверный. Исправь: выведи первый элемент ['a','b','c'].",
      "items = ['a', 'b', 'c']\nprint(items[1])\n",
      "a\n",
      "items = ['a', 'b', 'c']\nprint(items[0])",
      "Первый элемент — индекс 0."
    ),
  while: () =>
    ex(
      "Счётчик не уменьшается — бесконечный цикл. Исправь: выведи 3, 2, 1.",
      "n = 3\nwhile n > 0:\n    print(n)\n",
      "3\n2\n1\n",
      "n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1",
      "Не забудь n = n - 1 внутри while."
    ),
  range: () =>
    ex(
      "В range(5) напечатаны лишние числа. Исправь: только 0, 1, 2.",
      "for i in range(5):\n    print(i)\n    if i == 2:\n        break\n",
      "0\n1\n2\n",
      "for i in range(3):\n    print(i)",
      "Нужен range(3), не range(5)."
    ),
};

const BEGINNER_EXTEND: Record<string, HardGen> = {
  print: (_t, _tier, id) =>
    ex(
      `Допиши print: выведи «Узел ${id}» и число ${id % 5} в одной строке.`,
      `n = ${id % 5}\n`,
      `Узел ${id} ${id % 5}\n`,
      `n = ${id % 5}\nprint('Узел ${id}', n)`,
      "print('текст', переменная) — через запятую."
    ),
  for: (_t, _tier, id) => {
    const n = (id % 3) + 2;
    return ex(
      `Допиши цикл: выведи сумму чисел от 1 до ${n}.`,
      `total = 0\nfor i in range(1, ${n + 1}):\n    ...\nprint(total)\n`,
      `${Array.from({ length: n }, (_, i) => i + 1).reduce((a, b) => a + b, 0)}\n`,
      `total = 0\nfor i in range(1, ${n + 1}):\n    total += i\nprint(total)`,
      "total += i накапливает сумму."
    );
  },
  lists: () =>
    ex(
      "Допиши append: добавь 'x' в пустой список и выведи len.",
      "items = []\n",
      "1\n",
      "items = []\nitems.append('x')\nprint(len(items))",
      "append добавляет элемент в конец."
    ),
  mini_project: (_t, _tier, id) =>
    ex(
      `Допиши угадайку: secret=${(id % 4) + 2}, guess=${(id % 4) + 2}. Выведи «Угадал!».`,
      `secret = ${(id % 4) + 2}\nguess = ${(id % 4) + 2}\n`,
      "Угадал!\n",
      `secret = ${(id % 4) + 2}\nguess = ${(id % 4) + 2}\nif guess == secret:\n    print('Угадал!')`,
      "if guess == secret: print('Угадал!')"
    ),
};

const INTERMEDIATE_DEBUG: Record<string, HardGen> = {
  functions: (_t, _tier, id) =>
    ex(
      `В коде ошибка: функция вычитает вместо сложения. Исправь и выведи sum(3, ${(id % 4) + 2}).`,
      `def add(a, b):\n    return a - b\n\nprint(add(3, ${(id % 4) + 2}))\n`,
      `${3 + ((id % 4) + 2)}\n`,
      `def add(a, b):\n    return a + b\n\nprint(add(3, ${(id % 4) + 2}))`,
      "Проверь знак между a и b в return."
    ),
  dict: () =>
    ex(
      "Словарь использует круглые скобки вместо фигурных. Исправь и выведи имя.",
      "d = ('имя': 'Пелагея')\nprint(d['имя'])\n",
      "Пелагея\n",
      "d = {'имя': 'Пелагея'}\nprint(d['имя'])",
      "Словарь пишут в фигурных скобках {}."
    ),
  strings_split: () =>
    ex(
      "Разделитель в split неверный. Исправь и выведи среднюю часть строки 'a,b,c'.",
      "s = 'a,b,c'\nparts = s.split('.')\nprint(parts[1])\n",
      "b\n",
      "s = 'a,b,c'\nparts = s.split(',')\nprint(parts[1])",
      "Запятая в split пишется в кавычках: ','"
    ),
  slices: () =>
    ex(
      "Срез берёт не те символы. Исправь и выведи первые 3 буквы 'Python'.",
      "text = 'Python'\nprint(text[1:4])\n",
      "Pyt\n",
      "text = 'Python'\nprint(text[0:3])",
      "Первые три буквы — с индекса 0 до 3 (не включая 3)."
    ),
  comprehension: (_t, _tier, id) =>
    ex(
      `List comprehension умножает на 3 вместо 2. Исправь и выведи последний элемент.`,
      `nums = [x * 3 for x in range(${2 + (id % 3)})]\nprint(nums[-1])\n`,
      `${((2 + (id % 3)) - 1) * 2}\n`,
      `nums = [x * 2 for x in range(${2 + (id % 3)})]\nprint(nums[-1])`,
      "Внутри comprehension должно быть x * 2."
    ),
  try: () =>
    ex(
      "Блок except не выводит сообщение. Исправь — при ошибке должно быть «Ошибка».",
      "try:\n    x = 1 / 0\nexcept:\n    pass\n",
      "Ошибка\n",
      "try:\n    x = 1 / 0\nexcept:\n    print('Ошибка')",
      "В except нужен print."
    ),
  boolean: () =>
    ex(
      "Условие использует or вместо and. Исправь: True только если x>2 И x<8 для x=5.",
      "x = 5\nprint(x > 2 or x < 8)\n",
      "True\n",
      "x = 5\nprint(x > 2 and x < 8)",
      "Нужны оба условия — and."
    ),
  enumerate: () =>
    ex(
      "В цикле перепутаны i и v. Исправь: выведи «0 a» для списка ['a','b'].",
      "for v, i in enumerate(['a', 'b']):\n    print(i, v)\n    break\n",
      "0 a\n",
      "for i, v in enumerate(['a', 'b']):\n    print(i, v)\n    break",
      "enumerate даёт сначала индекс, потом значение."
    ),
};

const INTERMEDIATE_EXTEND: Record<string, HardGen> = {
  functions: (_t, _tier, id) => {
    const n = (id % 5) + 1;
    return ex(
      `Допиши функцию square(n), которая возвращает n*n. Вызови для ${n} и выведи.`,
      `def square(n):\n    ...\n\nprint(square(${n}))\n`,
      `${n * n}\n`,
      `def square(n):\n    return n * n\n\nprint(square(${n}))`,
      "В теле функции return n * n."
    );
  },
  dict: (_t, _tier, id) =>
    ex(
      `Словарь data уже создан. Добавь ключ «узел» со значением ${id % 100} и выведи его.`,
      `data = {'имя': 'Пелагея'}\n`,
      `${id % 100}\n`,
      `data = {'имя': 'Пелагея'}\ndata['узел'] = ${id % 100}\nprint(data['узел'])`,
      "Новый ключ: data['узел'] = число."
    ),
  slices: () =>
    ex(
      "Дан text = 'Python'. Допиши срез, чтобы вывести 'Py'.",
      "text = 'Python'\nprint(...)\n",
      "Py\n",
      "text = 'Python'\nprint(text[0:2])",
      "Срез [0:2] — первые два символа."
    ),
  strings_split: () =>
    ex(
      "Строка s = 'один-два-три'. Допиши split и выведи среднее слово.",
      "s = 'один-два-три'\n",
      "два\n",
      "s = 'один-два-три'\nparts = s.split('-')\nprint(parts[1])",
      "split('-') режет по дефису."
    ),
  comprehension: (_t, _tier, id) =>
    ex(
      `Допиши список квадратов чисел 0..${1 + (id % 3)} и выведи последний.`,
      `nums = [...]\nprint(nums[-1])\n`,
      `${(1 + (id % 3)) ** 2}\n`,
      `nums = [x * x for x in range(${2 + (id % 3)})]\nprint(nums[-1])`,
      "x * x — квадрат в comprehension."
    ),
  try: () =>
    ex(
      "Допиши except: при ошибке деления выведи «Ошибка».",
      "try:\n    print(1 / 0)\nexcept:\n    ...\n",
      "Ошибка\n",
      "try:\n    print(1 / 0)\nexcept:\n    print('Ошибка')",
      "В except — print с текстом."
    ),
  boolean: () =>
    ex(
      "Допиши условие: выведи True, если x чётный (x=4).",
      "x = 4\nprint(...)\n",
      "True\n",
      "x = 4\nprint(x % 2 == 0)",
      "Чётное — остаток от деления на 2 равен 0."
    ),
  enumerate: () =>
    ex(
      "Допиши цикл enumerate для ['a','b'] — выведи «0 a».",
      "items = ['a', 'b']\n",
      "0 a\n",
      "items = ['a', 'b']\nfor i, v in enumerate(items):\n    print(i, v)\n    break",
      "for i, v in enumerate(items)."
    ),
};

const ADVANCED_DEBUG: Record<string, HardGen> = {
  recursion: () =>
    ex(
      "Рекурсия без базового случая. Исправь factorial: при n<=1 return 1.",
      "def factorial(n):\n    return n * factorial(n - 1)\n\nprint(factorial(4))\n",
      "24\n",
      "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(4))",
      "Без if n <= 1 рекурсия не остановится."
    ),
  lambda: () =>
    ex(
      "Lambda складывает вместо умножения. Исправь: f(4) должно быть 12.",
      "f = lambda x: x + 3\nprint(f(4))\n",
      "12\n",
      "f = lambda x: x * 3\nprint(f(4))",
      "Нужно умножение на 3."
    ),
  map_filter: () =>
    ex(
      "map не обёрнут в list. Исправь и выведи последний элемент удвоенных [1,2,3].",
      "r = map(lambda x: x * 2, [1, 2, 3])\nprint(r[2])\n",
      "6\n",
      "r = list(map(lambda x: x * 2, [1, 2, 3]))\nprint(r[2])",
      "map возвращает итератор — оберни в list()."
    ),
  classes: () =>
    ex(
      "В __init__ забыли self. Исправь класс Cat и выведи имя.",
      "class Cat:\n    def __init__(name):\n        name = name\n\nc = Cat('Мурзик')\nprint(c.name)\n",
      "Мурзик\n",
      "class Cat:\n    def __init__(self, name):\n        self.name = name\n\nc = Cat('Мурзик')\nprint(c.name)",
      "Первый параметр метода — self."
    ),
  json: () =>
    ex(
      "Ключ IP написан с опечаткой. Исправь и выведи адрес.",
      "data = {'ip': '10.0.0.1', 'ok': True}\nprint(data['lp'])\n",
      "10.0.0.1\n",
      "data = {'ip': '10.0.0.1', 'ok': True}\nprint(data['ip'])",
      "Проверь написание ключа 'ip'."
    ),
  files: () =>
    ex(
      "join использует неверный разделитель. Исправь: «лог узел» из ['лог','узел'].",
      "parts = ['лог', 'узел']\nprint(','.join(parts))\n",
      "лог узел\n",
      "parts = ['лог', 'узел']\nprint(' '.join(parts))",
      "Нужен пробел между словами."
    ),
  tuples: () =>
    ex(
      "Распаковка перепутана. Исправь: a=1, b=2, выведи сумму.",
      "b, a = (1, 2)\nprint(a + b)\n",
      "3\n",
      "a, b = (1, 2)\nprint(a + b)",
      "Порядок переменных слева должен совпадать с кортежем."
    ),
};

const ADVANCED_EXTEND: Record<string, HardGen> = {
  lambda: () =>
    ex(
      "Допиши lambda, умножающую на 5. Выведи результат для 3.",
      "f = lambda x: ...\nprint(f(3))\n",
      "15\n",
      "f = lambda x: x * 5\nprint(f(3))",
      "После двоеточия — x * 5."
    ),
  map_filter: () =>
    ex(
      "Допиши filter: оставь только чётные из [1,2,3,4] и выведи len.",
      "evens = list(filter(...))\nprint(len(evens))\n",
      "2\n",
      "evens = list(filter(lambda x: x % 2 == 0, [1, 2, 3, 4]))\nprint(len(evens))",
      "filter(lambda x: x % 2 == 0, список)."
    ),
  json: (_t, _tier, id) =>
    ex(
      `Допиши ключ country со значением «Россия» и выведи его.`,
      `data = {'ip': '10.0.0.${id % 255}'}\n`,
      "Россия\n",
      `data = {'ip': '10.0.0.${id % 255}'}\ndata['country'] = 'Россия'\nprint(data['country'])`,
      "data['country'] = 'текст'."
    ),
  files: () =>
    ex(
      "Допиши вывод: «Отчёт:» и переменную text = 'лог'.",
      "text = 'лог'\n",
      "Отчёт: лог\n",
      "text = 'лог'\nprint('Отчёт:', text)",
      "print с двумя частями через запятую."
    ),
  tuples: (_t, _tier, id) =>
    ex(
      `Допиши распаковку a, b = (${id % 5}, ${(id % 5) + 3}) и выведи b.`,
      `a, b = ...\nprint(b)\n`,
      `${(id % 5) + 3}\n`,
      `a, b = (${id % 5}, ${(id % 5) + 3})\nprint(b)`,
      "Слева две переменные, справа кортеж."
    ),
  classes: () =>
    ex(
      "Класс Dog с name готов. Допиши метод speak(), выводящий «Гав».",
      "class Dog:\n    def __init__(self, name):\n        self.name = name\n\nd = Dog('Шарик')\n",
      "Гав\n",
      "class Dog:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        print('Гав')\n\nd = Dog('Шарик')\nd.speak()",
      "Метод speak не принимает лишних параметров кроме self."
    ),
  recursion: (_t, _tier, id) => {
    const n = 3 + (id % 3);
    return ex(
      `Допиши recursive_sum(n) — сумма 1..n. Вызови для ${n}.`,
      `def recursive_sum(n):\n    ...\n\nprint(recursive_sum(${n}))\n`,
      `${Array.from({ length: n }, (_, i) => i + 1).reduce((a, b) => a + b, 0)}\n`,
      `def recursive_sum(n):\n    if n <= 0:\n        return 0\n    return n + recursive_sum(n - 1)\n\nprint(recursive_sum(${n}))`,
      "Базовый случай: n <= 0 → 0."
    );
  },
};

export function getHardModeExercise(
  rank: "beginner" | "intermediate" | "advanced",
  mode: ExerciseMode,
  topic: string,
  tier: Tier,
  levelId: number
): Exercise | null {
  if (mode === "write") return null;

  const debugMap =
    rank === "beginner"
      ? BEGINNER_DEBUG
      : rank === "intermediate"
        ? INTERMEDIATE_DEBUG
        : ADVANCED_DEBUG;
  const extendMap =
    rank === "beginner"
      ? BEGINNER_EXTEND
      : rank === "intermediate"
        ? INTERMEDIATE_EXTEND
        : ADVANCED_EXTEND;

  if (mode === "debug") {
    const gen = debugMap[topic];
    return gen ? gen(topic, tier, levelId) : null;
  }

  const gen = extendMap[topic];
  return gen ? gen(topic, tier, levelId) : null;
}

export function applyTierHardness(exercise: Exercise, tier: Tier): Exercise {
  if (tier < 6) return exercise;
  if (tier === 6) {
    return {
      ...exercise,
      starterCode: "# Напиши решение с нуля\n",
      hint: `${exercise.hint} Подсказка: starter-код убран — опирайся на задание.`,
    };
  }
  return {
    ...exercise,
    starterCode: `# Уровень ${tier}: минимум подсказок\n# ${exercise.task.slice(0, 60)}...\n`,
    hint: "Собери решение сам. Разбей на шаги: данные → логика → print.",
  };
}
