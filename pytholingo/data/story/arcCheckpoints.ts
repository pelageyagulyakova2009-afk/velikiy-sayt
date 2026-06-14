/** Уникальные сюжетные повороты каждые 10 уровней — сгенерировано scripts/generateStoryArcFiles.ts */
import type { Cutscene } from "@/data/cutscenes";
import { getLevel50CheckpointIntro } from "@/data/story/level50Saga";
import { getLevel100CheckpointIntro } from "@/data/story/level100Saga";
import { getLevel150CheckpointIntro } from "@/data/story/level150Saga";

export const ARC_CHECKPOINTS_BY_LEVEL: Record<number, Cutscene> = {
  10: {
    id: "checkpoint_10",
    title: "Поворот · захват терминала",
    locationKey: "monitoring",
    panelStyle: "alarm",
    lines: [
      { speaker: "narrator", text: "NullReference захватывает терминал мониторинга. Красный экран на всех постах." },
      { speaker: "hacker", text: "[ NullReference ] Терминал monitoring_01 — наш. Кризис: пять заданий." },
      { speaker: "pelageechka", text: "Стажёр, это первый кризис! Пять задач подряд — без права на ошибку!" },
      { speaker: "player", text: "Отбиваем терминал. Начинаю мини-тест." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "checkpoint_10_p1",
        layout: "dual",
        locationKey: "monitoring",
        panelStyle: "alarm",
        caption: "Штаб B · мониторинг",
        lines: [
          { speaker: "narrator", text: "NullReference захватывает терминал мониторинга. Красный экран на всех постах." },
          { speaker: "hacker", text: "[ NullReference ] Терминал monitoring_01 — наш. Кризис: пять заданий." },
        ],
      },
      {
        id: "checkpoint_10_p2",
        layout: "triple",
        locationKey: "monitoring",
        panelStyle: "alarm",
        sfx: "krack",
        lines: [
          { speaker: "pelageechka", text: "Стажёр, это первый кризис! Пять задач подряд — без права на ошибку!" },
          { speaker: "player", text: "Отбиваем терминал. Начинаю мини-тест." },
        ],
      }
    ],
  },
  20: {
    id: "checkpoint_20",
    title: "Поворот · Вуаль",
    locationKey: "monitoring",
    panelStyle: "glitch",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Узел «мониторинг» — под контролем." },
      { speaker: "hacker_veil", text: "Приятно познакомиться. Я — Вуаль. Ваши логи за последние десять уровней — стёрты." },
      { speaker: "pelageechka", text: "Она была стажёром здесь… Стажёр, не верь ей!" },
      { speaker: "player", text: "Восстановим логи вручную. Вперёд." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "checkpoint_20_p1",
        layout: "dual",
        locationKey: "monitoring",
        panelStyle: "glitch",
        caption: "Штаб B · мониторинг",
        lines: [
          { speaker: "player", text: "Мини-тест пройден! Узел «мониторинг» — под контролем." },
          { speaker: "hacker_veil", text: "Приятно познакомиться. Я — Вуаль. Ваши логи за последние десять уровней — стёрты." },
        ],
      },
      {
        id: "checkpoint_20_p2",
        layout: "triple",
        locationKey: "monitoring",
        panelStyle: "glitch",
        lines: [
          { speaker: "pelageechka", text: "Она была стажёром здесь… Стажёр, не верь ей!" },
          { speaker: "player", text: "Восстановим логи вручную. Вперёд." },
        ],
      }
    ],
  },
  30: {
    id: "checkpoint_30",
    title: "Поворот · ур. 30",
    locationKey: "dev_wing",
    panelStyle: "alarm",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Пять заданий сданы. Узел «туннель» — под контролем." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Дешифратор выдал ложный «успех» — ловушка" },
      { speaker: "professor", text: "Отличная работа! 3 мини-проверок позади. Дальше — «туннель»." },
      { speaker: "player", text: "Лаборатория держится. Я продолжаю!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "checkpoint_30_p1",
        layout: "dual",
        locationKey: "dev_wing",
        panelStyle: "alarm",
        caption: "Кризис · ур. 30",
        lines: [
          { speaker: "player", text: "Мини-тест пройден! Пять заданий сданы. Узел «туннель» — под контролем." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Дешифратор выдал ложный «успех» — ловушка" },
        ],
      },
      {
        id: "checkpoint_30_p2",
        layout: "triple",
        locationKey: "dev_wing",
        panelStyle: "alarm",
        lines: [
          { speaker: "professor", text: "Отличная работа! 3 мини-проверок позади. Дальше — «туннель»." },
          { speaker: "player", text: "Лаборатория держится. Я продолжаю!" },
        ],
      }
    ],
  },
  40: {
    id: "checkpoint_40",
    title: "Поворот · Шифр",
    locationKey: "command",
    panelStyle: "glitch",
    lines: [
      { speaker: "player", text: "Кризис на 40-м сдан! Пять заданий — всё верно." },
      { speaker: "hacker_cipher", text: "Шифр на связи. Я подменил ответы в вашем тесте. Или нет?" },
      { speaker: "professor", text: "Стажёр… проверяй результат дважды… они играют с XOR…" },
      { speaker: "player", text: "Шифр, твои трюки не пройдут." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "checkpoint_40_p1",
        layout: "dual",
        locationKey: "command",
        panelStyle: "glitch",
        caption: "Дешифратор · лаборатория",
        lines: [
          { speaker: "player", text: "Кризис на 40-м сдан! Пять заданий — всё верно." },
          { speaker: "hacker_cipher", text: "Шифр на связи. Я подменил ответы в вашем тесте. Или нет?" },
        ],
      },
      {
        id: "checkpoint_40_p2",
        layout: "triple",
        locationKey: "command",
        panelStyle: "glitch",
        lines: [
          { speaker: "professor", text: "Стажёр… проверяй результат дважды… они играют с XOR…" },
          { speaker: "player", text: "Шифр, твои трюки не пройдут." },
        ],
      }
    ],
  },
  50: {
    id: "checkpoint_50",
    title: "Поворот · ур. 50",
    locationKey: "mainframe",
    panelStyle: "calm",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Пять заданий сданы. Узел «резерв» — под контролем." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Барьер восстановлен — они меняют тактику" },
      { speaker: "professor", text: "Отличная работа! 5 мини-проверок позади. Дальше — «резерв»." },
      { speaker: "player", text: "Лаборатория держится. Я продолжаю!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "checkpoint_50_p1",
        layout: "dual",
        locationKey: "mainframe",
        panelStyle: "calm",
        caption: "Кризис · ур. 50",
        lines: [
          { speaker: "player", text: "Мини-тест пройден! Пять заданий сданы. Узел «резерв» — под контролем." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Барьер восстановлен — они меняют тактику" },
        ],
      },
      {
        id: "checkpoint_50_p2",
        layout: "triple",
        locationKey: "mainframe",
        panelStyle: "calm",
        lines: [
          { speaker: "professor", text: "Отличная работа! 5 мини-проверок позади. Дальше — «резерв»." },
          { speaker: "player", text: "Лаборатория держится. Я продолжаю!" },
        ],
      }
    ],
  },
  60: {
    id: "checkpoint_60",
    title: "Поворот · Глитч",
    locationKey: "tunnel",
    panelStyle: "alarm",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Но экран показал «УСПЕХ» слишком рано…" },
      { speaker: "hacker_glitch", text: "Это я. Глитч. Ложный успех — моя специальность. Смотри в код, не на экран." },
      { speaker: "pelageechka", text: "Обман! Стажёр, доверяй только выводу Python!" },
      { speaker: "player", text: "Глитч, тебя перепишем." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "checkpoint_60_p1",
        layout: "dual",
        locationKey: "tunnel",
        panelStyle: "alarm",
        caption: "Туннель данных",
        lines: [
          { speaker: "player", text: "Мини-тест пройден! Но экран показал «УСПЕХ» слишком рано…" },
          { speaker: "hacker_glitch", text: "Это я. Глитч. Ложный успех — моя специальность. Смотри в код, не на экран." },
        ],
      },
      {
        id: "checkpoint_60_p2",
        layout: "triple",
        locationKey: "tunnel",
        panelStyle: "alarm",
        lines: [
          { speaker: "pelageechka", text: "Обман! Стажёр, доверяй только выводу Python!" },
          { speaker: "player", text: "Глитч, тебя перепишем." },
        ],
      }
    ],
  },
  70: {
    id: "checkpoint_70",
    title: "Поворот · улика из изолятора",
    locationKey: "office",
    panelStyle: "calm",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Узел «архив» — наш." },
      { speaker: "professor", text: "…стажёр… улика в логе… «холодный архив»… ищи на 120…" },
      { speaker: "pelageechka", text: "Записала! Данил жив и шлёт подсказки!" },
      { speaker: "player", text: "Держитесь, профессор. Мы идём." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "checkpoint_70_p1",
        layout: "dual",
        locationKey: "office",
        panelStyle: "calm",
        caption: "Кабинет · цифровой след",
        lines: [
          { speaker: "player", text: "Мини-тест пройден! Узел «архив» — наш." },
          { speaker: "professor", text: "…стажёр… улика в логе… «холодный архив»… ищи на 120…" },
        ],
      },
      {
        id: "checkpoint_70_p2",
        layout: "triple",
        locationKey: "office",
        panelStyle: "calm",
        lines: [
          { speaker: "pelageechka", text: "Записала! Данил жив и шлёт подсказки!" },
          { speaker: "player", text: "Держитесь, профессор. Мы идём." },
        ],
      }
    ],
  },
  80: {
    id: "checkpoint_80",
    title: "Поворот · Спектр",
    locationKey: "monitoring",
    panelStyle: "glitch",
    lines: [
      { speaker: "player", text: "Мини-тест на 80-м сдан! Пять заданий — всё верно." },
      { speaker: "hacker_spectrum", text: "Спектр здесь. То, что видишь на мониторе — подмена. Доверяй коду." },
      { speaker: "hacker", text: "[ NullReference ] Ветка данных раздвоена. Выбирай путь." },
      { speaker: "pelageechka", text: "Стажёр, впереди выбор ветки — мониторинг или архив!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "checkpoint_80_p1",
        layout: "dual",
        locationKey: "monitoring",
        panelStyle: "glitch",
        caption: "Зал мониторинга",
        lines: [
          { speaker: "player", text: "Мини-тест на 80-м сдан! Пять заданий — всё верно." },
          { speaker: "hacker_spectrum", text: "Спектр здесь. То, что видишь на мониторе — подмена. Доверяй коду." },
        ],
      },
      {
        id: "checkpoint_80_p2",
        layout: "triple",
        locationKey: "monitoring",
        panelStyle: "glitch",
        lines: [
          { speaker: "hacker", text: "[ NullReference ] Ветка данных раздвоена. Выбирай путь." },
          { speaker: "pelageechka", text: "Стажёр, впереди выбор ветки — мониторинг или архив!" },
        ],
      }
    ],
  },
  90: {
    id: "checkpoint_90",
    title: "Поворот · перед бурей",
    locationKey: "monitoring",
    panelStyle: "glitch",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Узел «периметр» — наш." },
      { speaker: "professor", text: "…последнее… на 100-м… киберпредатель… будь готов…" },
      { speaker: "pelageechka", text: "Уровень 100 — штурм серверной! Сага и мини-тест!" },
      { speaker: "player", text: "Принято. Финал начального ранга — скоро." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "checkpoint_90_p1",
        layout: "dual",
        locationKey: "monitoring",
        panelStyle: "glitch",
        caption: "Зал мониторинга",
        lines: [
          { speaker: "player", text: "Мини-тест пройден! Узел «периметр» — наш." },
          { speaker: "professor", text: "…последнее… на 100-м… киберпредатель… будь готов…" },
        ],
      },
      {
        id: "checkpoint_90_p2",
        layout: "triple",
        locationKey: "monitoring",
        panelStyle: "glitch",
        lines: [
          { speaker: "pelageechka", text: "Уровень 100 — штурм серверной! Сага и мини-тест!" },
          { speaker: "player", text: "Принято. Финал начального ранга — скоро." },
        ],
      }
    ],
  },
  100: {
    id: "checkpoint_100",
    title: "Данила захватили",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Пять заданий — все верны. Докладываю!" },
      { speaker: "narrator", text: "Хакеры врываются в серверную и уводят Данила Евгеньевича!" },
      { speaker: "pelageechka", text: "Нет! Профессора забрали! Стажёр, теперь я веду — но мы справимся!" },
      { speaker: "hacker", text: "[ СИСТЕМА ] Пользователь danil_e — изолирован." },
      { speaker: "player", text: "Мы его вернём. Средний ранг — начинаем." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "checkpoint_100_p1",
        layout: "dual",
        locationKey: "lab",
        panelStyle: "calm",
        lines: [
          { speaker: "player", text: "Мини-тест пройден! Пять заданий — все верны. Докладываю!" },
          { speaker: "narrator", text: "Хакеры врываются в серверную и уводят Данила Евгеньевича!" },
        ],
      },
      {
        id: "checkpoint_100_p2",
        layout: "triple",
        locationKey: "lab",
        panelStyle: "calm",
        lines: [
          { speaker: "pelageechka", text: "Нет! Профессора забрали! Стажёр, теперь я веду — но мы справимся!" },
          { speaker: "hacker", text: "[ СИСТЕМА ] Пользователь danil_e — изолирован." },
        ],
      },
      {
        id: "checkpoint_100_p3",
        layout: "wide",
        locationKey: "lab",
        panelStyle: "calm",
        lines: [
          { speaker: "player", text: "Мы его вернём. Средний ранг — начинаем." },
        ],
      }
    ],
  },
  110: {
    id: "checkpoint_110",
    title: "Поворот · улика из кабинета",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Узел «мониторинг» — под контролем." },
      { speaker: "professor", text: "Стажёр… слышу… первая улика: «холодный архив»… запомни…" },
      { speaker: "pelageechka", text: "Записала в книгу улик! Хакеры злятся — мы на верном пути!" },
      { speaker: "player", text: "Профессор, мы вас вытащим. Дальше — мой ход!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "checkpoint_110_p1",
        layout: "dual",
        locationKey: "lab",
        panelStyle: "calm",
        lines: [
          { speaker: "player", text: "Мини-тест пройден! Узел «мониторинг» — под контролем." },
          { speaker: "professor", text: "Стажёр… слышу… первая улика: «холодный архив»… запомни…" },
        ],
      },
      {
        id: "checkpoint_110_p2",
        layout: "triple",
        locationKey: "lab",
        panelStyle: "calm",
        lines: [
          { speaker: "pelageechka", text: "Записала в книгу улик! Хакеры злятся — мы на верном пути!" },
          { speaker: "player", text: "Профессор, мы вас вытащим. Дальше — мой ход!" },
        ],
      }
    ],
  },
  120: {
    id: "checkpoint_120",
    title: "После взрыва",
    lines: [
      { speaker: "player", text: "Мини-тест на 120-м сдан! Несмотря на хаос — данные целы!" },
      { speaker: "pelageechka", text: "Связи с Данилом нет… Продвинутый ранг — только мы двое!" },
      { speaker: "hacker", text: "[ СИСТЕМА ] Резерв уничтожен. Вы проиграли." },
      { speaker: "player", text: "Нет. Ещё тридцать уровней — и вы в Интерполе." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "checkpoint_120_p1",
        layout: "dual",
        locationKey: "lab",
        panelStyle: "calm",
        lines: [
          { speaker: "player", text: "Мини-тест на 120-м сдан! Несмотря на хаос — данные целы!" },
          { speaker: "pelageechka", text: "Связи с Данилом нет… Продвинутый ранг — только мы двое!" },
        ],
      },
      {
        id: "checkpoint_120_p2",
        layout: "triple",
        locationKey: "lab",
        panelStyle: "calm",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] Резерв уничтожен. Вы проиграли." },
          { speaker: "player", text: "Нет. Ещё тридцать уровней — и вы в Интерполе." },
        ],
      }
    ],
  },
  130: {
    id: "checkpoint_130",
    title: "Поворот · ур. 130",
    locationKey: "dev_wing",
    panelStyle: "alarm",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Пять заданий сданы. Узел «периметр» — под контролем." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Антидот №3: IP хакеров почти вычислен" },
      { speaker: "pelageechka", text: "Записала в антидот! Антидот №3: IP хакеров почти вычислен. Мы сильнее!" },
      { speaker: "player", text: "Ещё немного — и Интерпол." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "checkpoint_130_p1",
        layout: "dual",
        locationKey: "dev_wing",
        panelStyle: "alarm",
        caption: "Кризис · ур. 130",
        lines: [
          { speaker: "player", text: "Мини-тест пройден! Пять заданий сданы. Узел «периметр» — под контролем." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Антидот №3: IP хакеров почти вычислен" },
        ],
      },
      {
        id: "checkpoint_130_p2",
        layout: "triple",
        locationKey: "dev_wing",
        panelStyle: "alarm",
        lines: [
          { speaker: "pelageechka", text: "Записала в антидот! Антидот №3: IP хакеров почти вычислен. Мы сильнее!" },
          { speaker: "player", text: "Ещё немного — и Интерпол." },
        ],
      }
    ],
  },
  140: {
    id: "checkpoint_140",
    title: "Поворот · ур. 140",
    locationKey: "office",
    panelStyle: "calm",
    lines: [
      { speaker: "player", text: "Мини-тест пройден! Пять заданий сданы. Узел «узел связи» — под контролем." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Антидот №4: Вуаль сдаёт часть логов" },
      { speaker: "pelageechka", text: "Записала в антидот! Антидот №4: Вуаль сдаёт часть логов. Мы сильнее!" },
      { speaker: "player", text: "Ещё немного — и Интерпол." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "checkpoint_140_p1",
        layout: "dual",
        locationKey: "office",
        panelStyle: "calm",
        caption: "Кризис · ур. 140",
        lines: [
          { speaker: "player", text: "Мини-тест пройден! Пять заданий сданы. Узел «узел связи» — под контролем." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Антидот №4: Вуаль сдаёт часть логов" },
        ],
      },
      {
        id: "checkpoint_140_p2",
        layout: "triple",
        locationKey: "office",
        panelStyle: "calm",
        lines: [
          { speaker: "pelageechka", text: "Записала в антидот! Антидот №4: Вуаль сдаёт часть логов. Мы сильнее!" },
          { speaker: "player", text: "Ещё немного — и Интерпол." },
        ],
      }
    ],
  },
  150: {
    id: "checkpoint_150",
    title: "Победа",
    lines: [
      { speaker: "player", text: "Финальный мини-тест пройден! Все сто пятьдесят уровней — за плечами!" },
      { speaker: "pelageechka", text: "IP хакеров у нас! Звоню в Интерпол!" },
      { speaker: "professor", text: "Стажёр… ты спас нас. Горжусь." },
      { speaker: "player", text: "Python — наше оружие. Лаборатория свободна!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "checkpoint_150_p1",
        layout: "dual",
        locationKey: "lab",
        panelStyle: "calm",
        lines: [
          { speaker: "player", text: "Финальный мини-тест пройден! Все сто пятьдесят уровней — за плечами!" },
          { speaker: "pelageechka", text: "IP хакеров у нас! Звоню в Интерпол!" },
        ],
      },
      {
        id: "checkpoint_150_p2",
        layout: "triple",
        locationKey: "lab",
        panelStyle: "calm",
        lines: [
          { speaker: "professor", text: "Стажёр… ты спас нас. Горжусь." },
          { speaker: "player", text: "Python — наше оружие. Лаборатория свободна!" },
        ],
      }
    ],
  }
};

const CHECKPOINT_INTROS: Record<number, string> = {
  10: "NullReference атакует «периметр»! Кризис: 5 заданий подряд (уровни 1–10).",
  20: "NullReference атакует «узел связи»! Кризис: 5 заданий подряд (уровни 11–20).",
  30: "NullReference атакует «туннель»! Кризис: 5 заданий подряд (уровни 21–30).",
  40: "NullReference атакует «архив»! Кризис: 5 заданий подряд (уровни 31–40).",
  60: "Профессор заблокирован, но «антенна» нужно спасти. Пять сюжетных шагов без подсказок из редактора.",
  70: "Профессор заблокирован, но «периметр» нужно спасти. Пять сюжетных шагов без подсказок из редактора.",
  80: "Профессор заблокирован, но «узел связи» нужно спасти. Пять сюжетных шагов без подсказок из редактора.",
  90: "Профессор заблокирован, но «туннель» нужно спасти. Пять сюжетных шагов без подсказок из редактора.",
  110: "Критический узел «резерв». Пять заданий — Пелагея и ты против NullReference.",
  120: "Критический узел «антенна». Пять заданий — Пелагея и ты против NullReference.",
  130: "Критический узел «периметр». Пять заданий — Пелагея и ты против NullReference.",
  140: "Критический узел «узел связи». Пять заданий — Пелагея и ты против NullReference.",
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
