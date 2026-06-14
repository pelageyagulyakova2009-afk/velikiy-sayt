/**
 * Генерирует data/story/arcBeats.ts и arcCheckpoints.ts с уникальным контентом.
 * Запуск: npx tsx scripts/generateStoryArcFiles.ts
 */
import fs from "fs";
import path from "path";

type Speaker =
  | "professor"
  | "pelageechka"
  | "narrator"
  | "hacker"
  | "hacker_veil"
  | "hacker_cipher"
  | "hacker_glitch"
  | "hacker_spectrum"
  | "player";

interface Line {
  speaker: Speaker;
  text: string;
}

interface Scene {
  title: string;
  lines: Line[];
  triggerExplosion?: boolean;
  location?: string;
  locationKey?: string;
  panelStyle?: "calm" | "glitch" | "alarm";
  sfx?: "bang" | "whoosh" | "pow" | "krack";
}

const HQ_LOCATIONS = [
  "lab",
  "monitoring",
  "command",
  "server",
  "corridor",
  "dev_wing",
  "terminal",
  "office",
  "tunnel",
  "mainframe",
];

const PANEL_LAYOUTS = ["dual", "triple", "wide", "splash"];

function locationForLevel(level: number): string {
  return HQ_LOCATIONS[Math.floor((level - 5) / 5) % HQ_LOCATIONS.length];
}

function panelStyleForLevel(level: number): "calm" | "glitch" | "alarm" {
  const styles: Array<"calm" | "glitch" | "alarm"> = ["calm", "glitch", "alarm"];
  return styles[Math.floor(level / 15) % styles.length];
}

function emitPanelsBlock(id: string, scene: Scene): string {
  const loc = scene.locationKey ?? "lab";
  const style = scene.panelStyle ?? "calm";
  const count = Math.min(3, Math.max(2, Math.ceil(scene.lines.length / 2)));
  const chunkSize = Math.max(1, Math.ceil(scene.lines.length / count));
  const panels: string[] = [];

  for (let i = 0; i < count; i++) {
    const chunk = scene.lines.slice(i * chunkSize, (i + 1) * chunkSize);
    if (!chunk.length) continue;
    const panelLines = chunk
      .map(
        (l) =>
          `          { speaker: "${l.speaker}", text: ${JSON.stringify(l.text)} },`
      )
      .join("\n");
    const caption =
      i === 0 && scene.location
        ? `\n        caption: ${JSON.stringify(scene.location)},`
        : "";
    const sfx =
      i === count - 1 && scene.sfx
        ? `\n        sfx: "${scene.sfx}",`
        : "";
    panels.push(`      {
        id: "${id}_p${i + 1}",
        layout: "${PANEL_LAYOUTS[i % PANEL_LAYOUTS.length]}",
        locationKey: ${JSON.stringify(loc)},
        panelStyle: "${style}",${caption}${sfx}
        lines: [
${panelLines}
        ],
      }`);
  }

  return `\n    pageTurn: true,
    panels: [
${panels.join(",\n")}
    ],`;
}

const NODES = [
  "мониторинг",
  "периметр",
  "дешифратор",
  "узел связи",
  "барьер",
  "туннель",
  "сервер",
  "архив",
  "шлюз",
  "резерв",
  "ядро",
  "антенна",
];

function nodeAt(level: number): string {
  return NODES[Math.floor((level - 1) / 5) % NODES.length];
}

function act(level: number): 1 | 2 | 3 {
  if (level <= 50) return 1;
  if (level <= 100) return 2;
  return 3;
}

function beatPlotIndex(level: number): number {
  const a = act(level);
  if (a === 1) return Math.floor((level - 5) / 5);
  if (a === 2) return Math.floor((level - 55) / 5);
  return Math.floor((level - 105) / 5);
}

function checkpointPlotIndex(level: number): number {
  const a = act(level);
  if (a === 1) return level / 10 - 1;
  if (a === 2) return level / 10 - 6;
  return level / 10 - 11;
}

const BEAT_PLOTS_ACT1: string[] = [
  "Хакеры включили ложную тревогу в мониторинге",
  "Периметр обнесли цифровым забором — нужен прорыв",
  "В дешифраторе подменили символы",
  "Узел связи шепчет чужие команды",
  "Барьер поглощает наши пакеты",
  "Туннель завален мусорным кодом",
  "Серверная дверь заблокирована изнутри",
  "Архив стёр половину файлов",
  "Шлюз требует пароль, которого нет",
  "Резервное копирование отравлено",
  "Ядро сети пульсирует красным",
  "Антенна ловит сигнал хакеров",
  "Камеры показывают пустой коридор — подмена",
  "Кофе-машина лаборатории шлёт вирусы (да, серьёзно)",
  "Лифт застрял между этажами с данными",
  "Принтер печатает угрозы вместо отчётов",
  "Wi-Fi переименован в «СДАВАЙТЕСЬ»",
  "Учётные записи стажёров под ударом",
  "Хакеры подделали голос Данила в колонках",
  "Пелагея нашла червя в блокноте на столе",
];

const BEAT_PLOTS_ACT2: string[] = [
  "Профессор оставил улику в логе уровня",
  "Из кабинета пришёл фрагмент пароля",
  "Хакеры перехватили чат Пелагеи",
  "Подменили задания в очереди",
  "Стажёрский терминал завис на чужом коде",
  "Хакеры отправили фейковый приказ «сдаться»",
  "В коридоре отключили свет",
  "Дверь кабинета профессора запечатана",
  "Пелагея ведёт бой в одиночку",
  "Вуаль намекнула: она была стажёром здесь",
  "Сигнал профессора слабеет",
  "Хакеры подделали сертификат лаборатории",
  "Резервный канал связи перерезан",
  "В логах найдена ловушка — мы её обошли",
  "Пелагея не спит третьи сутки",
  "Хакеры предлагают «сделку» — отказ",
  "Последний спокойный узел перед резервом",
  "Взрывная ловушка в резервном сервере!",
  "Связь с Данилом оборвана полностью",
  "Пелагея и игрок — последняя линия среднего ранга",
];

const BEAT_PLOTS_ACT3: string[] = [
  "Страж молчит — но ядро пульсирует",
  "Глитч оставил след в старом коде",
  "Хакеры подделали IP-адрес лаборатории",
  "Пелагея собирает улики для финала",
  "Ложный след ведёт в пустой архив",
  "Серверы перегреваются от атаки Стража",
  "Вуаль пишет: «Мы не хотели вредить»",
  "Шифр оставил ключ в комментарии кода",
  "Туннель данных завален битыми пакетами",
  "Антенна ловит сигнал Интерпола",
  "Пелагея нашла исходник Стража",
  "Хакеры предложили перемирие — отказ",
  "Ядро сети трескается по швам",
  "Последний ложный лог хакеров",
  "Профессор передал пароль из изолятора",
  "Глитч просит: «Исправьте меня»",
  "Страж требует финальный мини-тест",
  "NullReference сдаёт позиции",
  "Данные для Интерпола почти готовы",
  "Финальный рубеж — пять заданий до правды",
];

const CHECKPOINT_PLOTS_ACT1: string[] = [
  "Хакеры почти захватили терминал мониторинга",
  "Утечка данных с периметра — мы успели закрыть",
  "Дешифратор выдал ложный «успех» — ловушка",
  "Узел связи снова наш, но хакеры внутри сети",
  "Барьер восстановлен — они меняют тактику",
  "Туннель чист, но украдены метки времени",
  "Сервер отбит — хакеры злятся",
  "Архив спасён — часть логов всё ещё чужие",
  "Шлюз держится — следующая волна близко",
  "Резерв спасён — готовимся к штурму серверной",
];

const CHECKPOINT_PLOTS_ACT2: string[] = [
  "Улика №1: профессор жив и пишет из кабинета",
  "Улика №2: старый бэкдор закрыт навсегда",
  "Улика №3: хакеры подменили ответы в тесте",
  "Улика №4: связь с кабинетом — только текстом",
  "Улика №5: Пелагея приняла командование",
  "Улика №6: Вуаль призналась — была стажёром",
  "Улика №7: холодный архив существует",
  "Улика №8: взрыв на 200-м может быть фейком",
  "Улика №9: Спектр и Нуль вступили в игру",
  "Улика №10: данные спрятаны под лабораторией",
];

const CHECKPOINT_PLOTS_ACT3: string[] = [
  "Антидот №1: баг Глитча найден в логах",
  "Антидот №2: Страж — не враг, а защитник",
  "Антидот №3: IP хакеров почти вычислен",
  "Антидот №4: Вуаль сдаёт часть логов",
  "Антидот №5: ядро стабилизировано тестом",
  "Антидот №6: Шифр помогает починить Стража",
  "Антидот №7: ложный след отброшен",
  "Антидот №8: профессор слышен из изолятора",
  "Антидот №9: NullReference теряет контроль",
  "Антидот №10: финальные данные для Интерпола",
];

function beatPlot(level: number): string {
  const a = act(level);
  const idx = beatPlotIndex(level);
  if (a === 1) return BEAT_PLOTS_ACT1[idx] ?? BEAT_PLOTS_ACT1[0];
  if (a === 2) return BEAT_PLOTS_ACT2[idx] ?? BEAT_PLOTS_ACT2[0];
  return BEAT_PLOTS_ACT3[idx] ?? BEAT_PLOTS_ACT3[0];
}

function checkpointPlot(level: number): string {
  const a = act(level);
  const idx = checkpointPlotIndex(level);
  if (a === 1) return CHECKPOINT_PLOTS_ACT1[idx] ?? CHECKPOINT_PLOTS_ACT1[0];
  if (a === 2) return CHECKPOINT_PLOTS_ACT2[idx] ?? CHECKPOINT_PLOTS_ACT2[0];
  return CHECKPOINT_PLOTS_ACT3[idx] ?? CHECKPOINT_PLOTS_ACT3[0];
}

const BEAT_OVERRIDES: Partial<Record<number, Scene>> = {
  50: {
    title: "Взлом резерва",
    location: "Резервный узел · лаборатория",
    locationKey: "server",
    lines: [
      { speaker: "hacker", text: "[ СИСТЕМА ] Резервное копирование — удалено." },
      { speaker: "professor", text: "Половина пути ранга! Они бьют по бэкапам — узел «резерв» под ударом." },
      { speaker: "player", text: "Я восстановлю данные. Не остановимся на 50-м!" },
      { speaker: "pelageechka", text: "Держись! Это была их первая крупная атака." },
    ],
  },
  100: {
    title: "Штурм серверной",
    location: "Главный сервер · штурм",
    locationKey: "mainframe",
    lines: [
      { speaker: "narrator", text: "Сирена! Хакеры врываются в главную серверную!" },
      { speaker: "pelageechka", text: "Данил Евгеньевич внутри! Стажёр, это уровень 100 — мини-тест и судьба ранга!" },
      { speaker: "hacker", text: "[ СИСТЕМА ] Главный сервер — наш. Сдавайтесь." },
      { speaker: "player", text: "Нет! Я пройду мини-тест и вытащу лабораторию!" },
      { speaker: "professor", text: "Стажёр… я держу дверь. Беги к заданиям!" },
    ],
  },
  55: {
    title: "Книга улик · первая запись",
    location: "Командный пункт",
    locationKey: "command",
    lines: [
      { speaker: "pelageechka", text: "Стажёр, заводим книгу улик. Запись №1: Данил пишет из кабинета крошками в логах." },
      { speaker: "professor", text: "…если читаете… я жив… ищите узел «дешифратор»…" },
      { speaker: "player", text: "Записал. Уровень 55 — первая улика в деле." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Улики бесполезны. Средний ранг — наш." },
    ],
  },
  75: {
    title: "Улика · старый бэкдор",
    location: "Кабинет · цифровой след",
    locationKey: "office",
    lines: [
      { speaker: "pelageechka", text: "Улика №5! Хакеры нашли старый бэкдор — но мы его уже закрываем." },
      { speaker: "professor", text: "Стажёр… не доверяй взрывам на экране… смотри в архив…" },
      { speaker: "player", text: "Профессор, держитесь. Мы идём по следам." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Бэкдор закрыт. Временная победа." },
    ],
  },
  95: {
    title: "Улика · ловушка в логах",
    location: "Зал мониторинга",
    locationKey: "monitoring",
    lines: [
      { speaker: "narrator", text: "В логах — ловушка. Пелагея разобрала её за минуту." },
      { speaker: "pelageechka", text: "Улика №8: «взрыв резерва» — слово из сообщения Данила. Это подсказка, не угроза!" },
      { speaker: "player", text: "Значит, на 120-м нас ждёт не конец, а загадка." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Вы слишком умны. Это не поможет." },
    ],
  },
  120: {
    title: "Взрыв резерва",
    location: "Резервный сервер",
    locationKey: "cold_reserve",
    lines: [
      { speaker: "narrator", text: "Тревога! Резервный сервер — цель операции «NullReference»." },
      { speaker: "pelageechka", text: "Стажёр, мини-тест на 120-м — и сага начнётся. Не верь первому экрану!" },
      { speaker: "hacker", text: "[ СИСТЕМА ] Резерв будет наш." },
      { speaker: "player", text: "Мы готовы. Пять заданий — сейчас." },
    ],
  },
  105: {
    title: "Продвинутый ранг · тишина",
    location: "Тёмный дата-центр",
    locationKey: "dark_datacenter",
    lines: [
      { speaker: "narrator", text: "Связь с Данилом оборвана. Продвинутый ранг — тёмный и глубокий." },
      { speaker: "pelageechka", text: "Стажёр, мы вдвоём. Уровень 105 — первый шаг к правде о Страже." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Страж активирован. Вы не пройдёте." },
      { speaker: "player", text: "Мы уже прошли сто. Пройдём и сто пятьдесят." },
    ],
  },
  115: {
    title: "След Глитча",
    location: "Туннель данных",
    locationKey: "tunnel",
    lines: [
      { speaker: "pelageechka", text: "Глитч снова в логах — но теперь паттерн похож на баг, а не на человека." },
      { speaker: "narrator", text: "Узел «туннель». В коде — повторяющаяся ошибка divide_by_zero." },
      { speaker: "player", text: "Глитч — часть Стража. Записываю в книгу улик." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Не копайте глубже." },
    ],
  },
  125: {
    title: "Пожар в ядре",
    location: "Ядро сети",
    locationKey: "guardian_core",
    triggerExplosion: true,
    lines: [
      { speaker: "narrator", text: "Тревога! Ядро сети в огне — или Страж показывает нам симуляцию?" },
      { speaker: "pelageechka", text: "Стажёр, мини-тест на уровне 125 — последний рубеж перед финалом!" },
      { speaker: "hacker", text: "[ СИСТЕМА ] Ядро падёт через минуты." },
      { speaker: "player", text: "Тогда не будем терять секунды. Вперёд!" },
    ],
  },
  140: {
    title: "Антидот почти готов",
    location: "Зал улик",
    locationKey: "clue_hall",
    lines: [
      { speaker: "pelageechka", text: "Антидот для Стража почти собран. Остался финальный мини-тест на 150-м." },
      { speaker: "player", text: "Мы чиним ИИ, а не уничтожаем. Данил так и учил." },
      { speaker: "narrator", text: "Узел «ядро». Впереди — правда о Теневом Реестре." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Финал близко. Вы не готовы." },
    ],
  },
  150: {
    title: "Финальный узел",
    location: "Ядро Стража",
    locationKey: "guardian_core",
    lines: [
      { speaker: "pelageechka", text: "Мы у цели! Страж, хакеры, Данил — всё решит мини-тест!" },
      { speaker: "hacker", text: "[ СИСТЕМА ] Вы не дойдёте до конца." },
      { speaker: "player", text: "Уже дошли. Пять заданий — и конец войне." },
      { speaker: "narrator", text: "Последний мини-тест лаборатории Pytholingo." },
    ],
  },
};

const CHECKPOINT_OVERRIDES: Partial<Record<number, Scene>> = {
  10: {
    title: "Поворот · захват терминала",
    location: "Штаб B · мониторинг",
    locationKey: "monitoring",
    panelStyle: "alarm",
    sfx: "krack",
    lines: [
      { speaker: "narrator", text: "NullReference захватывает терминал мониторинга. Красный экран на всех постах." },
      { speaker: "hacker", text: "[ NullReference ] Терминал monitoring_01 — наш. Кризис: пять заданий." },
      { speaker: "pelageechka", text: "Стажёр, это первый кризис! Пять задач подряд — без права на ошибку!" },
      { speaker: "player", text: "Отбиваем терминал. Начинаю мини-тест." },
    ],
  },
  20: {
    title: "Поворот · Вуаль",
    location: "Штаб B · мониторинг",
    locationKey: "monitoring",
    panelStyle: "glitch",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Узел «мониторинг» — под контролем." },
      { speaker: "hacker_veil", text: "Приятно познакомиться. Я — Вуаль. Ваши логи за последние десять уровней — стёрты." },
      { speaker: "pelageechka", text: "Она была стажёром здесь… Стажёр, не верь ей!" },
      { speaker: "player", text: "Восстановим логи вручную. Вперёд." },
    ],
  },
  40: {
    title: "Поворот · Шифр",
    location: "Дешифратор · лаборатория",
    locationKey: "command",
    panelStyle: "glitch",
    lines: [
      { speaker: "player", text: "Кризис на 40-м сдан! Пять заданий — всё верно." },
      { speaker: "hacker_cipher", text: "Шифр на связи. Я подменил ответы в вашем тесте. Или нет?" },
      { speaker: "professor", text: "Стажёр… проверяй результат дважды… они играют с XOR…" },
      { speaker: "player", text: "Шифр, твои трюки не пройдут." },
    ],
  },
  60: {
    title: "Поворот · Глитч",
    location: "Туннель данных",
    locationKey: "tunnel",
    panelStyle: "alarm",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Но экран показал «УСПЕХ» слишком рано…" },
      { speaker: "hacker_glitch", text: "Это я. Глитч. Ложный успех — моя специальность. Смотри в код, не на экран." },
      { speaker: "pelageechka", text: "Обман! Стажёр, доверяй только выводу Python!" },
      { speaker: "player", text: "Глитч, тебя перепишем." },
    ],
  },
  70: {
    title: "Поворот · улика из изолятора",
    location: "Кабинет · цифровой след",
    locationKey: "office",
    panelStyle: "calm",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Узел «архив» — наш." },
      { speaker: "professor", text: "…стажёр… улика в логе… «холодный архив»… ищи на 120…" },
      { speaker: "pelageechka", text: "Записала! Данил жив и шлёт подсказки!" },
      { speaker: "player", text: "Держитесь, профессор. Мы идём." },
    ],
  },
  90: {
    title: "Поворот · перед бурей",
    location: "Зал мониторинга",
    locationKey: "monitoring",
    panelStyle: "glitch",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Узел «периметр» — наш." },
      { speaker: "professor", text: "…последнее… на 100-м… киберпредатель… будь готов…" },
      { speaker: "pelageechka", text: "Уровень 100 — штурм серверной! Сага и мини-тест!" },
      { speaker: "player", text: "Принято. Финал начального ранга — скоро." },
    ],
  },
  100: {
    title: "Данила захватили",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Пять заданий — все верны. Докладываю!" },
      { speaker: "narrator", text: "Хакеры врываются в серверную и уводят Данила Евгеньевича!" },
      { speaker: "pelageechka", text: "Нет! Профессора забрали! Стажёр, теперь я веду — но мы справимся!" },
      { speaker: "hacker", text: "[ СИСТЕМА ] Пользователь danil_e — изолирован." },
      { speaker: "player", text: "Мы его вернём. Средний ранг — начинаем." },
    ],
  },
  110: {
    title: "Поворот · улика из кабинета",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Узел «мониторинг» — под контролем." },
      { speaker: "professor", text: "Стажёр… слышу… первая улика: «холодный архив»… запомни…" },
      { speaker: "pelageechka", text: "Записала в книгу улик! Хакеры злятся — мы на верном пути!" },
      { speaker: "player", text: "Профессор, мы вас вытащим. Дальше — мой ход!" },
    ],
  },
  80: {
    title: "Поворот · Спектр",
    location: "Зал мониторинга",
    locationKey: "monitoring",
    panelStyle: "glitch",
    lines: [
      { speaker: "player", text: "Мини-тест на 80-м сдан! Пять заданий — всё верно." },
      { speaker: "hacker_spectrum", text: "Спектр здесь. То, что видишь на мониторе — подмена. Доверяй коду." },
      { speaker: "hacker", text: "[ NullReference ] Ветка данных раздвоена. Выбирай путь." },
      { speaker: "pelageechka", text: "Стажёр, впереди выбор ветки — мониторинг или архив!" },
    ],
  },
  95: {
    title: "Поворот · перед бурей",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Узел «периметр» — наш." },
      { speaker: "professor", text: "…последнее… на 120-м не верь экрану… данные внизу…" },
      { speaker: "pelageechka", text: "Данил предупредил о ловушке! Уровень 120 — будем готовы." },
      { speaker: "player", text: "Принято. Финал среднего ранга — скоро." },
    ],
  },
  120: {
    title: "После взрыва",
    lines: [
      { speaker: "player", text: "Мини-тест на 120-м сдан! Несмотря на хаос — данные целы!" },
      { speaker: "pelageechka", text: "Связи с Данилом нет… Продвинутый ранг — только мы двое!" },
      { speaker: "hacker", text: "[ СИСТЕМА ] Резерв уничтожен. Вы проиграли." },
      { speaker: "player", text: "Нет. Ещё тридцать уровней — и вы в Интерполе." },
    ],
  },
  150: {
    title: "Победа",
    lines: [
      { speaker: "player", text: "Финальный мини-тест пройден! Все сто пятьдесят уровней — за плечами!" },
      { speaker: "pelageechka", text: "IP хакеров у нас! Звоню в Интерпол!" },
      { speaker: "professor", text: "Стажёр… ты спас нас. Горжусь." },
      { speaker: "player", text: "Python — наше оружие. Лаборатория свободна!" },
    ],
  },
};

function buildBeat(level: number): Scene {
  const override = BEAT_OVERRIDES[level];
  if (override) return override;

  const node = nodeAt(level);
  const a = act(level);
  const plot = beatPlot(level);
  const isCheckpointLevel = level % 10 === 0;
  const lines: Line[] = [];

  if (a === 1) {
    lines.push(
      { speaker: "pelageechka", text: `Уровень ${level}: ${plot}! Узел «${node}».` },
      { speaker: "hacker", text: `[ СИСТЕМА ] Узел ${node}: доступ закрыт.` },
      { speaker: "player", text: "Я на связи. Разберусь с заданием." },
      { speaker: "professor", text: `Отлично. «${node}» — твой следующий шаг.` }
    );
  } else if (a === 2) {
    lines.push(
      { speaker: "hacker", text: `[ СИСТЕМА ] ${plot}.` },
      { speaker: "professor", text: `Стажёр… из кабинета: «${node}» — спаси, пока я заблокирован.` },
      { speaker: "pelageechka", text: `Я с тобой! Уровень ${level} — не отступаем.` },
      { speaker: "player", text: `Профессор, держитесь. Я иду на «${node}».` }
    );
  } else {
    lines.push(
      { speaker: "narrator", text: `${plot}. Узел «${node}».` },
      { speaker: "pelageechka", text: `Уровень ${level} — мы вдвоём. Страж где-то рядом.` },
      { speaker: "hacker", text: "[ СИСТЕМА ] Сопротивление бесполезно." },
      { speaker: "player", text: `«${node}» — наш. Ещё шаг к Интерполу.` }
    );
  }

  if (isCheckpointLevel && ![50, 100, 150].includes(level)) {
    lines.push({
      speaker: "professor",
      text:
        a === 1
          ? "Впереди кризис: пять заданий подряд по пройденному материалу!"
          : a === 2
            ? "Кризис на этом уровне — пять шагов, докажи, что помнишь всё за десять уровней!"
            : "Кризис! Пять заданий — и мы ближе к Интерполу!",
    });
  }

  const scene: Scene = {
    title: `Узел «${node}» · ур. ${level}`,
    lines,
    triggerExplosion: level === 125,
    location: `Узел «${node}» · лаборатория`,
    locationKey: locationForLevel(level),
    panelStyle: panelStyleForLevel(level),
  };

  if ([25, 50, 75, 100].includes(level)) {
    scene.location = `Узел «${node}» · лаборатория`;
    scene.locationKey = level >= 75 ? "office" : locationForLevel(level);
  }

  return scene;
}

function buildCheckpoint(level: number): Scene {
  const override = CHECKPOINT_OVERRIDES[level];
  if (override) return override;

  const node = nodeAt(level);
  const a = act(level);
  const plot = checkpointPlot(level);

  const lines: Line[] = [
    {
      speaker: "player",
      text: `Мини-тест пройден! Пять заданий сданы. Узел «${node}» — под контролем.`,
    },
    { speaker: "hacker", text: `[ СИСТЕМА ] ${plot}` },
  ];

  if (a === 1) {
    lines.push(
      { speaker: "professor", text: `Отличная работа! ${level / 10} мини-проверок позади. Дальше — «${node}».` },
      { speaker: "player", text: "Лаборатория держится. Я продолжаю!" }
    );
  } else if (a === 2) {
    lines.push(
      { speaker: "professor", text: `Слышу тебя из кабинета… ${plot}. Но ты справился.` },
      { speaker: "pelageechka", text: "Хакеры злятся — значит, мы на верном пути!" },
      { speaker: "player", text: "Профессор, мы вас вытащим. Дальше — мой ход!" }
    );
  } else {
    lines.push(
      { speaker: "pelageechka", text: `Записала в антидот! ${plot}. Мы сильнее!` },
      { speaker: "player", text: "Ещё немного — и Интерпол." }
    );
  }

  return {
    title: `Поворот · ур. ${level}`,
    lines,
    triggerExplosion: level === 125,
    location: `Кризис · ур. ${level}`,
    locationKey: locationForLevel(level),
    panelStyle: panelStyleForLevel(level),
  };
}

const CHECKPOINT_INTROS: Record<number, string> = {};
for (let level = 10; level <= 150; level += 10) {
  const node = nodeAt(level);
  const a = act(level);
  if (level === 50 || level === 100 || level === 150) {
    continue;
  }
  if (a === 1) {
    CHECKPOINT_INTROS[level] =
      `NullReference атакует «${node}»! Кризис: 5 заданий подряд (уровни ${level - 9}–${level}).`;
  } else if (a === 2) {
    CHECKPOINT_INTROS[level] =
      `Профессор заблокирован, но «${node}» нужно спасти. Пять сюжетных шагов без подсказок из редактора.`;
  } else {
    CHECKPOINT_INTROS[level] =
      `Критический узел «${node}». Пять заданий — Пелагея и ты против NullReference.`;
  }
}

function emitBeats(): string {
  const entries: string[] = [];
  for (let level = 5; level <= 150; level += 5) {
    const scene = buildBeat(level);
    const beatId = `beat_${level}`;
    const lines = scene.lines
      .map(
        (l) =>
          `      { speaker: "${l.speaker}", text: ${JSON.stringify(l.text)} },`
      )
      .join("\n");
    const explosion = scene.triggerExplosion
      ? "\n    triggerExplosion: true,"
      : "";
    const location = scene.location
      ? `\n    location: ${JSON.stringify(scene.location)},`
      : "";
    const locationKey = scene.locationKey
      ? `\n    locationKey: ${JSON.stringify(scene.locationKey)},`
      : "";
    const panelStyle = scene.panelStyle
      ? `\n    panelStyle: "${scene.panelStyle}",`
      : "";
    const panels = emitPanelsBlock(beatId, scene);
    entries.push(`  ${level}: {
    id: "${beatId}",
    title: ${JSON.stringify(scene.title)},${location}${locationKey}${panelStyle}
    lines: [
${lines}
    ],${panels}${explosion}
  }`);
  }
  return `/** Уникальные мини-диалоги каждые 5 уровней — сгенерировано scripts/generateStoryArcFiles.ts */
import type { Cutscene } from "@/data/cutscenes";

export const ARC_BEATS_BY_LEVEL: Record<number, Cutscene> = {
${entries.join(",\n")}
};

export function getArcBeat(level: number): Cutscene | undefined {
  return ARC_BEATS_BY_LEVEL[level];
}

export function getBeatPreview(level: number): string | undefined {
  const beat = ARC_BEATS_BY_LEVEL[level];
  if (!beat?.lines[0]) return undefined;
  const line = beat.lines[0];
  const names: Record<string, string> = {
    professor: "Данил Евгеньевич",
    pelageechka: "Пелагея",
    hacker: "Хакер",
    player: "Стажёр",
    narrator: "Система",
  };
  return \`\${names[line.speaker] ?? line.speaker}: «\${line.text}»\`;
}
`;
}

function emitCheckpoints(): string {
  const entries: string[] = [];
  for (let level = 10; level <= 150; level += 10) {
    const scene = buildCheckpoint(level);
    const checkpointId = `checkpoint_${level}`;
    const lines = scene.lines
      .map(
        (l) =>
          `      { speaker: "${l.speaker}", text: ${JSON.stringify(l.text)} },`
      )
      .join("\n");
    const explosion = scene.triggerExplosion
      ? "\n    triggerExplosion: true,"
      : "";
    const locationKey = scene.locationKey
      ? `\n    locationKey: ${JSON.stringify(scene.locationKey)},`
      : "";
    const panelStyle = scene.panelStyle
      ? `\n    panelStyle: "${scene.panelStyle}",`
      : "";
    const panels = emitPanelsBlock(checkpointId, scene);
    entries.push(`  ${level}: {
    id: "${checkpointId}",
    title: ${JSON.stringify(scene.title)},${locationKey}${panelStyle}
    lines: [
${lines}
    ],${panels}${explosion}
  }`);
  }

  const introEntries = Object.entries(CHECKPOINT_INTROS)
    .map(([k, v]) => `  ${k}: ${JSON.stringify(v)},`)
    .join("\n");

  return `/** Уникальные сюжетные повороты каждые 10 уровней — сгенерировано scripts/generateStoryArcFiles.ts */
import type { Cutscene } from "@/data/cutscenes";
import { getLevel50CheckpointIntro } from "@/data/story/level50Saga";
import { getLevel100CheckpointIntro } from "@/data/story/level100Saga";
import { getLevel150CheckpointIntro } from "@/data/story/level150Saga";

export const ARC_CHECKPOINTS_BY_LEVEL: Record<number, Cutscene> = {
${entries.join(",\n")}
};

const CHECKPOINT_INTROS: Record<number, string> = {
${introEntries}
};

export function getArcCheckpoint(level: number): Cutscene | undefined {
  return ARC_CHECKPOINTS_BY_LEVEL[level];
}

export function getCheckpointIntro(level: number): string {
  if (level === 50) return getLevel50CheckpointIntro();
  if (level === 100) return getLevel100CheckpointIntro();
  if (level === 150) return getLevel150CheckpointIntro();
  return (
    CHECKPOINT_INTROS[level] ??
    "Мини-кризис! Пять сюжетных заданий подряд по пройденному материалу!"
  );
}
`;
}

function emitMilestones(): string {
  return `/** Ключевые сюжетные вехи */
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
`;
}

const outDir = path.join(__dirname, "..", "data", "story");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "arcBeats.ts"), emitBeats());
fs.writeFileSync(path.join(outDir, "arcCheckpoints.ts"), emitCheckpoints());
fs.writeFileSync(path.join(outDir, "milestones.ts"), emitMilestones());
console.log("Generated data/story/arcBeats.ts, arcCheckpoints.ts, milestones.ts");
