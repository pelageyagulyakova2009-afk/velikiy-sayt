import type { Exercise, Tier } from "../types";
import { ex, pick } from "./helpers";

const WORDS = ["Python", "Лаборатория", "Пелагея", "Данил", "Стажёр", "Код", "Узел", "Сигнал", "Монитор", "Сервер"];
const FRUITS = ["яблоко", "банан", "груша", "слива", "киви", "манго", "вишня", "персик", "абрикос", "лимон"];
const CITIES = ["Москва", "Казань", "Томск", "Омск", "Пермь", "Тула", "Курск", "Псков", "Сочи", "Уфа"];

type Gen = (tier: Tier, variant: number, levelId: number) => Exercise;

const BEGINNER_GENERATORS: Record<string, Gen> = {
  print: (tier, variant, levelId) => {
    const w = pick(WORDS, variant + levelId);
    const n = (levelId % 9) + 1;
    if (tier === 1) {
      return ex(
        `Выведи на экран слово «${w}».`,
        "# Напиши код ниже\n",
        `${w}\n`,
        `print('${w}')`,
        "Нужна команда print. Текст пишут в кавычках."
      );
    }
    if (tier === 2) {
      const w2 = pick(CITIES, variant);
      return ex(
        `Выведи на экран два слова подряд: сначала «${w}», потом «${w2}» — каждое с новой строки.`,
        "# Две команды print\n",
        `${w}\n${w2}\n`,
        `print('${w}')\nprint('${w2}')`,
        "Используй две отдельные команды print — по одной на каждую строку."
      );
    }
    if (tier === 3) {
      return ex(
        `Выведи на экран число ${n} и слово «${w}» в одной строке через пробел (одна команда print).`,
        "# print с запятой\n",
        `${n} ${w}\n`,
        `print(${n}, '${w}')`,
        "В print можно передать несколько значений через запятую — они выведутся через пробел."
      );
    }
    if (tier === 4) {
      const sum = n + (variant % 5);
      return ex(
        `Посчитай ${n} + ${variant % 5} и выведи результат на экран одной командой print.`,
        "# print(выражение)\n",
        `${sum}\n`,
        `print(${n} + ${variant % 5})`,
        "Внутри print можно писать математическое выражение — Python сам посчитает."
      );
    }
    return ex(
      `В переменной node лежит число ${n}. Выведи на экран фразу «Узел:» и значение node (одна команда print).`,
      `node = ${n}\n`,
      `Узел: ${n}\n`,
      `node = ${n}\nprint('Узел:', node)`,
      "print('Узел:', node) выведет текст и значение переменной через пробел."
    );
  },

  variables: (tier, variant, levelId) => {
    const v = (levelId % 15) + 1;
    const name = pick(["score", "level", "count", "hp", "xp", "step", "wave", "rank", "node", "port"], variant);
    if (tier === 1) {
      return ex(
        `Сохрани число ${v} в переменную ${name} и покажи её на экране.`,
        `${name} = ...\n`,
        `${v}\n`,
        `${name} = ${v}\nprint(${name})`,
        "Сначала присвой значение переменной, потом выведи её через print."
      );
    }
    if (tier === 2) {
      const v2 = v + 3;
      return ex(
        `Создай переменную ${name} со значением ${v}, затем увеличь её на 2 и выведи новое значение.`,
        `${name} = ${v}\n`,
        `${v + 2}\n`,
        `${name} = ${v}\n${name} = ${name} + 2\nprint(${name})`,
        "Можно перезаписать переменную: взять старое значение и прибавить число."
      );
    }
    if (tier === 3) {
      const a = v;
      const b = (variant % 4) + 2;
      return ex(
        `В переменных a = ${a} и b = ${b} хранятся числа. Сохрани их сумму в ${name} и выведи.`,
        `a = ${a}\nb = ${b}\n${name} = ...\n`,
        `${a + b}\n`,
        `a = ${a}\nb = ${b}\n${name} = a + b\nprint(${name})`,
        "Сложи a и b, положи результат в новую переменную и выведи её."
      );
    }
    if (tier === 4) {
      return ex(
        `Поменяй местами значения: x = ${v}, y = ${v + 5}. После обмена выведи x (должно стать ${v + 5}).`,
        `x = ${v}\ny = ${v + 5}\n`,
        `${v + 5}\n`,
        `x = ${v}\ny = ${v + 5}\nx, y = y, x\nprint(x)`,
        "В Python можно обменять значения: x, y = y, x"
      );
    }
    return ex(
      `Создай три переменные a, b, c со значениями ${v}, ${v + 1}, ${v + 2}. Выведи сумму всех трёх.`,
      `a = ${v}\nb = ${v + 1}\nc = ${v + 2}\n`,
      `${v * 3 + 3}\n`,
      `a = ${v}\nb = ${v + 1}\nc = ${v + 2}\nprint(a + b + c)`,
      "Сложи три переменные внутри print."
    );
  },

  strings: (tier, variant, levelId) => {
    const s = pick(WORDS, variant + levelId);
    if (tier === 1) {
      return ex(
        `Запиши текст «${s}» в переменную msg и выведи msg на экран.`,
        "msg = ...\n",
        `${s}\n`,
        `msg = '${s}'\nprint(msg)`,
        "Текст хранят в кавычках. Чтобы показать переменную — print(msg)."
      );
    }
    if (tier === 2) {
      const city = pick(CITIES, levelId);
      return ex(
        `Склей строки «Привет, » и «${city}» в переменную greeting и выведи её.`,
        "greeting = ...\n",
        `Привет, ${city}\n`,
        `greeting = 'Привет, ' + '${city}'\nprint(greeting)`,
        "Строки склеивают знаком + между ними."
      );
    }
    if (tier === 3) {
      return ex(
        `В переменной word лежит «${s}». Выведи длину слова с помощью len(word).`,
        `word = '${s}'\n`,
        `${s.length}\n`,
        `word = '${s}'\nprint(len(word))`,
        "len() возвращает количество символов в строке."
      );
    }
    if (tier === 4) {
      const ch = s[0];
      return ex(
        `В переменной word = '${s}'. Выведи первый символ слова (индекс 0).`,
        `word = '${s}'\n`,
        `${ch}\n`,
        `word = '${s}'\nprint(word[0])`,
        "Первый символ строки — word[0], нумерация с нуля."
      );
    }
    return ex(
      `Проверь: строка «${s}» в верхнем регистре — это «${s.toUpperCase()}». Выведи word.upper() для word = '${s}'.`,
      `word = '${s}'\n`,
      `${s.toUpperCase()}\n`,
      `word = '${s}'\nprint(word.upper())`,
      "У строки есть метод upper() — он возвращает копию в верхнем регистре."
    );
  },

  numbers: (tier, variant, levelId) => {
    const a = (levelId % 6) + 1;
    const b = (variant % 5) + 2;
    if (tier === 1) {
      return ex(
        `В редакторе уже есть a = ${a} и b = ${b}. Выведи их сумму.`,
        `a = ${a}\nb = ${b}\n`,
        `${a + b}\n`,
        `a = ${a}\nb = ${b}\nprint(a + b)`,
        "Сложи переменные знаком + внутри print."
      );
    }
    if (tier === 2) {
      return ex(
        `Вычисли разность a − b для a = ${a + b} и b = ${b}. Выведи результат.`,
        `a = ${a + b}\nb = ${b}\n`,
        `${a}\n`,
        `a = ${a + b}\nb = ${b}\nprint(a - b)`,
        "Вычитание — знак минус между переменными."
      );
    }
    if (tier === 3) {
      return ex(
        `Умножь a на b для a = ${a} и b = ${b}. Выведи произведение.`,
        `a = ${a}\nb = ${b}\n`,
        `${a * b}\n`,
        `a = ${a}\nb = ${b}\nprint(a * b)`,
        "Умножение — знак * между числами."
      );
    }
    if (tier === 4) {
      const c = a * b;
      return ex(
        `Найди целую часть от деления ${c} на ${b} (оператор //). Выведи результат.`,
        `a = ${c}\nb = ${b}\n`,
        `${a}\n`,
        `a = ${c}\nb = ${b}\nprint(a // b)`,
        "Оператор // делит и отбрасывает дробную часть."
      );
    }
    return ex(
      `Найди остаток от деления ${a + 7} на ${b} (оператор %). Выведи результат.`,
      `a = ${a + 7}\nb = ${b}\n`,
      `${(a + 7) % b}\n`,
      `a = ${a + 7}\nb = ${b}\nprint(a % b)`,
      "Оператор % возвращает остаток от деления."
    );
  },

  if: (tier, variant, levelId) => {
    const age = 14 + (levelId % 10);
    if (tier === 1) {
      return ex(
        `В переменной age = ${age}. Если age > 18, выведи «Взрослый».`,
        `age = ${age}\n`,
        age > 18 ? "Взрослый\n" : "",
        `age = ${age}\nif age > 18:\n    print('Взрослый')`,
        "После if нужен отступ и команда print внутри блока."
      );
    }
    if (tier === 2) {
      const score = 50 + (levelId % 40);
      return ex(
        `Если score = ${score} больше 60, выведи «Сдал».`,
        `score = ${score}\n`,
        score > 60 ? "Сдал\n" : "",
        `score = ${score}\nif score > 60:\n    print('Сдал')`,
        "Условие: score > 60. Внутри if — print."
      );
    }
    if (tier === 3) {
      const temp = 30 + (levelId % 15);
      return ex(
        `Температура ${temp}°C. Если temp >= 35, выведи «Жарко».`,
        `temp = ${temp}\n`,
        temp >= 35 ? "Жарко\n" : "",
        `temp = ${temp}\nif temp >= 35:\n    print('Жарко')`,
        "Сравнение >= означает «больше или равно»."
      );
    }
    if (tier === 4) {
      const hp = levelId % 20;
      return ex(
        `HP = ${hp}. Если hp == 0, выведи «Поражение».`,
        `hp = ${hp}\n`,
        hp === 0 ? "Поражение\n" : "",
        `hp = ${hp}\nif hp == 0:\n    print('Поражение')`,
        "Проверка равенства — два знака ==, не один."
      );
    }
    return ex(
      `Уровень ${levelId % 50}. Если level % 2 == 0 (чётный), выведи «Чётный».`,
      `level = ${levelId % 50}\n`,
      (levelId % 50) % 2 === 0 ? "Чётный\n" : "",
      `level = ${levelId % 50}\nif level % 2 == 0:\n    print('Чётный')`,
      "Оператор % даёт остаток. Чётные числа делятся на 2 без остатка."
    );
  },

  if_else: (tier, variant, levelId) => {
    const age = 10 + (levelId % 15);
    const adult = age >= 18 ? "Взрослый" : "Ребёнок";
    if (tier <= 2) {
      return ex(
        `age = ${age}. Если age >= 18 — выведи «Взрослый», иначе — «Ребёнок».`,
        `age = ${age}\n`,
        `${adult}\n`,
        `age = ${age}\nif age >= 18:\n    print('Взрослый')\nelse:\n    print('Ребёнок')`,
        "else срабатывает, когда условие if ложно."
      );
    }
    if (tier === 3) {
      const score = 40 + (levelId % 50);
      const msg = score >= 50 ? "Прошёл" : "Не прошёл";
      return ex(
        `score = ${score}. Если score >= 50 — «Прошёл», иначе — «Не прошёл».`,
        `score = ${score}\n`,
        `${msg}\n`,
        `score = ${score}\nif score >= 50:\n    print('Прошёл')\nelse:\n    print('Не прошёл')`,
        "Ветка else — альтернатива, когда if не выполнился."
      );
    }
    if (tier === 4) {
      const n = levelId % 10;
      const msg = n % 2 === 0 ? "чётное" : "нечётное";
      return ex(
        `n = ${n}. Выведи «чётное» или «нечётное» в зависимости от n.`,
        `n = ${n}\n`,
        `${msg}\n`,
        `n = ${n}\nif n % 2 == 0:\n    print('чётное')\nelse:\n    print('нечётное')`,
        "Проверь остаток от деления на 2."
      );
    }
    return ex(
      `Пароль «${pick(WORDS, levelId)}». Если длина пароля >= 6 — «OK», иначе — «Короткий».`,
      `password = '${pick(WORDS, levelId)}'\n`,
      pick(WORDS, levelId).length >= 6 ? "OK\n" : "Короткий\n",
      `password = '${pick(WORDS, levelId)}'\nif len(password) >= 6:\n    print('OK')\nelse:\n    print('Короткий')`,
      "len(password) — длина строки. Сравни с 6."
    );
  },

  elif: (tier, variant, levelId) => {
    const score = 40 + (levelId % 55);
    let out = "Низкий";
    if (score >= 90) out = "Отлично";
    else if (score >= 70) out = "Хорошо";
    else if (score >= 50) out = "Средне";
    if (tier <= 2) {
      const short = score >= 50 ? "Средне" : "Низкий";
      return ex(
        `Оценка ${score}. Если >= 50, выведи «Средне», иначе «Низкий».`,
        `score = ${score}\n`,
        `${short}\n`,
        `score = ${score}\nif score >= 50:\n    print('Средне')\nelse:\n    print('Низкий')`,
        "if и else — две ветки без elif."
      );
    }
    if (tier <= 4) {
      const mid =
        score >= 70 ? "Хорошо" : score >= 50 ? "Средне" : "Низкий";
      return ex(
        `Оценка ${score}. >= 70 → «Хорошо», >= 50 → «Средне», иначе «Низкий».`,
        `score = ${score}\n`,
        `${mid}\n`,
        `score = ${score}\nif score >= 70:\n    print('Хорошо')\nelif score >= 50:\n    print('Средне')\nelse:\n    print('Низкий')`,
        "elif проверяет следующее условие, если предыдущее не сработало."
      );
    }
    return ex(
      `Оценка ${score}. >= 90 → «Отлично», >= 70 → «Хорошо», >= 50 → «Средне», иначе → «Низкий».`,
      `score = ${score}\n`,
      `${out}\n`,
      `score = ${score}\nif score >= 90:\n    print('Отлично')\nelif score >= 70:\n    print('Хорошо')\nelif score >= 50:\n    print('Средне')\nelse:\n    print('Низкий')`,
      "elif проверяет следующее условие, если предыдущее не сработало."
    );
  },

  lists: (tier, variant, levelId) => {
    const f1 = pick(FRUITS, levelId);
    const f2 = pick(FRUITS, levelId + 1);
    if (tier === 1) {
      return ex(
        `Создай список ['${f1}', '${f2}'] и выведи первый элемент.`,
        "items = [...]\n",
        `${f1}\n`,
        `items = ['${f1}', '${f2}']\nprint(items[0])`,
        "Первый элемент списка — с индексом 0."
      );
    }
    if (tier === 2) {
      return ex(
        `Список [${levelId % 5}, ${(levelId % 5) + 1}, ${(levelId % 5) + 2}]. Выведи последний элемент.`,
        `nums = [${levelId % 5}, ${(levelId % 5) + 1}, ${(levelId % 5) + 2}]\n`,
        `${(levelId % 5) + 2}\n`,
        `nums = [${levelId % 5}, ${(levelId % 5) + 1}, ${(levelId % 5) + 2}]\nprint(nums[2])`,
        "Последний элемент трёхэлементного списка — индекс 2."
      );
    }
    if (tier === 3) {
      const n = 3 + (levelId % 4);
      return ex(
        `Создай список из чисел 0..${n - 1} через range(${n}) и выведи длину списка.`,
        `nums = list(range(${n}))\n`,
        `${n}\n`,
        `nums = list(range(${n}))\nprint(len(nums))`,
        "list(range(n)) создаёт список от 0 до n-1."
      );
    }
    if (tier === 4) {
      const nums = [levelId % 10, (levelId % 10) + 5, (levelId % 10) + 10];
      return ex(
        `Список ${JSON.stringify(nums)}. Выведи сумму всех элементов через sum(nums).`,
        `nums = ${JSON.stringify(nums)}\n`,
        `${nums.reduce((a, b) => a + b, 0)}\n`,
        `nums = ${JSON.stringify(nums)}\nprint(sum(nums))`,
        "sum() складывает все числа в списке."
      );
    }
    return ex(
      `Создай список ['${f1}', '${f2}', '${pick(FRUITS, levelId + 2)}'] и выведи средний элемент.`,
      "items = [...]\n",
      `${f2}\n`,
      `items = ['${f1}', '${f2}', '${pick(FRUITS, levelId + 2)}']\nprint(items[1])`,
      "Средний элемент трёхэлементного списка — индекс 1."
    );
  },

  list_methods: (tier, variant, levelId) => {
    const item = pick(FRUITS, levelId);
    if (tier <= 2) {
      return ex(
        `Создай пустой список items, добавь «${item}» через append и выведи список.`,
        "items = []\n",
        `['${item}']\n`,
        `items = []\nitems.append('${item}')\nprint(items)`,
        "append() добавляет элемент в конец списка."
      );
    }
    if (tier === 3) {
      const items = [pick(FRUITS, levelId), pick(FRUITS, levelId + 1)];
      return ex(
        `Список ${JSON.stringify(items)}. Добавь «${item}» через append и выведи длину.`,
        `items = ${JSON.stringify(items)}\n`,
        `${items.length + 1}\n`,
        `items = ${JSON.stringify(items)}\nitems.append('${item}')\nprint(len(items))`,
        "После append длина списка увеличивается на 1."
      );
    }
    if (tier === 4) {
      return ex(
        `Список ['a', 'b', 'c']. Удали последний элемент через pop() и выведи список.`,
        "items = ['a', 'b', 'c']\n",
        "['a', 'b']\n",
        "items = ['a', 'b', 'c']\nitems.pop()\nprint(items)",
        "pop() убирает и возвращает последний элемент."
      );
    }
    return ex(
      `Список [${levelId % 5}, ${(levelId % 5) + 1}]. Вставь число 99 на позицию 1 через insert(1, 99) и выведи.`,
      `nums = [${levelId % 5}, ${(levelId % 5) + 1}]\n`,
      `[${levelId % 5}, 99, ${(levelId % 5) + 1}]\n`,
      `nums = [${levelId % 5}, ${(levelId % 5) + 1}]\nnums.insert(1, 99)\nprint(nums)`,
      "insert(позиция, значение) вставляет элемент в указанное место."
    );
  },

  for: (tier, variant, levelId) => {
    const n = 2 + (levelId % 4);
    if (tier === 1) {
      return ex(
        `Циклом for выведи числа от 0 до ${n - 1} — каждое с новой строки.`,
        `for i in range(${n}):\n    ...\n`,
        Array.from({ length: n }, (_, i) => `${i}`).join("\n") + "\n",
        `for i in range(${n}):\n    print(i)`,
        "range(n) даёт числа 0, 1, ..., n-1."
      );
    }
    if (tier === 2) {
      const items = FRUITS.slice(0, 3);
      return ex(
        `Выведи каждый фрукт из списка ${JSON.stringify(items)} — по одному на строку.`,
        `fruits = ${JSON.stringify(items)}\n`,
        items.join("\n") + "\n",
        `fruits = ${JSON.stringify(items)}\nfor f in fruits:\n    print(f)`,
        "for f in fruits перебирает каждый элемент списка."
      );
    }
    if (tier === 3) {
      const end = 3 + (levelId % 3);
      return ex(
        `Выведи сумму чисел от 1 до ${end} (используй цикл и переменную total).`,
        "total = 0\n",
        `${Array.from({ length: end }, (_, i) => i + 1).reduce((a, b) => a + b, 0)}\n`,
        `total = 0\nfor i in range(1, ${end + 1}):\n    total = total + i\nprint(total)`,
        "Накапливай сумму в переменной total внутри цикла."
      );
    }
    if (tier === 4) {
      return ex(
        `Выведи квадраты чисел 1, 2, 3 — каждый с новой строки.`,
        "for i in range(1, 4):\n    ...\n",
        "1\n4\n9\n",
        "for i in range(1, 4):\n    print(i * i)",
        "i * i — квадрат числа i."
      );
    }
    return ex(
      `Выведи только чётные числа от 0 до ${n * 2} (шаг 2 в range).`,
      `for i in range(0, ${n * 2 + 1}, 2):\n    ...\n`,
      Array.from({ length: n + 1 }, (_, i) => `${i * 2}`).join("\n") + "\n",
      `for i in range(0, ${n * 2 + 1}, 2):\n    print(i)`,
      "Третий аргумент range — шаг. range(0, 7, 2) → 0, 2, 4, 6."
    );
  },

  while: (tier, variant, levelId) => {
    const limit = 2 + (levelId % 3);
    if (tier === 1) {
      return ex(
        `Выведи числа 0 и 1 с помощью while (count < 2).`,
        "count = 0\nwhile count < 2:\n    ...\n",
        "0\n1\n",
        "count = 0\nwhile count < 2:\n    print(count)\n    count = count + 1",
        "Не забудь увеличивать count, иначе цикл не остановится."
      );
    }
    if (tier === 2) {
      return ex(
        `Выведи числа от 0 до ${limit - 1} через while.`,
        "count = 0\nwhile count < ...:\n    ...\n",
        Array.from({ length: limit }, (_, i) => `${i}`).join("\n") + "\n",
        `count = 0\nwhile count < ${limit}:\n    print(count)\n    count = count + 1`,
        "Условие while: count < нужное_число."
      );
    }
    if (tier === 3) {
      const target = 3 + (levelId % 4);
      let n = 1;
      while (n < target) n *= 2;
      return ex(
        `Умножай n на 2, пока n < ${target}. Начни с n = 1, выведи финальное n.`,
        "n = 1\nwhile n < ...:\n    ...\n",
        `${n}\n`,
        `n = 1\nwhile n < ${target}:\n    n = n * 2\nprint(n)`,
        "Внутри while меняй n, пока условие истинно."
      );
    }
    if (tier === 4) {
      return ex(
        `Считай от ${limit} до 1 вниз через while. Выведи каждое число.`,
        `n = ${limit}\nwhile n > 0:\n    ...\n`,
        Array.from({ length: limit }, (_, i) => `${limit - i}`).join("\n") + "\n",
        `n = ${limit}\nwhile n > 0:\n    print(n)\n    n = n - 1`,
        "Уменьшай n на 1 каждый раз."
      );
    }
    return ex(
      `Суммируй числа: начни total=0, n=1. Пока n <= ${limit}, добавляй n к total. Выведи total.`,
      "total = 0\nn = 1\n",
      `${Array.from({ length: limit }, (_, i) => i + 1).reduce((a, b) => a + b, 0)}\n`,
      `total = 0\nn = 1\nwhile n <= ${limit}:\n    total = total + n\n    n = n + 1\nprint(total)`,
      "Накапливай сумму в total, увеличивай n."
    );
  },

  comments: (tier, variant, levelId) => {
    const w = pick(WORDS, levelId);
    return ex(
      `Напиши комментарий # узел ${levelId}, затем выведи «${w}».`,
      `# узел ${levelId}\n`,
      `${w}\n`,
      `# узел ${levelId}\nprint('${w}')`,
      "Комментарий начинается с # — Python его не выполняет."
    );
  },

  len: (tier, variant, levelId) => {
    const s = pick(WORDS, levelId);
    const items = [pick(FRUITS, levelId), pick(FRUITS, levelId + 1), pick(FRUITS, levelId + 2)];
    if (tier <= 2) {
      return ex(
        `Выведи длину строки «${s}» через len().`,
        `text = '${s}'\n`,
        `${s.length}\n`,
        `text = '${s}'\nprint(len(text))`,
        "len(text) — количество символов."
      );
    }
    if (tier === 3) {
      return ex(
        `Список ${JSON.stringify(items)}. Выведи количество элементов.`,
        `items = ${JSON.stringify(items)}\n`,
        `${items.length}\n`,
        `items = ${JSON.stringify(items)}\nprint(len(items))`,
        "len() работает и со списками."
      );
    }
    if (tier === 4) {
      return ex(
        `Строка «${s}-${levelId}». Выведи len() этой строки.`,
        `text = '${s}-${levelId}'\n`,
        `${s.length + 1 + String(levelId).length}\n`,
        `text = '${s}-${levelId}'\nprint(len(text))`,
        "Считаются все символы, включая дефис и цифры."
      );
    }
    return ex(
      `Пустой список []. Добавь ${items.length} элемента через append и выведи len.`,
      "items = []\n",
      `${items.length}\n`,
      `items = []\n${items.map((x) => `items.append('${x}')`).join("\n")}\nprint(len(items))`,
      "После append длина списка растёт."
    );
  },

  string_concat: (tier, variant, levelId) => {
    const a = pick(WORDS, levelId);
    const b = pick(CITIES, levelId);
    if (tier <= 2) {
      return ex(
        `Склей «${a}» и «${b}» через + и выведи результат.`,
        "a = ...\nb = ...\n",
        `${a}${b}\n`,
        `a = '${a}'\nb = '${b}'\nprint(a + b)`,
        "Строки склеивают знаком + без пробела."
      );
    }
    if (tier === 3) {
      return ex(
        `Используй f-строку: выведи «Узел ${levelId}: ${a}».`,
        `name = '${a}'\n`,
        `Узел ${levelId}: ${a}\n`,
        `name = '${a}'\nprint(f'Узел ${levelId}: {name}')`,
        "f-строка: f'текст {переменная}' подставляет значение."
      );
    }
    if (tier === 4) {
      return ex(
        `Повтори строку «${a}» три раза через умножение строки (* 3).`,
        `s = '${a}'\n`,
        `${a.repeat(3)}\n`,
        `s = '${a}'\nprint(s * 3)`,
        "Строку можно умножить на число — она повторится."
      );
    }
    return ex(
      `Собери сообщение: «Сигнал:» + пробел + «${b}» + « (узел ${levelId})». Выведи.`,
      `city = '${b}'\n`,
      `Сигнал: ${b} (узел ${levelId})\n`,
      `city = '${b}'\nprint('Сигнал: ' + city + ' (узел ${levelId})')`,
      "Склеивай несколько строк и чисел через +."
    );
  },

  input_io: (tier, variant, levelId) => {
    const name = pick(WORDS, variant + levelId);
    if (tier <= 2) {
      return ex(
        `Переменная answer уже хранит ввод пользователя «${name}». Выведи answer (как после input()).`,
        `answer = '${name}'\n`,
        `${name}\n`,
        `answer = '${name}'\nprint(answer)`,
        "input() кладёт текст в переменную. Здесь answer — это уже «введённый» текст."
      );
    }
    if (tier === 3) {
      const n = (levelId % 7) + 1;
      return ex(
        `Пользователь ввёл число ${n} (лежит в num). Выведи «Вы ввели:» и num через print с запятой.`,
        `num = ${n}\n`,
        `Вы ввели: ${n}\n`,
        `num = ${n}\nprint('Вы ввели:', num)`,
        "print('Вы ввели:', num) — текст и число через запятую."
      );
    }
    if (tier === 4) {
      return ex(
        `Две строки от пользователя: a='${name}', b='${pick(CITIES, levelId)}'. Выведи их через пробел (один print).`,
        `a = '${name}'\nb = '${pick(CITIES, levelId)}'\n`,
        `${name} ${pick(CITIES, levelId)}\n`,
        `a = '${name}'\nb = '${pick(CITIES, levelId)}'\nprint(a, b)`,
        "print(a, b) выводит значения через пробел."
      );
    }
    return ex(
      `Собери приветствие: name='${name}', выведи «Привет, {name}!» через f-строку (как после input имени).`,
      `name = '${name}'\n`,
      `Привет, ${name}!\n`,
      `name = '${name}'\nprint(f'Привет, {name}!')`,
      "f-строка подставляет переменную в фигурных скобках."
    );
  },

  range: (tier, variant, levelId) => {
    const stop = (levelId % 4) + 3;
    if (tier <= 2) {
      return ex(
        `Выведи числа от 0 до ${stop - 1} — по одному на строке (цикл for и range(${stop})).`,
        "for i in range(...):\n    ...\n",
        `${Array.from({ length: stop }, (_, i) => i).join("\n")}\n`,
        `for i in range(${stop}):\n    print(i)`,
        "range(n) даёт 0, 1, 2, … до n-1."
      );
    }
    if (tier === 3) {
      const start = 1;
      return ex(
        `Выведи числа от ${start} до ${stop} (range(${start}, ${stop + 1})).`,
        "for n in range(...):\n    ...\n",
        `${Array.from({ length: stop }, (_, i) => i + start).join("\n")}\n`,
        `for n in range(${start}, ${stop + 1}):\n    print(n)`,
        "range(начало, конец) — конец не включается."
      );
    }
    if (tier === 4) {
      const total = Array.from({ length: stop }, (_, i) => i).reduce((a, b) => a + b, 0);
      return ex(
        `Посчитай сумму чисел от 0 до ${stop - 1} через for и range. Выведи сумму.`,
        "total = 0\n",
        `${total}\n`,
        `total = 0\nfor i in range(${stop}):\n    total = total + i\nprint(total)`,
        "Накапливай сумму в переменной total."
      );
    }
    const step = 2;
    const seq = Array.from({ length: Math.ceil(stop / step) }, (_, i) => i * step);
    return ex(
      `Выведи чётные числа 0, 2, … через range(0, ${stop}, ${step}).`,
      "for x in range(0, ..., ...):\n    ...\n",
      `${seq.join("\n")}\n`,
      `for x in range(0, ${stop}, ${step}):\n    print(x)`,
      "Третий аргумент range — шаг."
    );
  },

  math_ops: (tier, variant, levelId) => {
    const a = (levelId % 8) + 2;
    const b = (variant % 4) + 2;
    if (tier <= 2) {
      return ex(
        `Вычисли ${a} ** 2 (возведение в степень) и выведи результат.`,
        "# a ** 2\n",
        `${a * a}\n`,
        `print(${a} ** 2)`,
        "Оператор ** — степень. 5 ** 2 = 25."
      );
    }
    if (tier === 3) {
      const q = Math.floor((a * 7 + b) / b);
      const r = (a * 7 + b) % b;
      return ex(
        `Число ${a * 7 + b}: выведи целую часть деления на ${b} (//) и остаток (%) — две строки.`,
        `n = ${a * 7 + b}\n`,
        `${q}\n${r}\n`,
        `n = ${a * 7 + b}\nprint(n // ${b})\nprint(n % ${b})`,
        "// — целое деление, % — остаток."
      );
    }
    if (tier === 4) {
      return ex(
        `Округли ${a}.${b} до целого через round() и выведи.`,
        `x = ${a}.${b}\n`,
        `${Math.round(a + b / 10)}\n`,
        `x = ${a}.${b}\nprint(round(x))`,
        "round() округляет float."
      );
    }
    return ex(
      `Выведи abs(${a - b * 3}) — модуль числа ${a - b * 3}.`,
      `x = ${a - b * 3}\n`,
      `${Math.abs(a - b * 3)}\n`,
      `x = ${a - b * 3}\nprint(abs(x))`,
      "abs() убирает минус у отрицательных."
    );
  },

  break_continue: (tier, variant, levelId) => {
    const limit = (levelId % 3) + 4;
    if (tier <= 2) {
      return ex(
        `Цикл for по range(${limit}): выведи только числа меньше 3 (if + continue).`,
        "for i in range(...):\n    ...\n",
        "0\n1\n2\n",
        `for i in range(${limit}):\n    if i >= 3:\n        continue\n    print(i)`,
        "continue пропускает остаток итерации."
      );
    }
    if (tier === 3) {
      return ex(
        `Цикл for: выведи числа 0..${limit - 1}, но остановись на 3 (break).`,
        "for i in range(...):\n    ...\n",
        "0\n1\n2\n3\n",
        `for i in range(${limit}):\n    if i == 4:\n        break\n    print(i)`,
        "break выходит из цикла сразу."
      );
    }
    if (tier === 4) {
      let out = "";
      for (let i = 1; i <= limit; i++) {
        if (i % 2 === 0) continue;
        out += `${i}\n`;
      }
      return ex(
        `Выведи нечётные от 1 до ${limit} (for + if + continue).`,
        "for i in range(1, ...):\n    ...\n",
        out,
        `for i in range(1, ${limit + 1}):\n    if i % 2 == 0:\n        continue\n    print(i)`,
        "Пропускай чётные через continue."
      );
    }
    let total = 0;
    for (let i = 1; i <= limit; i++) {
      total += i;
      if (total > 5) break;
    }
    return ex(
      `Суммируй числа 1..${limit}, но если сумма > 5 — break. Выведи итоговую сумму.`,
      "total = 0\n",
      `${total}\n`,
      `total = 0\nfor i in range(1, ${limit + 1}):\n    total += i\n    if total > 5:\n        break\nprint(total)`,
      "break полезен, когда условие достигнуто раньше конца."
    );
  },

  mini_project: (tier, variant, levelId) => {
    const secret = (levelId % 5) + 3;
    const guess = secret - 1;
    const projects = [
      () =>
        ex(
          `Мини-проект «Угадайка»: secret=${secret}, guess=${guess}. Если guess==secret — «Угадал!», иначе «Мимо!».`,
          `secret = ${secret}\nguess = ${guess}\n`,
          guess === secret ? "Угадал!\n" : "Мимо!\n",
          `secret = ${secret}\nguess = ${guess}\nif guess == secret:\n    print('Угадал!')\nelse:\n    print('Мимо!')`,
          "Stepik-модуль 8: сравни guess и secret в if."
        ),
      () =>
        ex(
          `Мини-проект «Пароль»: из символов a,b,c,${levelId % 9} собери пароль длины 3 и выведи.`,
          "chars = 'abc'\n",
          `abc${levelId % 9}`.slice(0, 3) + "\n",
          `chars = 'abc${levelId % 9}'\nprint(chars[0] + chars[1] + chars[2])`,
          "Индексы 0, 1, 2 — три символа пароля."
        ),
      () => {
        const shift = 1;
        const letter = "A";
        const enc = String.fromCharCode(letter.charCodeAt(0) + shift);
        return ex(
          `Мини-проект «Шифр»: сдвинь букву '${letter}' на ${shift} позицию (chr(ord('${letter}')+${shift})) и выведи.`,
          `letter = '${letter}'\n`,
          `${enc}\n`,
          `letter = '${letter}'\nprint(chr(ord(letter) + ${shift}))`,
          "ord() — код символа, chr() — символ по коду."
        );
      },
    ];
    return pick(projects, variant + levelId)();
  },
};

export function getBeginnerExercise(
  topic: string,
  tier: Tier,
  variant: number,
  levelId: number
): Exercise {
  const gen = BEGINNER_GENERATORS[topic];
  if (!gen) {
    return ex(
      `Уровень ${levelId}: выведи «Готово».`,
      "# код\n",
      "Готово\n",
      "print('Готово')",
      "Используй print."
    );
  }
  return gen(tier, variant, levelId);
}
