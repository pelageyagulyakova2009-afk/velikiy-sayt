import type { Exercise, ExerciseMode, Tier } from "../types";
import { ex, pick } from "./helpers";
import { applyTierHardness, getHardModeExercise } from "./hardModes";
import { MINI_PROJECT_GENERATORS } from "./miniProjects";

const NAMES = ["Пелагея", "Данил", "Стажёр", "Агент"];

type Gen = (tier: Tier, variant: number, levelId: number) => Exercise;

const ADVANCED_GENERATORS: Record<string, Gen> = {
  recursion: (tier, variant, levelId) => {
    const n = 3 + (levelId % 3);
    if (tier === 1) {
      return ex(
        `Функция double(n) возвращает n*2. Выведи double(${n}).`,
        "def double(n):\n    ...\n\nprint(double(...))\n",
        `${n * 2}\n`,
        `def double(n):\n    return n * 2\n\nprint(double(${n}))`,
        "Простая функция без рекурсии — разминка."
      );
    }
    if (tier === 2) {
      return ex(
        `Рекурсивная функция countdown(n) выводит n, n-1, ..., 1. Вызови countdown(3).`,
        "def countdown(n):\n    ...\n\ncountdown(3)\n",
        "3\n2\n1\n",
        "def countdown(n):\n    if n <= 0:\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)",
        "Функция вызывает себя с n-1."
      );
    }
    if (tier === 3) {
      return ex(
        `Рекурсивный factorial(n). Выведи factorial(5).`,
        "def factorial(n):\n    ...\n\nprint(factorial(5))\n",
        "120\n",
        "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))",
        "Базовый случай: factorial(1) = 1."
      );
    }
    if (tier === 4) {
      return ex(
        `Рекурсивная сумма sum_to(n) = 1+2+...+n. Выведи sum_to(4).`,
        "def sum_to(n):\n    ...\n\nprint(sum_to(4))\n",
        "10\n",
        "def sum_to(n):\n    if n <= 0:\n        return 0\n    return n + sum_to(n - 1)\n\nprint(sum_to(4))",
        "sum_to(n) = n + sum_to(n-1)."
      );
    }
    return ex(
      `Рекурсивная функция fib(n): fib(0)=0, fib(1)=1, fib(n)=fib(n-1)+fib(n-2). Выведи fib(6).`,
      "def fib(n):\n    ...\n\nprint(fib(6))\n",
      "8\n",
      "def fib(n):\n    if n <= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(6))",
      "Два рекурсивных вызова — числа Фибоначчи."
    );
  },

  lambda: (tier, variant, levelId) => {
    const n = 3 + (levelId % 4);
    if (tier === 1) {
      return ex(
        `Lambda умножает на 2. Выведи результат для ${n}.`,
        "f = lambda x: ...\n",
        `${n * 2}\n`,
        `f = lambda x: x * 2\nprint(f(${n}))`,
        "lambda x: выражение — анонимная функция."
      );
    }
    if (tier === 2) {
      return ex(
        `Lambda складывает x и ${levelId % 5}. Выведи для x=${n}.`,
        "f = lambda x: ...\n",
        `${n + (levelId % 5)}\n`,
        `f = lambda x: x + ${levelId % 5}\nprint(f(${n}))`,
        "В lambda можно использовать внешние числа."
      );
    }
    if (tier === 3) {
      return ex(
        `Отсортируй ['ccc', 'a', 'bb'] по длине через key=lambda. Выведи первый элемент.`,
        "words = ['ccc', 'a', 'bb']\n",
        "a\n",
        "words = ['ccc', 'a', 'bb']\nwords.sort(key=lambda w: len(w))\nprint(words[0])",
        "sorted(key=lambda ...) задаёт правило сортировки."
      );
    }
    if (tier === 4) {
      return ex(
        `Список [${n}, ${n + 1}, ${n + 2}]. Примени sorted с key=lambda x: -x. Выведи первый.`,
        `nums = [${n}, ${n + 1}, ${n + 2}]\n`,
        `${n + 2}\n`,
        `nums = [${n}, ${n + 1}, ${n + 2}]\nnums.sort(key=lambda x: -x)\nprint(nums[0])`,
        "Отрицательный key сортирует по убыванию."
      );
    }
    return ex(
      `Создай lambda, возвращающую квадрат. Выведи её результат для ${n + 1}.`,
      "sq = lambda x: ...\n",
      `${(n + 1) * (n + 1)}\n`,
      `sq = lambda x: x * x\nprint(sq(${n + 1}))`,
      "x * x — квадрат числа."
    );
  },

  map_filter: (tier, variant, levelId) => {
    const nums = [1, 2, 3, 4, 5];
    if (tier === 1) {
      return ex(
        `Удвой каждый элемент [1, 2, 3] через map и lambda. Выведи последний.`,
        "r = list(map(...))\n",
        "6\n",
        "r = list(map(lambda x: x * 2, [1, 2, 3]))\nprint(r[2])",
        "map применяет функцию к каждому элементу."
      );
    }
    if (tier === 2) {
      return ex(
        `Отфильтруй чётные из [1,2,3,4,5] через filter. Выведи количество.`,
        "evens = list(filter(...))\n",
        "2\n",
        "evens = list(filter(lambda x: x % 2 == 0, [1, 2, 3, 4, 5]))\nprint(len(evens))",
        "filter оставляет элементы, для которых функция True."
      );
    }
    if (tier === 3) {
      return ex(
        `map(lambda x: x+${levelId % 3}, [10, 20]). Выведи сумму результата.`,
        "r = list(map(...))\n",
        `${10 + (levelId % 3) + 20 + (levelId % 3)}\n`,
        `r = list(map(lambda x: x + ${levelId % 3}, [10, 20]))\nprint(sum(r))`,
        "map + sum — обработка и суммирование."
      );
    }
    if (tier === 4) {
      return ex(
        `Отфильтруй числа > 3 из ${JSON.stringify(nums)}. Выведи сумму оставшихся.`,
        `nums = ${JSON.stringify(nums)}\n`,
        `${nums.filter((x) => x > 3).reduce((a, b) => a + b, 0)}\n`,
        `nums = ${JSON.stringify(nums)}\nr = list(filter(lambda x: x > 3, nums))\nprint(sum(r))`,
        "filter + sum — типичный пайплайн."
      );
    }
    return ex(
      `Преобразуй ['a', 'bb', 'ccc'] в длины через map(len, ...). Выведи максимум.`,
      "words = ['a', 'bb', 'ccc']\n",
      "3\n",
      "words = ['a', 'bb', 'ccc']\nlengths = list(map(len, words))\nprint(max(lengths))",
      "map(len, words) — длина каждой строки."
    );
  },

  classes: (tier, variant, levelId) => {
    const name = pick(NAMES, levelId);
    if (tier === 1) {
      return ex(
        `Класс Agent с __init__(self, name). Создай агента «${name}» и выведи name.`,
        "class Agent:\n    def __init__(self, name):\n        ...\n",
        `${name}\n`,
        `class Agent:\n    def __init__(self, name):\n        self.name = name\n\na = Agent('${name}')\nprint(a.name)`,
        "self.name сохраняет поле объекта."
      );
    }
    if (tier === 2) {
      return ex(
        `Класс Counter с полем value=0 и методом inc(self), увеличивающим value. Создай, вызови inc() дважды, выведи value.`,
        "class Counter:\n    ...\n",
        "2\n",
        "class Counter:\n    def __init__(self):\n        self.value = 0\n    def inc(self):\n        self.value = self.value + 1\n\nc = Counter()\nc.inc()\nc.inc()\nprint(c.value)",
        "Методы — функции внутри класса с self."
      );
    }
    if (tier === 3) {
      return ex(
        `Класс Point(x, y). Создай Point(${levelId % 5}, ${(levelId % 5) + 1}) и выведи x.`,
        "class Point:\n    def __init__(self, x, y):\n        ...\n",
        `${levelId % 5}\n`,
        `class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np = Point(${levelId % 5}, ${(levelId % 5) + 1})\nprint(p.x)`,
        "Объект хранит несколько полей."
      );
    }
    if (tier === 4) {
      return ex(
        `Класс Greeter с методом hello(self), выводящим «Привет». Создай объект и вызови hello().`,
        "class Greeter:\n    def hello(self):\n        ...\n",
        "Привет\n",
        "class Greeter:\n    def hello(self):\n        print('Привет')\n\ng = Greeter()\ng.hello()",
        "Вызов метода: объект.метод()."
      );
    }
    return ex(
      `Два объекта Agent('${name}') и Agent('${pick(NAMES, levelId + 1)}'). Выведи имена через пробел.`,
      "class Agent:\n    def __init__(self, name):\n        self.name = name\n",
      `${name} ${pick(NAMES, levelId + 1)}\n`,
      `class Agent:\n    def __init__(self, name):\n        self.name = name\n\na1 = Agent('${name}')\na2 = Agent('${pick(NAMES, levelId + 1)}')\nprint(a1.name, a2.name)`,
      "Можно создать несколько объектов одного класса."
    );
  },

  json: (tier, variant, levelId) => {
    const ip = `192.168.${levelId % 255}.${(levelId % 100) + 1}`;
    if (tier === 1) {
      return ex(
        `Словарь {'ip': '${ip}'}. Выведи IP.`,
        `data = {'ip': '${ip}'}\n`,
        `${ip}\n`,
        `data = {'ip': '${ip}'}\nprint(data['ip'])`,
        "Данные как в JSON — словарь с ключами."
      );
    }
    if (tier === 2) {
      return ex(
        `Вложенный {'server': {'ip': '${ip}', 'ok': True}}. Выведи ok.`,
        "data = {...}\n",
        "True\n",
        `data = {'server': {'ip': '${ip}', 'ok': True}}\nprint(data['server']['ok'])`,
        "Вложенные ключи: data['server']['ok']."
      );
    }
    if (tier === 3) {
      return ex(
        `Словарь {'страна': 'Арстотцка', 'узел': ${levelId % 100}}. Выведи «Узел:» и номер узла.`,
        `data = {'страна': 'Арстотцка', 'узел': ${levelId % 100}}\n`,
        `Узел: ${levelId % 100}\n`,
        `data = {'страна': 'Арстотцка', 'узел': ${levelId % 100}}\nprint('Узел:', data['узел'])`,
        "Комбинируй текст и значение из словаря."
      );
    }
    if (tier === 4) {
      return ex(
        `Список словарей [{'id': 1}, {'id': 2}]. Выведи id второго элемента.`,
        "items = [{'id': 1}, {'id': 2}]\n",
        "2\n",
        "items = [{'id': 1}, {'id': 2}]\nprint(items[1]['id'])",
        "Список словарей — частая структура данных."
      );
    }
    return ex(
      `Словарь {'ip': '${ip}', 'страна': 'Россия'}. Выведи «IP ${ip} страна Россия».`,
      `data = {'ip': '${ip}', 'страна': 'Россия'}\n`,
      `IP ${ip} страна Россия\n`,
      `data = {'ip': '${ip}', 'страна': 'Россия'}\nprint('IP', data['ip'], 'страна', data['страна'])`,
      "Несколько значений из словаря в одном print."
    );
  },

  files: (tier, variant, levelId) => {
    const text = `Лог узла ${levelId}`;
    if (tier === 1) {
      return ex(
        `Переменная text = '${text}'. Выведи «Файл:» и text.`,
        `text = '${text}'\n`,
        `Файл: ${text}\n`,
        `text = '${text}'\nprint('Файл:', text)`,
        "Текст в переменной имитирует содержимое файла."
      );
    }
    if (tier === 2) {
      const lines = `строка1\\nстрока2\\nстрока3`;
      return ex(
        `Текст 'строка1\\nстрока2\\nстрока3'. Разбей через split('\\n') и выведи вторую строку.`,
        `text = 'строка1\\nстрока2\\nстрока3'\n`,
        "строка2\n",
        `text = 'строка1\\nстрока2\\nстрока3'\nlines = text.split('\\n')\nprint(lines[1])`,
        "split('\\n') делит текст на строки."
      );
    }
    if (tier === 3) {
      return ex(
        `Текст '${text}'. Выведи количество слов (разделитель — пробел).`,
        `text = '${text}'\n`,
        `${text.split(" ").length}\n`,
        `text = '${text}'\nprint(len(text.split(' ')))`,
        "split(' ') разбивает по пробелам."
      );
    }
    if (tier === 4) {
      return ex(
        `Строки ['лог', 'узел', '${levelId}']. Склей через пробел и выведи с префиксом «Отчёт:».`,
        `parts = ['лог', 'узел', '${levelId}']\n`,
        `Отчёт: лог узел ${levelId}\n`,
        `parts = ['лог', 'узел', '${levelId}']\nprint('Отчёт:', ' '.join(parts))`,
        "' '.join склеивает список через пробел."
      );
    }
    return ex(
      `Текст 'a,b,c,d'. Выведи количество частей после split(',').`,
      "text = 'a,b,c,d'\n",
      "4\n",
      "text = 'a,b,c,d'\nprint(len(text.split(',')))",
      "len после split — число полей."
    );
  },

  tuples: (tier, variant, levelId) => {
    if (tier === 1) {
      return ex(
        `Кортеж (1, 2, 3). Выведи второй элемент.`,
        "t = (1, 2, 3)\n",
        "2\n",
        "t = (1, 2, 3)\nprint(t[1])",
        "Кортеж как список, но в круглых скобках."
      );
    }
    if (tier === 2) {
      return ex(
        `Распакуй a, b = (${levelId % 5}, ${(levelId % 5) + 10}). Выведи сумму a и b.`,
        `a, b = (${levelId % 5}, ${(levelId % 5) + 10})\n`,
        `${(levelId % 5) * 2 + 10}\n`,
        `a, b = (${levelId % 5}, ${(levelId % 5) + 10})\nprint(a + b)`,
        "Распаковка: несколько переменных из кортежа."
      );
    }
    if (tier === 3) {
      return ex(
        `Кортеж ('${pick(NAMES, levelId)}', ${levelId % 100}). Выведи имя (первый элемент).`,
        `t = ('${pick(NAMES, levelId)}', ${levelId % 100})\n`,
        `${pick(NAMES, levelId)}\n`,
        `t = ('${pick(NAMES, levelId)}', ${levelId % 100})\nprint(t[0])`,
        "t[0] — первый элемент кортежа."
      );
    }
    if (tier === 4) {
      return ex(
        `Кортеж (1, 2, 3, 4, 5). Выведи длину через len().`,
        "t = (1, 2, 3, 4, 5)\n",
        "5\n",
        "t = (1, 2, 3, 4, 5)\nprint(len(t))",
        "len работает с кортежами."
      );
    }
    return ex(
      `Кортеж координат (${levelId % 10}, ${(levelId % 10) + 5}). Выведи «Точка:» и обе координаты.`,
      `point = (${levelId % 10}, ${(levelId % 10) + 5})\n`,
      `Точка: ${levelId % 10} ${(levelId % 10) + 5}\n`,
      `point = (${levelId % 10}, ${(levelId % 10) + 5})\nprint('Точка:', point[0], point[1])`,
      "Доступ к элементам кортежа по индексу."
    );
  },

  boss_combo: (tier, variant, levelId) => {
    return ex(
      `Финальный босс ${levelId}: класс Result(value) с методом double(). Создай Result(${levelId % 10}), вызови double() и выведи value.`,
      "class Result:\n    def __init__(self, value):\n        self.value = value\n    def double(self):\n        self.value = self.value * 2\n",
      `${(levelId % 10) * 2}\n`,
      `class Result:\n    def __init__(self, value):\n        self.value = value\n    def double(self):\n        self.value = self.value * 2\n\nr = Result(${levelId % 10})\nr.double()\nprint(r.value)`,
      "Метод может менять поле объекта."
    );
  },
};

export function getAdvancedExercise(
  topic: string,
  tier: Tier,
  variant: number,
  levelId: number,
  exerciseMode: ExerciseMode = "write"
): Exercise {
  const hard =
    exerciseMode !== "write"
      ? getHardModeExercise("advanced", exerciseMode, topic, tier, levelId)
      : null;
  if (hard) return hard;

  if (topic === "mini_project") {
    return applyTierHardness(
      MINI_PROJECT_GENERATORS.advanced(tier, variant, levelId),
      tier
    );
  }

  const gen = ADVANCED_GENERATORS[topic];
  if (!gen) {
    return ex(
      `Уровень ${levelId}: выведи «Готово».`,
      "# код\n",
      "Готово\n",
      "print('Готово')",
      "Используй print."
    );
  }
  return applyTierHardness(gen(tier, variant, levelId), tier);
}
