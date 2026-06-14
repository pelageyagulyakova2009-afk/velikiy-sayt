/** Уникальные мини-диалоги каждые 5 уровней — сгенерировано scripts/generateStoryArcFiles.ts */
import type { Cutscene } from "@/data/cutscenes";

export const ARC_BEATS_BY_LEVEL: Record<number, Cutscene> = {
  5: {
    id: "beat_5",
    title: "Узел «мониторинг» · ур. 5",
    location: "Узел «мониторинг» · лаборатория",
    locationKey: "lab",
    panelStyle: "calm",
    lines: [
      { speaker: "pelageechka", text: "Уровень 5: Хакеры включили ложную тревогу в мониторинге! Узел «мониторинг»." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Узел мониторинг: доступ закрыт." },
      { speaker: "player", text: "Я на связи. Разберусь с заданием." },
      { speaker: "professor", text: "Отлично. «мониторинг» — твой следующий шаг." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_5_p1",
        layout: "dual",
        locationKey: "lab",
        panelStyle: "calm",
        caption: "Узел «мониторинг» · лаборатория",
        lines: [
          { speaker: "pelageechka", text: "Уровень 5: Хакеры включили ложную тревогу в мониторинге! Узел «мониторинг»." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Узел мониторинг: доступ закрыт." },
        ],
      },
      {
        id: "beat_5_p2",
        layout: "triple",
        locationKey: "lab",
        panelStyle: "calm",
        lines: [
          { speaker: "player", text: "Я на связи. Разберусь с заданием." },
          { speaker: "professor", text: "Отлично. «мониторинг» — твой следующий шаг." },
        ],
      }
    ],
  },
  10: {
    id: "beat_10",
    title: "Узел «периметр» · ур. 10",
    location: "Узел «периметр» · лаборатория",
    locationKey: "monitoring",
    panelStyle: "calm",
    lines: [
      { speaker: "pelageechka", text: "Уровень 10: Периметр обнесли цифровым забором — нужен прорыв! Узел «периметр»." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Узел периметр: доступ закрыт." },
      { speaker: "player", text: "Я на связи. Разберусь с заданием." },
      { speaker: "professor", text: "Отлично. «периметр» — твой следующий шаг." },
      { speaker: "professor", text: "Впереди кризис: пять заданий подряд по пройденному материалу!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_10_p1",
        layout: "dual",
        locationKey: "monitoring",
        panelStyle: "calm",
        caption: "Узел «периметр» · лаборатория",
        lines: [
          { speaker: "pelageechka", text: "Уровень 10: Периметр обнесли цифровым забором — нужен прорыв! Узел «периметр»." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Узел периметр: доступ закрыт." },
        ],
      },
      {
        id: "beat_10_p2",
        layout: "triple",
        locationKey: "monitoring",
        panelStyle: "calm",
        lines: [
          { speaker: "player", text: "Я на связи. Разберусь с заданием." },
          { speaker: "professor", text: "Отлично. «периметр» — твой следующий шаг." },
        ],
      },
      {
        id: "beat_10_p3",
        layout: "wide",
        locationKey: "monitoring",
        panelStyle: "calm",
        lines: [
          { speaker: "professor", text: "Впереди кризис: пять заданий подряд по пройденному материалу!" },
        ],
      }
    ],
  },
  15: {
    id: "beat_15",
    title: "Узел «дешифратор» · ур. 15",
    location: "Узел «дешифратор» · лаборатория",
    locationKey: "command",
    panelStyle: "glitch",
    lines: [
      { speaker: "pelageechka", text: "Уровень 15: В дешифраторе подменили символы! Узел «дешифратор»." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Узел дешифратор: доступ закрыт." },
      { speaker: "player", text: "Я на связи. Разберусь с заданием." },
      { speaker: "professor", text: "Отлично. «дешифратор» — твой следующий шаг." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_15_p1",
        layout: "dual",
        locationKey: "command",
        panelStyle: "glitch",
        caption: "Узел «дешифратор» · лаборатория",
        lines: [
          { speaker: "pelageechka", text: "Уровень 15: В дешифраторе подменили символы! Узел «дешифратор»." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Узел дешифратор: доступ закрыт." },
        ],
      },
      {
        id: "beat_15_p2",
        layout: "triple",
        locationKey: "command",
        panelStyle: "glitch",
        lines: [
          { speaker: "player", text: "Я на связи. Разберусь с заданием." },
          { speaker: "professor", text: "Отлично. «дешифратор» — твой следующий шаг." },
        ],
      }
    ],
  },
  20: {
    id: "beat_20",
    title: "Узел «узел связи» · ур. 20",
    location: "Узел «узел связи» · лаборатория",
    locationKey: "server",
    panelStyle: "glitch",
    lines: [
      { speaker: "pelageechka", text: "Уровень 20: Узел связи шепчет чужие команды! Узел «узел связи»." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Узел узел связи: доступ закрыт." },
      { speaker: "player", text: "Я на связи. Разберусь с заданием." },
      { speaker: "professor", text: "Отлично. «узел связи» — твой следующий шаг." },
      { speaker: "professor", text: "Впереди кризис: пять заданий подряд по пройденному материалу!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_20_p1",
        layout: "dual",
        locationKey: "server",
        panelStyle: "glitch",
        caption: "Узел «узел связи» · лаборатория",
        lines: [
          { speaker: "pelageechka", text: "Уровень 20: Узел связи шепчет чужие команды! Узел «узел связи»." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Узел узел связи: доступ закрыт." },
        ],
      },
      {
        id: "beat_20_p2",
        layout: "triple",
        locationKey: "server",
        panelStyle: "glitch",
        lines: [
          { speaker: "player", text: "Я на связи. Разберусь с заданием." },
          { speaker: "professor", text: "Отлично. «узел связи» — твой следующий шаг." },
        ],
      },
      {
        id: "beat_20_p3",
        layout: "wide",
        locationKey: "server",
        panelStyle: "glitch",
        lines: [
          { speaker: "professor", text: "Впереди кризис: пять заданий подряд по пройденному материалу!" },
        ],
      }
    ],
  },
  25: {
    id: "beat_25",
    title: "Узел «барьер» · ур. 25",
    location: "Узел «барьер» · лаборатория",
    locationKey: "corridor",
    panelStyle: "glitch",
    lines: [
      { speaker: "pelageechka", text: "Уровень 25: Барьер поглощает наши пакеты! Узел «барьер»." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Узел барьер: доступ закрыт." },
      { speaker: "player", text: "Я на связи. Разберусь с заданием." },
      { speaker: "professor", text: "Отлично. «барьер» — твой следующий шаг." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_25_p1",
        layout: "dual",
        locationKey: "corridor",
        panelStyle: "glitch",
        caption: "Узел «барьер» · лаборатория",
        lines: [
          { speaker: "pelageechka", text: "Уровень 25: Барьер поглощает наши пакеты! Узел «барьер»." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Узел барьер: доступ закрыт." },
        ],
      },
      {
        id: "beat_25_p2",
        layout: "triple",
        locationKey: "corridor",
        panelStyle: "glitch",
        lines: [
          { speaker: "player", text: "Я на связи. Разберусь с заданием." },
          { speaker: "professor", text: "Отлично. «барьер» — твой следующий шаг." },
        ],
      }
    ],
  },
  30: {
    id: "beat_30",
    title: "Узел «туннель» · ур. 30",
    location: "Узел «туннель» · лаборатория",
    locationKey: "dev_wing",
    panelStyle: "alarm",
    lines: [
      { speaker: "pelageechka", text: "Уровень 30: Туннель завален мусорным кодом! Узел «туннель»." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Узел туннель: доступ закрыт." },
      { speaker: "player", text: "Я на связи. Разберусь с заданием." },
      { speaker: "professor", text: "Отлично. «туннель» — твой следующий шаг." },
      { speaker: "professor", text: "Впереди кризис: пять заданий подряд по пройденному материалу!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_30_p1",
        layout: "dual",
        locationKey: "dev_wing",
        panelStyle: "alarm",
        caption: "Узел «туннель» · лаборатория",
        lines: [
          { speaker: "pelageechka", text: "Уровень 30: Туннель завален мусорным кодом! Узел «туннель»." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Узел туннель: доступ закрыт." },
        ],
      },
      {
        id: "beat_30_p2",
        layout: "triple",
        locationKey: "dev_wing",
        panelStyle: "alarm",
        lines: [
          { speaker: "player", text: "Я на связи. Разберусь с заданием." },
          { speaker: "professor", text: "Отлично. «туннель» — твой следующий шаг." },
        ],
      },
      {
        id: "beat_30_p3",
        layout: "wide",
        locationKey: "dev_wing",
        panelStyle: "alarm",
        lines: [
          { speaker: "professor", text: "Впереди кризис: пять заданий подряд по пройденному материалу!" },
        ],
      }
    ],
  },
  35: {
    id: "beat_35",
    title: "Узел «сервер» · ур. 35",
    location: "Узел «сервер» · лаборатория",
    locationKey: "terminal",
    panelStyle: "alarm",
    lines: [
      { speaker: "pelageechka", text: "Уровень 35: Серверная дверь заблокирована изнутри! Узел «сервер»." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Узел сервер: доступ закрыт." },
      { speaker: "player", text: "Я на связи. Разберусь с заданием." },
      { speaker: "professor", text: "Отлично. «сервер» — твой следующий шаг." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_35_p1",
        layout: "dual",
        locationKey: "terminal",
        panelStyle: "alarm",
        caption: "Узел «сервер» · лаборатория",
        lines: [
          { speaker: "pelageechka", text: "Уровень 35: Серверная дверь заблокирована изнутри! Узел «сервер»." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Узел сервер: доступ закрыт." },
        ],
      },
      {
        id: "beat_35_p2",
        layout: "triple",
        locationKey: "terminal",
        panelStyle: "alarm",
        lines: [
          { speaker: "player", text: "Я на связи. Разберусь с заданием." },
          { speaker: "professor", text: "Отлично. «сервер» — твой следующий шаг." },
        ],
      }
    ],
  },
  40: {
    id: "beat_40",
    title: "Узел «архив» · ур. 40",
    location: "Узел «архив» · лаборатория",
    locationKey: "office",
    panelStyle: "alarm",
    lines: [
      { speaker: "pelageechka", text: "Уровень 40: Архив стёр половину файлов! Узел «архив»." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Узел архив: доступ закрыт." },
      { speaker: "player", text: "Я на связи. Разберусь с заданием." },
      { speaker: "professor", text: "Отлично. «архив» — твой следующий шаг." },
      { speaker: "professor", text: "Впереди кризис: пять заданий подряд по пройденному материалу!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_40_p1",
        layout: "dual",
        locationKey: "office",
        panelStyle: "alarm",
        caption: "Узел «архив» · лаборатория",
        lines: [
          { speaker: "pelageechka", text: "Уровень 40: Архив стёр половину файлов! Узел «архив»." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Узел архив: доступ закрыт." },
        ],
      },
      {
        id: "beat_40_p2",
        layout: "triple",
        locationKey: "office",
        panelStyle: "alarm",
        lines: [
          { speaker: "player", text: "Я на связи. Разберусь с заданием." },
          { speaker: "professor", text: "Отлично. «архив» — твой следующий шаг." },
        ],
      },
      {
        id: "beat_40_p3",
        layout: "wide",
        locationKey: "office",
        panelStyle: "alarm",
        lines: [
          { speaker: "professor", text: "Впереди кризис: пять заданий подряд по пройденному материалу!" },
        ],
      }
    ],
  },
  45: {
    id: "beat_45",
    title: "Узел «шлюз» · ур. 45",
    location: "Узел «шлюз» · лаборатория",
    locationKey: "tunnel",
    panelStyle: "calm",
    lines: [
      { speaker: "pelageechka", text: "Уровень 45: Шлюз требует пароль, которого нет! Узел «шлюз»." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Узел шлюз: доступ закрыт." },
      { speaker: "player", text: "Я на связи. Разберусь с заданием." },
      { speaker: "professor", text: "Отлично. «шлюз» — твой следующий шаг." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_45_p1",
        layout: "dual",
        locationKey: "tunnel",
        panelStyle: "calm",
        caption: "Узел «шлюз» · лаборатория",
        lines: [
          { speaker: "pelageechka", text: "Уровень 45: Шлюз требует пароль, которого нет! Узел «шлюз»." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Узел шлюз: доступ закрыт." },
        ],
      },
      {
        id: "beat_45_p2",
        layout: "triple",
        locationKey: "tunnel",
        panelStyle: "calm",
        lines: [
          { speaker: "player", text: "Я на связи. Разберусь с заданием." },
          { speaker: "professor", text: "Отлично. «шлюз» — твой следующий шаг." },
        ],
      }
    ],
  },
  50: {
    id: "beat_50",
    title: "Взлом резерва",
    location: "Резервный узел · лаборатория",
    locationKey: "server",
    lines: [
      { speaker: "hacker", text: "[ СИСТЕМА ] Резервное копирование — удалено." },
      { speaker: "professor", text: "Половина пути ранга! Они бьют по бэкапам — узел «резерв» под ударом." },
      { speaker: "player", text: "Я восстановлю данные. Не остановимся на 50-м!" },
      { speaker: "pelageechka", text: "Держись! Это была их первая крупная атака." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_50_p1",
        layout: "dual",
        locationKey: "server",
        panelStyle: "calm",
        caption: "Резервный узел · лаборатория",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] Резервное копирование — удалено." },
          { speaker: "professor", text: "Половина пути ранга! Они бьют по бэкапам — узел «резерв» под ударом." },
        ],
      },
      {
        id: "beat_50_p2",
        layout: "triple",
        locationKey: "server",
        panelStyle: "calm",
        lines: [
          { speaker: "player", text: "Я восстановлю данные. Не остановимся на 50-м!" },
          { speaker: "pelageechka", text: "Держись! Это была их первая крупная атака." },
        ],
      }
    ],
  },
  55: {
    id: "beat_55",
    title: "Книга улик · первая запись",
    location: "Командный пункт",
    locationKey: "command",
    lines: [
      { speaker: "pelageechka", text: "Стажёр, заводим книгу улик. Запись №1: Данил пишет из кабинета крошками в логах." },
      { speaker: "professor", text: "…если читаете… я жив… ищите узел «дешифратор»…" },
      { speaker: "player", text: "Записал. Уровень 55 — первая улика в деле." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Улики бесполезны. Средний ранг — наш." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_55_p1",
        layout: "dual",
        locationKey: "command",
        panelStyle: "calm",
        caption: "Командный пункт",
        lines: [
          { speaker: "pelageechka", text: "Стажёр, заводим книгу улик. Запись №1: Данил пишет из кабинета крошками в логах." },
          { speaker: "professor", text: "…если читаете… я жив… ищите узел «дешифратор»…" },
        ],
      },
      {
        id: "beat_55_p2",
        layout: "triple",
        locationKey: "command",
        panelStyle: "calm",
        lines: [
          { speaker: "player", text: "Записал. Уровень 55 — первая улика в деле." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Улики бесполезны. Средний ранг — наш." },
        ],
      }
    ],
  },
  60: {
    id: "beat_60",
    title: "Узел «антенна» · ур. 60",
    location: "Узел «антенна» · лаборатория",
    locationKey: "monitoring",
    panelStyle: "glitch",
    lines: [
      { speaker: "hacker", text: "[ СИСТЕМА ] Из кабинета пришёл фрагмент пароля." },
      { speaker: "professor", text: "Стажёр… из кабинета: «антенна» — спаси, пока я заблокирован." },
      { speaker: "pelageechka", text: "Я с тобой! Уровень 60 — не отступаем." },
      { speaker: "player", text: "Профессор, держитесь. Я иду на «антенна»." },
      { speaker: "professor", text: "Кризис на этом уровне — пять шагов, докажи, что помнишь всё за десять уровней!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_60_p1",
        layout: "dual",
        locationKey: "monitoring",
        panelStyle: "glitch",
        caption: "Узел «антенна» · лаборатория",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] Из кабинета пришёл фрагмент пароля." },
          { speaker: "professor", text: "Стажёр… из кабинета: «антенна» — спаси, пока я заблокирован." },
        ],
      },
      {
        id: "beat_60_p2",
        layout: "triple",
        locationKey: "monitoring",
        panelStyle: "glitch",
        lines: [
          { speaker: "pelageechka", text: "Я с тобой! Уровень 60 — не отступаем." },
          { speaker: "player", text: "Профессор, держитесь. Я иду на «антенна»." },
        ],
      },
      {
        id: "beat_60_p3",
        layout: "wide",
        locationKey: "monitoring",
        panelStyle: "glitch",
        lines: [
          { speaker: "professor", text: "Кризис на этом уровне — пять шагов, докажи, что помнишь всё за десять уровней!" },
        ],
      }
    ],
  },
  65: {
    id: "beat_65",
    title: "Узел «мониторинг» · ур. 65",
    location: "Узел «мониторинг» · лаборатория",
    locationKey: "command",
    panelStyle: "glitch",
    lines: [
      { speaker: "hacker", text: "[ СИСТЕМА ] Хакеры перехватили чат Пелагеи." },
      { speaker: "professor", text: "Стажёр… из кабинета: «мониторинг» — спаси, пока я заблокирован." },
      { speaker: "pelageechka", text: "Я с тобой! Уровень 65 — не отступаем." },
      { speaker: "player", text: "Профессор, держитесь. Я иду на «мониторинг»." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_65_p1",
        layout: "dual",
        locationKey: "command",
        panelStyle: "glitch",
        caption: "Узел «мониторинг» · лаборатория",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] Хакеры перехватили чат Пелагеи." },
          { speaker: "professor", text: "Стажёр… из кабинета: «мониторинг» — спаси, пока я заблокирован." },
        ],
      },
      {
        id: "beat_65_p2",
        layout: "triple",
        locationKey: "command",
        panelStyle: "glitch",
        lines: [
          { speaker: "pelageechka", text: "Я с тобой! Уровень 65 — не отступаем." },
          { speaker: "player", text: "Профессор, держитесь. Я иду на «мониторинг»." },
        ],
      }
    ],
  },
  70: {
    id: "beat_70",
    title: "Узел «периметр» · ур. 70",
    location: "Узел «периметр» · лаборатория",
    locationKey: "server",
    panelStyle: "glitch",
    lines: [
      { speaker: "hacker", text: "[ СИСТЕМА ] Подменили задания в очереди." },
      { speaker: "professor", text: "Стажёр… из кабинета: «периметр» — спаси, пока я заблокирован." },
      { speaker: "pelageechka", text: "Я с тобой! Уровень 70 — не отступаем." },
      { speaker: "player", text: "Профессор, держитесь. Я иду на «периметр»." },
      { speaker: "professor", text: "Кризис на этом уровне — пять шагов, докажи, что помнишь всё за десять уровней!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_70_p1",
        layout: "dual",
        locationKey: "server",
        panelStyle: "glitch",
        caption: "Узел «периметр» · лаборатория",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] Подменили задания в очереди." },
          { speaker: "professor", text: "Стажёр… из кабинета: «периметр» — спаси, пока я заблокирован." },
        ],
      },
      {
        id: "beat_70_p2",
        layout: "triple",
        locationKey: "server",
        panelStyle: "glitch",
        lines: [
          { speaker: "pelageechka", text: "Я с тобой! Уровень 70 — не отступаем." },
          { speaker: "player", text: "Профессор, держитесь. Я иду на «периметр»." },
        ],
      },
      {
        id: "beat_70_p3",
        layout: "wide",
        locationKey: "server",
        panelStyle: "glitch",
        lines: [
          { speaker: "professor", text: "Кризис на этом уровне — пять шагов, докажи, что помнишь всё за десять уровней!" },
        ],
      }
    ],
  },
  75: {
    id: "beat_75",
    title: "Улика · старый бэкдор",
    location: "Кабинет · цифровой след",
    locationKey: "office",
    lines: [
      { speaker: "pelageechka", text: "Улика №5! Хакеры нашли старый бэкдор — но мы его уже закрываем." },
      { speaker: "professor", text: "Стажёр… не доверяй взрывам на экране… смотри в архив…" },
      { speaker: "player", text: "Профессор, держитесь. Мы идём по следам." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Бэкдор закрыт. Временная победа." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_75_p1",
        layout: "dual",
        locationKey: "office",
        panelStyle: "calm",
        caption: "Кабинет · цифровой след",
        lines: [
          { speaker: "pelageechka", text: "Улика №5! Хакеры нашли старый бэкдор — но мы его уже закрываем." },
          { speaker: "professor", text: "Стажёр… не доверяй взрывам на экране… смотри в архив…" },
        ],
      },
      {
        id: "beat_75_p2",
        layout: "triple",
        locationKey: "office",
        panelStyle: "calm",
        lines: [
          { speaker: "player", text: "Профессор, держитесь. Мы идём по следам." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Бэкдор закрыт. Временная победа." },
        ],
      }
    ],
  },
  80: {
    id: "beat_80",
    title: "Узел «узел связи» · ур. 80",
    location: "Узел «узел связи» · лаборатория",
    locationKey: "dev_wing",
    panelStyle: "alarm",
    lines: [
      { speaker: "hacker", text: "[ СИСТЕМА ] Хакеры отправили фейковый приказ «сдаться»." },
      { speaker: "professor", text: "Стажёр… из кабинета: «узел связи» — спаси, пока я заблокирован." },
      { speaker: "pelageechka", text: "Я с тобой! Уровень 80 — не отступаем." },
      { speaker: "player", text: "Профессор, держитесь. Я иду на «узел связи»." },
      { speaker: "professor", text: "Кризис на этом уровне — пять шагов, докажи, что помнишь всё за десять уровней!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_80_p1",
        layout: "dual",
        locationKey: "dev_wing",
        panelStyle: "alarm",
        caption: "Узел «узел связи» · лаборатория",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] Хакеры отправили фейковый приказ «сдаться»." },
          { speaker: "professor", text: "Стажёр… из кабинета: «узел связи» — спаси, пока я заблокирован." },
        ],
      },
      {
        id: "beat_80_p2",
        layout: "triple",
        locationKey: "dev_wing",
        panelStyle: "alarm",
        lines: [
          { speaker: "pelageechka", text: "Я с тобой! Уровень 80 — не отступаем." },
          { speaker: "player", text: "Профессор, держитесь. Я иду на «узел связи»." },
        ],
      },
      {
        id: "beat_80_p3",
        layout: "wide",
        locationKey: "dev_wing",
        panelStyle: "alarm",
        lines: [
          { speaker: "professor", text: "Кризис на этом уровне — пять шагов, докажи, что помнишь всё за десять уровней!" },
        ],
      }
    ],
  },
  85: {
    id: "beat_85",
    title: "Узел «барьер» · ур. 85",
    location: "Узел «барьер» · лаборатория",
    locationKey: "terminal",
    panelStyle: "alarm",
    lines: [
      { speaker: "hacker", text: "[ СИСТЕМА ] В коридоре отключили свет." },
      { speaker: "professor", text: "Стажёр… из кабинета: «барьер» — спаси, пока я заблокирован." },
      { speaker: "pelageechka", text: "Я с тобой! Уровень 85 — не отступаем." },
      { speaker: "player", text: "Профессор, держитесь. Я иду на «барьер»." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_85_p1",
        layout: "dual",
        locationKey: "terminal",
        panelStyle: "alarm",
        caption: "Узел «барьер» · лаборатория",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] В коридоре отключили свет." },
          { speaker: "professor", text: "Стажёр… из кабинета: «барьер» — спаси, пока я заблокирован." },
        ],
      },
      {
        id: "beat_85_p2",
        layout: "triple",
        locationKey: "terminal",
        panelStyle: "alarm",
        lines: [
          { speaker: "pelageechka", text: "Я с тобой! Уровень 85 — не отступаем." },
          { speaker: "player", text: "Профессор, держитесь. Я иду на «барьер»." },
        ],
      }
    ],
  },
  90: {
    id: "beat_90",
    title: "Узел «туннель» · ур. 90",
    location: "Узел «туннель» · лаборатория",
    locationKey: "office",
    panelStyle: "calm",
    lines: [
      { speaker: "hacker", text: "[ СИСТЕМА ] Дверь кабинета профессора запечатана." },
      { speaker: "professor", text: "Стажёр… из кабинета: «туннель» — спаси, пока я заблокирован." },
      { speaker: "pelageechka", text: "Я с тобой! Уровень 90 — не отступаем." },
      { speaker: "player", text: "Профессор, держитесь. Я иду на «туннель»." },
      { speaker: "professor", text: "Кризис на этом уровне — пять шагов, докажи, что помнишь всё за десять уровней!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_90_p1",
        layout: "dual",
        locationKey: "office",
        panelStyle: "calm",
        caption: "Узел «туннель» · лаборатория",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] Дверь кабинета профессора запечатана." },
          { speaker: "professor", text: "Стажёр… из кабинета: «туннель» — спаси, пока я заблокирован." },
        ],
      },
      {
        id: "beat_90_p2",
        layout: "triple",
        locationKey: "office",
        panelStyle: "calm",
        lines: [
          { speaker: "pelageechka", text: "Я с тобой! Уровень 90 — не отступаем." },
          { speaker: "player", text: "Профессор, держитесь. Я иду на «туннель»." },
        ],
      },
      {
        id: "beat_90_p3",
        layout: "wide",
        locationKey: "office",
        panelStyle: "calm",
        lines: [
          { speaker: "professor", text: "Кризис на этом уровне — пять шагов, докажи, что помнишь всё за десять уровней!" },
        ],
      }
    ],
  },
  95: {
    id: "beat_95",
    title: "Улика · ловушка в логах",
    location: "Зал мониторинга",
    locationKey: "monitoring",
    lines: [
      { speaker: "narrator", text: "В логах — ловушка. Пелагея разобрала её за минуту." },
      { speaker: "pelageechka", text: "Улика №8: «взрыв резерва» — слово из сообщения Данила. Это подсказка, не угроза!" },
      { speaker: "player", text: "Значит, на 120-м нас ждёт не конец, а загадка." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Вы слишком умны. Это не поможет." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_95_p1",
        layout: "dual",
        locationKey: "monitoring",
        panelStyle: "calm",
        caption: "Зал мониторинга",
        lines: [
          { speaker: "narrator", text: "В логах — ловушка. Пелагея разобрала её за минуту." },
          { speaker: "pelageechka", text: "Улика №8: «взрыв резерва» — слово из сообщения Данила. Это подсказка, не угроза!" },
        ],
      },
      {
        id: "beat_95_p2",
        layout: "triple",
        locationKey: "monitoring",
        panelStyle: "calm",
        lines: [
          { speaker: "player", text: "Значит, на 120-м нас ждёт не конец, а загадка." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Вы слишком умны. Это не поможет." },
        ],
      }
    ],
  },
  100: {
    id: "beat_100",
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
    pageTurn: true,
    panels: [
      {
        id: "beat_100_p1",
        layout: "dual",
        locationKey: "mainframe",
        panelStyle: "calm",
        caption: "Главный сервер · штурм",
        lines: [
          { speaker: "narrator", text: "Сирена! Хакеры врываются в главную серверную!" },
          { speaker: "pelageechka", text: "Данил Евгеньевич внутри! Стажёр, это уровень 100 — мини-тест и судьба ранга!" },
        ],
      },
      {
        id: "beat_100_p2",
        layout: "triple",
        locationKey: "mainframe",
        panelStyle: "calm",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] Главный сервер — наш. Сдавайтесь." },
          { speaker: "player", text: "Нет! Я пройду мини-тест и вытащу лабораторию!" },
        ],
      },
      {
        id: "beat_100_p3",
        layout: "wide",
        locationKey: "mainframe",
        panelStyle: "calm",
        lines: [
          { speaker: "professor", text: "Стажёр… я держу дверь. Беги к заданиям!" },
        ],
      }
    ],
  },
  105: {
    id: "beat_105",
    title: "Продвинутый ранг · тишина",
    location: "Тёмный дата-центр",
    locationKey: "dark_datacenter",
    lines: [
      { speaker: "narrator", text: "Связь с Данилом оборвана. Продвинутый ранг — тёмный и глубокий." },
      { speaker: "pelageechka", text: "Стажёр, мы вдвоём. Уровень 105 — первый шаг к правде о Страже." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Страж активирован. Вы не пройдёте." },
      { speaker: "player", text: "Мы уже прошли сто. Пройдём и сто пятьдесят." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_105_p1",
        layout: "dual",
        locationKey: "dark_datacenter",
        panelStyle: "calm",
        caption: "Тёмный дата-центр",
        lines: [
          { speaker: "narrator", text: "Связь с Данилом оборвана. Продвинутый ранг — тёмный и глубокий." },
          { speaker: "pelageechka", text: "Стажёр, мы вдвоём. Уровень 105 — первый шаг к правде о Страже." },
        ],
      },
      {
        id: "beat_105_p2",
        layout: "triple",
        locationKey: "dark_datacenter",
        panelStyle: "calm",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] Страж активирован. Вы не пройдёте." },
          { speaker: "player", text: "Мы уже прошли сто. Пройдём и сто пятьдесят." },
        ],
      }
    ],
  },
  110: {
    id: "beat_110",
    title: "Узел «резерв» · ур. 110",
    location: "Узел «резерв» · лаборатория",
    locationKey: "monitoring",
    panelStyle: "glitch",
    lines: [
      { speaker: "narrator", text: "Глитч оставил след в старом коде. Узел «резерв»." },
      { speaker: "pelageechka", text: "Уровень 110 — мы вдвоём. Страж где-то рядом." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Сопротивление бесполезно." },
      { speaker: "player", text: "«резерв» — наш. Ещё шаг к Интерполу." },
      { speaker: "professor", text: "Кризис! Пять заданий — и мы ближе к Интерполу!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_110_p1",
        layout: "dual",
        locationKey: "monitoring",
        panelStyle: "glitch",
        caption: "Узел «резерв» · лаборатория",
        lines: [
          { speaker: "narrator", text: "Глитч оставил след в старом коде. Узел «резерв»." },
          { speaker: "pelageechka", text: "Уровень 110 — мы вдвоём. Страж где-то рядом." },
        ],
      },
      {
        id: "beat_110_p2",
        layout: "triple",
        locationKey: "monitoring",
        panelStyle: "glitch",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] Сопротивление бесполезно." },
          { speaker: "player", text: "«резерв» — наш. Ещё шаг к Интерполу." },
        ],
      },
      {
        id: "beat_110_p3",
        layout: "wide",
        locationKey: "monitoring",
        panelStyle: "glitch",
        lines: [
          { speaker: "professor", text: "Кризис! Пять заданий — и мы ближе к Интерполу!" },
        ],
      }
    ],
  },
  115: {
    id: "beat_115",
    title: "След Глитча",
    location: "Туннель данных",
    locationKey: "tunnel",
    lines: [
      { speaker: "pelageechka", text: "Глитч снова в логах — но теперь паттерн похож на баг, а не на человека." },
      { speaker: "narrator", text: "Узел «туннель». В коде — повторяющаяся ошибка divide_by_zero." },
      { speaker: "player", text: "Глитч — часть Стража. Записываю в книгу улик." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Не копайте глубже." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_115_p1",
        layout: "dual",
        locationKey: "tunnel",
        panelStyle: "calm",
        caption: "Туннель данных",
        lines: [
          { speaker: "pelageechka", text: "Глитч снова в логах — но теперь паттерн похож на баг, а не на человека." },
          { speaker: "narrator", text: "Узел «туннель». В коде — повторяющаяся ошибка divide_by_zero." },
        ],
      },
      {
        id: "beat_115_p2",
        layout: "triple",
        locationKey: "tunnel",
        panelStyle: "calm",
        lines: [
          { speaker: "player", text: "Глитч — часть Стража. Записываю в книгу улик." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Не копайте глубже." },
        ],
      }
    ],
  },
  120: {
    id: "beat_120",
    title: "Взрыв резерва",
    location: "Резервный сервер",
    locationKey: "cold_reserve",
    lines: [
      { speaker: "narrator", text: "Тревога! Резервный сервер — цель операции «NullReference»." },
      { speaker: "pelageechka", text: "Стажёр, мини-тест на 120-м — и сага начнётся. Не верь первому экрану!" },
      { speaker: "hacker", text: "[ СИСТЕМА ] Резерв будет наш." },
      { speaker: "player", text: "Мы готовы. Пять заданий — сейчас." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_120_p1",
        layout: "dual",
        locationKey: "cold_reserve",
        panelStyle: "calm",
        caption: "Резервный сервер",
        lines: [
          { speaker: "narrator", text: "Тревога! Резервный сервер — цель операции «NullReference»." },
          { speaker: "pelageechka", text: "Стажёр, мини-тест на 120-м — и сага начнётся. Не верь первому экрану!" },
        ],
      },
      {
        id: "beat_120_p2",
        layout: "triple",
        locationKey: "cold_reserve",
        panelStyle: "calm",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] Резерв будет наш." },
          { speaker: "player", text: "Мы готовы. Пять заданий — сейчас." },
        ],
      }
    ],
  },
  125: {
    id: "beat_125",
    title: "Пожар в ядре",
    location: "Ядро сети",
    locationKey: "guardian_core",
    lines: [
      { speaker: "narrator", text: "Тревога! Ядро сети в огне — или Страж показывает нам симуляцию?" },
      { speaker: "pelageechka", text: "Стажёр, мини-тест на уровне 125 — последний рубеж перед финалом!" },
      { speaker: "hacker", text: "[ СИСТЕМА ] Ядро падёт через минуты." },
      { speaker: "player", text: "Тогда не будем терять секунды. Вперёд!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_125_p1",
        layout: "dual",
        locationKey: "guardian_core",
        panelStyle: "calm",
        caption: "Ядро сети",
        lines: [
          { speaker: "narrator", text: "Тревога! Ядро сети в огне — или Страж показывает нам симуляцию?" },
          { speaker: "pelageechka", text: "Стажёр, мини-тест на уровне 125 — последний рубеж перед финалом!" },
        ],
      },
      {
        id: "beat_125_p2",
        layout: "triple",
        locationKey: "guardian_core",
        panelStyle: "calm",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] Ядро падёт через минуты." },
          { speaker: "player", text: "Тогда не будем терять секунды. Вперёд!" },
        ],
      }
    ],
    triggerExplosion: true,
  },
  130: {
    id: "beat_130",
    title: "Узел «периметр» · ур. 130",
    location: "Узел «периметр» · лаборатория",
    locationKey: "dev_wing",
    panelStyle: "alarm",
    lines: [
      { speaker: "narrator", text: "Серверы перегреваются от атаки Стража. Узел «периметр»." },
      { speaker: "pelageechka", text: "Уровень 130 — мы вдвоём. Страж где-то рядом." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Сопротивление бесполезно." },
      { speaker: "player", text: "«периметр» — наш. Ещё шаг к Интерполу." },
      { speaker: "professor", text: "Кризис! Пять заданий — и мы ближе к Интерполу!" },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_130_p1",
        layout: "dual",
        locationKey: "dev_wing",
        panelStyle: "alarm",
        caption: "Узел «периметр» · лаборатория",
        lines: [
          { speaker: "narrator", text: "Серверы перегреваются от атаки Стража. Узел «периметр»." },
          { speaker: "pelageechka", text: "Уровень 130 — мы вдвоём. Страж где-то рядом." },
        ],
      },
      {
        id: "beat_130_p2",
        layout: "triple",
        locationKey: "dev_wing",
        panelStyle: "alarm",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] Сопротивление бесполезно." },
          { speaker: "player", text: "«периметр» — наш. Ещё шаг к Интерполу." },
        ],
      },
      {
        id: "beat_130_p3",
        layout: "wide",
        locationKey: "dev_wing",
        panelStyle: "alarm",
        lines: [
          { speaker: "professor", text: "Кризис! Пять заданий — и мы ближе к Интерполу!" },
        ],
      }
    ],
  },
  135: {
    id: "beat_135",
    title: "Узел «дешифратор» · ур. 135",
    location: "Узел «дешифратор» · лаборатория",
    locationKey: "terminal",
    panelStyle: "calm",
    lines: [
      { speaker: "narrator", text: "Вуаль пишет: «Мы не хотели вредить». Узел «дешифратор»." },
      { speaker: "pelageechka", text: "Уровень 135 — мы вдвоём. Страж где-то рядом." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Сопротивление бесполезно." },
      { speaker: "player", text: "«дешифратор» — наш. Ещё шаг к Интерполу." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_135_p1",
        layout: "dual",
        locationKey: "terminal",
        panelStyle: "calm",
        caption: "Узел «дешифратор» · лаборатория",
        lines: [
          { speaker: "narrator", text: "Вуаль пишет: «Мы не хотели вредить». Узел «дешифратор»." },
          { speaker: "pelageechka", text: "Уровень 135 — мы вдвоём. Страж где-то рядом." },
        ],
      },
      {
        id: "beat_135_p2",
        layout: "triple",
        locationKey: "terminal",
        panelStyle: "calm",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] Сопротивление бесполезно." },
          { speaker: "player", text: "«дешифратор» — наш. Ещё шаг к Интерполу." },
        ],
      }
    ],
  },
  140: {
    id: "beat_140",
    title: "Антидот почти готов",
    location: "Зал улик",
    locationKey: "clue_hall",
    lines: [
      { speaker: "pelageechka", text: "Антидот для Стража почти собран. Остался финальный мини-тест на 150-м." },
      { speaker: "player", text: "Мы чиним ИИ, а не уничтожаем. Данил так и учил." },
      { speaker: "narrator", text: "Узел «ядро». Впереди — правда о Теневом Реестре." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Финал близко. Вы не готовы." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_140_p1",
        layout: "dual",
        locationKey: "clue_hall",
        panelStyle: "calm",
        caption: "Зал улик",
        lines: [
          { speaker: "pelageechka", text: "Антидот для Стража почти собран. Остался финальный мини-тест на 150-м." },
          { speaker: "player", text: "Мы чиним ИИ, а не уничтожаем. Данил так и учил." },
        ],
      },
      {
        id: "beat_140_p2",
        layout: "triple",
        locationKey: "clue_hall",
        panelStyle: "calm",
        lines: [
          { speaker: "narrator", text: "Узел «ядро». Впереди — правда о Теневом Реестре." },
          { speaker: "hacker", text: "[ СИСТЕМА ] Финал близко. Вы не готовы." },
        ],
      }
    ],
  },
  145: {
    id: "beat_145",
    title: "Узел «барьер» · ур. 145",
    location: "Узел «барьер» · лаборатория",
    locationKey: "tunnel",
    panelStyle: "calm",
    lines: [
      { speaker: "narrator", text: "Туннель данных завален битыми пакетами. Узел «барьер»." },
      { speaker: "pelageechka", text: "Уровень 145 — мы вдвоём. Страж где-то рядом." },
      { speaker: "hacker", text: "[ СИСТЕМА ] Сопротивление бесполезно." },
      { speaker: "player", text: "«барьер» — наш. Ещё шаг к Интерполу." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_145_p1",
        layout: "dual",
        locationKey: "tunnel",
        panelStyle: "calm",
        caption: "Узел «барьер» · лаборатория",
        lines: [
          { speaker: "narrator", text: "Туннель данных завален битыми пакетами. Узел «барьер»." },
          { speaker: "pelageechka", text: "Уровень 145 — мы вдвоём. Страж где-то рядом." },
        ],
      },
      {
        id: "beat_145_p2",
        layout: "triple",
        locationKey: "tunnel",
        panelStyle: "calm",
        lines: [
          { speaker: "hacker", text: "[ СИСТЕМА ] Сопротивление бесполезно." },
          { speaker: "player", text: "«барьер» — наш. Ещё шаг к Интерполу." },
        ],
      }
    ],
  },
  150: {
    id: "beat_150",
    title: "Финальный узел",
    location: "Ядро Стража",
    locationKey: "guardian_core",
    lines: [
      { speaker: "pelageechka", text: "Мы у цели! Страж, хакеры, Данил — всё решит мини-тест!" },
      { speaker: "hacker", text: "[ СИСТЕМА ] Вы не дойдёте до конца." },
      { speaker: "player", text: "Уже дошли. Пять заданий — и конец войне." },
      { speaker: "narrator", text: "Последний мини-тест лаборатории Pytholingo." },
    ],
    pageTurn: true,
    panels: [
      {
        id: "beat_150_p1",
        layout: "dual",
        locationKey: "guardian_core",
        panelStyle: "calm",
        caption: "Ядро Стража",
        lines: [
          { speaker: "pelageechka", text: "Мы у цели! Страж, хакеры, Данил — всё решит мини-тест!" },
          { speaker: "hacker", text: "[ СИСТЕМА ] Вы не дойдёте до конца." },
        ],
      },
      {
        id: "beat_150_p2",
        layout: "triple",
        locationKey: "guardian_core",
        panelStyle: "calm",
        lines: [
          { speaker: "player", text: "Уже дошли. Пять заданий — и конец войне." },
          { speaker: "narrator", text: "Последний мини-тест лаборатории Pytholingo." },
        ],
      }
    ],
  }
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
  return `${names[line.speaker] ?? line.speaker}: «${line.text}»`;
}
