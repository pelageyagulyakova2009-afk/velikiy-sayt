import type { Exercise, ExerciseMode, Tier } from "../types";
import { ex, pick } from "./helpers";
import { applyTierHardness, getHardModeExercise } from "./hardModes";
import { MINI_PROJECT_GENERATORS } from "./miniProjects";

const NAMES = ["Пелагея", "Данил", "Стажёр", "Агент", "Лаборатория"];
const KEYS = ["имя", "возраст", "город", "роль", "статус"];

type Gen = (tier: Tier, variant: number, levelId: number) => Exercise;

const INTERMEDIATE_GENERATORS: Record<string, Gen> = {
  functions: (tier, variant, levelId) => {
    const a = (levelId % 5) + 1;
    const b = (variant % 4) + 2;
    const name = pick(NAMES, levelId);
    if (tier === 1) {
      return ex(
        `Напиши функцию greet(), которая выводит «Привет!», и вызови её.`,
        "def greet():\n    ...\n\ngreet()\n",
        "Привет!\n",
        "def greet():\n    print('Привет!')\n\ngreet()",
        "def создаёт функцию. Вызов — имя функции со скобками."
      );
    }
    if (tier === 2) {
      return ex(
        `Функция add(a, b) возвращает сумму. Вызови add(${a}, ${b}) и выведи результат.`,
        "def add(a, b):\n    ...\n\nprint(add(...))\n",
        `${a + b}\n`,
        `def add(a, b):\n    return a + b\n\nprint(add(${a}, ${b}))`,
        "return отдаёт значение из функции."
      );
    }
    if (tier === 3) {
      return ex(
        `Функция greet(name) выводит «Привет,» и имя. Вызови для «${name}».`,
        "def greet(name):\n    ...\n\ngreet('...')\n",
        `Привет, ${name}\n`,
        `def greet(name):\n    print('Привет, ' + name)\n\ngreet('${name}')`,
        "Параметр name передаётся при вызове."
      );
    }
    if (tier === 4) {
      return ex(
        `Функция double(n) возвращает n * 2. Выведи double(double(${a})) — удвой дважды.`,
        "def double(n):\n    ...\n\nprint(...)\n",
        `${a * 4}\n`,
        `def double(n):\n    return n * 2\n\nprint(double(double(${a})))`,
        "Результат функции можно передать в другую функцию."
      );
    }
    return ex(
      `Функция max2(a, b) возвращает большее из двух. Выведи max2(${a}, ${b + 5}).`,
      "def max2(a, b):\n    ...\n\nprint(max2(...))\n",
      `${Math.max(a, b + 5)}\n`,
      `def max2(a, b):\n    if a > b:\n        return a\n    return b\n\nprint(max2(${a}, ${b + 5}))`,
      "Сравни a и b, верни большее через return."
    );
  },

  dict: (tier, variant, levelId) => {
    const key = pick(KEYS, levelId);
    const val = pick(NAMES, levelId);
    if (tier === 1) {
      return ex(
        `Создай словарь с ключом «${key}» и значением «${val}». Выведи значение.`,
        "d = {...}\n",
        `${val}\n`,
        `d = {'${key}': '${val}'}\nprint(d['${key}'])`,
        "Доступ к значению: d['ключ']."
      );
    }
    if (tier === 2) {
      return ex(
        `Словарь {'a': ${levelId % 10}, 'b': ${(levelId % 10) + 5}}. Выведи сумму значений.`,
        `d = {'a': ${levelId % 10}, 'b': ${(levelId % 10) + 5}}\n`,
        `${(levelId % 10) + (levelId % 10) + 5}\n`,
        `d = {'a': ${levelId % 10}, 'b': ${(levelId % 10) + 5}}\nprint(d['a'] + d['b'])`,
        "Сложи d['a'] и d['b']."
      );
    }
    if (tier === 3) {
      return ex(
        `Словарь d = {'${key}': '${val}'}. Добавь ключ «узел» со значением ${levelId % 100} и выведи его.`,
        `d = {'${key}': '${val}'}\n`,
        `${levelId % 100}\n`,
        `d = {'${key}': '${val}'}\nd['узел'] = ${levelId % 100}\nprint(d['узел'])`,
        "Новый ключ: d['узел'] = значение."
      );
    }
    if (tier === 4) {
      return ex(
        `Вложенный словарь {'user': {'name': '${val}'}}. Выведи имя пользователя.`,
        "data = {'user': {'name': '...'}}\n",
        `${val}\n`,
        `data = {'user': {'name': '${val}'}}\nprint(data['user']['name'])`,
        "Два уровня ключей: data['user']['name']."
      );
    }
    return ex(
      `Словарь d с ключами 'x' и 'y'. Выведи список всех ключей через list(d.keys()).`,
      `d = {'x': 1, 'y': 2, 'z': ${levelId % 5}}\n`,
      "['x', 'y', 'z']\n",
      `d = {'x': 1, 'y': 2, 'z': ${levelId % 5}}\nprint(list(d.keys()))`,
      "d.keys() возвращает ключи словаря."
    );
  },

  strings_split: (tier, variant, levelId) => {
    const parts = ["a", "b", "c"];
    if (tier === 1) {
      return ex(
        `Строка 'a,b,c'. Разрежь по запятой и выведи средний элемент.`,
        "s = 'a,b,c'\n",
        "b\n",
        "s = 'a,b,c'\nparts = s.split(',')\nprint(parts[1])",
        "split(',') режет строку в список."
      );
    }
    if (tier === 2) {
      const words = pick(NAMES, levelId).split("");
      const s = `${pick(NAMES, levelId)},${pick(NAMES, levelId + 1)}`;
      return ex(
        `Строка '${s}'. Раздели по запятой и выведи первый элемент.`,
        `s = '${s}'\n`,
        `${s.split(",")[0]}\n`,
        `s = '${s}'\nparts = s.split(',')\nprint(parts[0])`,
        "Первый элемент — индекс 0."
      );
    }
    if (tier === 3) {
      return ex(
        `Список ['${parts[0]}', '${parts[1]}', '${parts[2]}']. Склей через join с разделителем '-' и выведи.`,
        `parts = ${JSON.stringify(parts)}\n`,
        "a-b-c\n",
        `parts = ${JSON.stringify(parts)}\nprint('-'.join(parts))`,
        "'-'.join(parts) склеивает список строк."
      );
    }
    if (tier === 4) {
      return ex(
        `Строка '  ${pick(NAMES, levelId)}  '. Убери пробелы по краям через strip() и выведи.`,
        `s = '  ${pick(NAMES, levelId)}  '\n`,
        `${pick(NAMES, levelId)}\n`,
        `s = '  ${pick(NAMES, levelId)}  '\nprint(s.strip())`,
        "strip() убирает пробелы в начале и конце."
      );
    }
    return ex(
      `Строка 'хакер-узел-${levelId}'. Замени 'хакер' на 'агент' через replace и выведи.`,
      `s = 'хакер-узел-${levelId}'\n`,
      `агент-узел-${levelId}\n`,
      `s = 'хакер-узел-${levelId}'\nprint(s.replace('хакер', 'агент'))`,
      "replace(старое, новое) меняет подстроку."
    );
  },

  slices: (tier, variant, levelId) => {
    const words = ["Python", "Лаборатория", "Мониторинг", "Дешифратор", "Периметр"];
    const text = pick(words, levelId);
    if (tier === 1) {
      return ex(
        `Слово '${text}'. Выведи первые 3 буквы через срез.`,
        `text = '${text}'\n`,
        `${text.slice(0, 3)}\n`,
        `text = '${text}'\nprint(text[0:3])`,
        "Срез [0:3] — символы с 0 по 2."
      );
    }
    if (tier === 2) {
      return ex(
        `Строка '${text}'. Выведи последние 3 символа через срез [-3:].`,
        `text = '${text}'\n`,
        `${text.slice(-3)}\n`,
        `text = '${text}'\nprint(text[-3:])`,
        "Отрицательный индекс считает с конца."
      );
    }
    if (tier === 3) {
      return ex(
        `Строка '${text}'. Выведи каждый второй символ через [::2].`,
        `text = '${text}'\n`,
        `${text.split("").filter((_, i) => i % 2 === 0).join("")}\n`,
        `text = '${text}'\nprint(text[::2])`,
        "[::2] — шаг 2, берёт каждый второй символ."
      );
    }
    if (tier === 4) {
      return ex(
        `Список [0,1,2,3,4,5]. Выведи срез [1:4].`,
        "nums = [0, 1, 2, 3, 4, 5]\n",
        "[1, 2, 3]\n",
        "nums = [0, 1, 2, 3, 4, 5]\nprint(nums[1:4])",
        "Срезы работают и со списками."
      );
    }
    return ex(
      `Строка '${text}'. Выведи её в обратном порядке через [::-1].`,
      `text = '${text}'\n`,
      `${text.split("").reverse().join("")}\n`,
      `text = '${text}'\nprint(text[::-1])`,
      "[::-1] переворачивает строку."
    );
  },

  comprehension: (tier, variant, levelId) => {
    const n = 3 + (levelId % 3);
    if (tier === 1) {
      return ex(
        `Создай список [x*2 for x in range(${n})] и выведи последний элемент.`,
        "nums = [...]\n",
        `${(n - 1) * 2}\n`,
        `nums = [x * 2 for x in range(${n})]\nprint(nums[-1])`,
        "List comprehension: [выражение for x in range(n)]."
      );
    }
    if (tier === 2) {
      return ex(
        `Список [x for x in range(10) if x % 2 == 0]. Выведи длину списка.`,
        "evens = [...]\n",
        "5\n",
        "evens = [x for x in range(10) if x % 2 == 0]\nprint(len(evens))",
        "if внутри comprehension фильтрует элементы."
      );
    }
    if (tier === 3) {
      return ex(
        `Словарь {x: x*x for x in range(1, ${n + 1})}. Выведи значение для ключа 2.`,
        "d = {...}\n",
        "4\n",
        `d = {x: x * x for x in range(1, ${n + 1})}\nprint(d[2])`,
        "Dict comprehension: {ключ: значение for ...}."
      );
    }
    if (tier === 4) {
      return ex(
        `Список [len(w) for w in ['${pick(NAMES, levelId)}', 'ab', 'xyz']]. Выведи сумму.`,
        "lengths = [...]\n",
        `${pick(NAMES, levelId).length + 2 + 3}\n`,
        `lengths = [len(w) for w in ['${pick(NAMES, levelId)}', 'ab', 'xyz']]\nprint(sum(lengths))`,
        "Comprehension может вызывать функции."
      );
    }
    return ex(
      `Список [str(x) for x in range(${n})]. Склей через ''.join() и выведи.`,
      "chars = [...]\n",
      Array.from({ length: n }, (_, i) => `${i}`).join("") + "\n",
      `chars = [str(x) for x in range(${n})]\nprint(''.join(chars))`,
      "join склеивает список строк."
    );
  },

  try: (tier, variant, levelId) => {
    if (tier === 1) {
      return ex(
        `Попробуй разделить 1 на 0. При ошибке выведи «Ошибка».`,
        "try:\n    ...\nexcept:\n    ...\n",
        "Ошибка\n",
        "try:\n    x = 1 / 0\nexcept:\n    print('Ошибка')",
        "except ловит любую ошибку в блоке try."
      );
    }
    if (tier === 2) {
      return ex(
        `Преобразуй 'abc' в int. При ValueError выведи «Не число».`,
        "try:\n    ...\nexcept ValueError:\n    ...\n",
        "Не число\n",
        "try:\n    x = int('abc')\nexcept ValueError:\n    print('Не число')",
        "except ValueError ловит только ошибку преобразования."
      );
    }
    if (tier === 3) {
      const a = levelId % 5;
      const b = (levelId % 3) + 1;
      return ex(
        `Безопасно раздели ${a} на ${b}. При ошибке выведи 0, иначе — результат.`,
        `a = ${a}\nb = ${b}\n`,
        `${b === 0 ? "0\n" : `${Math.floor(a / b)}\n`}`,
        `a = ${a}\nb = ${b}\ntry:\n    print(a // b)\nexcept:\n    print(0)`,
        "try/except защищает от падения программы."
      );
    }
    if (tier === 4) {
      return ex(
        `Список [1, 2, 3]. Попробуй взять элемент с индексом 10. При ошибке — «Нет элемента».`,
        "items = [1, 2, 3]\n",
        "Нет элемента\n",
        "items = [1, 2, 3]\ntry:\n    print(items[10])\nexcept:\n    print('Нет элемента')",
        "IndexError возникает при неверном индексе."
      );
    }
    return ex(
      `Функция safe_len(x) возвращает len(x) или 0 при ошибке. Выведи safe_len(${levelId % 2 === 0 ? "[]" : "'abc'"}).`,
      "def safe_len(x):\n    ...\n\nprint(...)\n",
      `${levelId % 2 === 0 ? "0\n" : "3\n"}`,
      `def safe_len(x):\n    try:\n        return len(x)\n    except:\n        return 0\n\nprint(safe_len(${levelId % 2 === 0 ? "[]" : "'abc'"}))`,
      "try/return внутри функции — безопасный код."
    );
  },

  boolean: (tier, variant, levelId) => {
    const a = levelId % 2 === 0;
    const b = variant % 2 === 0;
    if (tier === 1) {
      return ex(
        `Выведи результат выражения True and False.`,
        "# print(...)\n",
        "False\n",
        "print(True and False)",
        "and истинно только когда оба операнда истинны."
      );
    }
    if (tier === 2) {
      return ex(
        `Выведи результат True or False.`,
        "# print(...)\n",
        "True\n",
        "print(True or False)",
        "or истинно, если хотя бы один операнд истинен."
      );
    }
    if (tier === 3) {
      return ex(
        `x = ${levelId % 10}. Выведи True, если x > 3 and x < 8, иначе False.`,
        `x = ${levelId % 10}\n`,
        `${levelId % 10 > 3 && levelId % 10 < 8 ? "True\n" : "False\n"}`,
        `x = ${levelId % 10}\nprint(x > 3 and x < 8)`,
        "Можно комбинировать сравнения через and."
      );
    }
    if (tier === 4) {
      const even = levelId % 2 === 0;
      const pyBool = even ? "True" : "False";
      return ex(
        `Выведи not ${pyBool}.`,
        "# print(...)\n",
        `${even ? "False\n" : "True\n"}`,
        `print(not ${pyBool})`,
        "not инвертирует логическое значение."
      );
    }
    return ex(
      `age = ${15 + (levelId % 10)}. Выведи True, если age >= 18 or age < 5.`,
      `age = ${15 + (levelId % 10)}\n`,
      `${15 + (levelId % 10) >= 18 || 15 + (levelId % 10) < 5 ? "True\n" : "False\n"}`,
      `age = ${15 + (levelId % 10)}\nprint(age >= 18 or age < 5)`,
      "or — хотя бы одно условие должно быть верным."
    );
  },

  enumerate: (tier, variant, levelId) => {
    const items = ["узел", "сигнал", "лог"];
    if (tier === 1) {
      return ex(
        `Для списка ['a', 'b', 'c'] выведи индекс и значение первого элемента через enumerate.`,
        "items = ['a', 'b', 'c']\n",
        "0 a\n",
        "items = ['a', 'b', 'c']\nfor i, v in enumerate(items):\n    print(i, v)\n    break",
        "enumerate даёт пары (индекс, значение)."
      );
    }
    if (tier === 2) {
      return ex(
        `Список ${JSON.stringify(items)}. Выведи индекс последнего элемента (len-1).`,
        `items = ${JSON.stringify(items)}\n`,
        `${items.length - 1}\n`,
        `items = ${JSON.stringify(items)}\nprint(len(items) - 1)`,
        "Последний индекс = длина минус 1."
      );
    }
    if (tier === 3) {
      return ex(
        `Перебери ${JSON.stringify(items)} через enumerate и выведи только индексы через пробел.`,
        `items = ${JSON.stringify(items)}\n`,
        Array.from({ length: items.length }, (_, i) => `${i}`).join(" ") + "\n",
        `items = ${JSON.stringify(items)}\nfor i, v in enumerate(items):\n    print(i, end=' ')\nprint()`,
        "end=' ' печатает без перевода строки."
      );
    }
    if (tier === 4) {
      return ex(
        `Найди индекс элемента «${items[1]}» в списке ${JSON.stringify(items)}.`,
        `items = ${JSON.stringify(items)}\n`,
        "1\n",
        `items = ${JSON.stringify(items)}\nprint(items.index('${items[1]}'))`,
        "index() возвращает позицию элемента."
      );
    }
    return ex(
      `Список ['x', 'y', 'z']. Выведи количество элементов с индексом > 0 через enumerate и счётчик.`,
      "items = ['x', 'y', 'z']\n",
      "2\n",
        "items = ['x', 'y', 'z']\ncount = 0\nfor i, v in enumerate(items):\n    if i > 0:\n        count = count + 1\nprint(count)",
      "Считай элементы, у которых индекс больше нуля."
    );
  },

  boss_combo: (tier, variant, levelId) => {
  const a = (levelId % 5) + 1;
  const b = (levelId % 4) + 2;
  return ex(
    `Босс-уровень ${levelId}: напиши функцию solve(a, b), которая возвращает a*b + a. Вызови solve(${a}, ${b}) и выведи.`,
    "def solve(a, b):\n    ...\n\nprint(solve(...))\n",
    `${a * b + a}\n`,
    `def solve(a, b):\n    return a * b + a\n\nprint(solve(${a}, ${b}))`,
    "Комбинируй умножение и сложение в return."
  );
  },
};

export function getIntermediateExercise(
  topic: string,
  tier: Tier,
  variant: number,
  levelId: number,
  exerciseMode: ExerciseMode = "write"
): Exercise {
  const hard =
    exerciseMode !== "write"
      ? getHardModeExercise("intermediate", exerciseMode, topic, tier, levelId)
      : null;
  if (hard) return hard;

  if (topic === "mini_project") {
    return applyTierHardness(
      MINI_PROJECT_GENERATORS.intermediate(tier, variant, levelId),
      tier
    );
  }

  const gen = INTERMEDIATE_GENERATORS[topic];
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
