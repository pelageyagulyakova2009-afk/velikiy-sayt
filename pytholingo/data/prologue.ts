/** Marvel-пролог при «Начать заново» — 8 комикс-страниц, смена штабов */

import type { Cutscene } from "@/data/cutscenes";
import { withMarvelPanels } from "@/lib/marvelPanels";

const RAW_PROLOGUE: Cutscene[] = [
  {
    id: "prologue_lab",
    title: "Страница I · Утро в лаборатории",
    locationKey: "lab",
    panelStyle: "calm",
    pageTurn: true,
    lines: [
      {
        speaker: "narrator",
        text: "Лаборатория Pytholingo. Утро. Мониторы зелёные, кофе свежий, Python в воздухе.",
      },
      {
        speaker: "pelageechka",
        text: "Доброе утро! Все сто пятьдесят узлов на связи. Сегодня идеальный день для print()!",
      },
      {
        speaker: "professor",
        text: "Идеальный — пока NullReference не проснётся. Но пока учим стажёров.",
      },
    ],
    panels: [
      {
        id: "prologue_lab_p1",
        layout: "splash",
        locationKey: "lab",
        panelStyle: "calm",
        caption: "Штаб A · лаборатория",
        lines: [
          {
            speaker: "narrator",
            text: "Лаборатория Pytholingo. Утро. Мониторы зелёные, кофе свежий, Python в воздухе.",
          },
        ],
      },
      {
        id: "prologue_lab_p2",
        layout: "dual",
        locationKey: "lab",
        panelStyle: "calm",
        lines: [
          {
            speaker: "pelageechka",
            text: "Доброе утро! Все сто пятьдесят узлов на связи. Сегодня идеальный день для print()!",
          },
          {
            speaker: "professor",
            text: "Идеальный — пока NullReference не проснётся. Но пока учим стажёров.",
          },
        ],
      },
    ],
  },
  {
    id: "prologue_monitoring",
    title: "Страница II · Тревога",
    locationKey: "monitoring",
    panelStyle: "glitch",
    sfx: "whoosh",
    pageTurn: true,
    lines: [
      {
        speaker: "pelageechka",
        text: "Данил Евгеньевич! Логи красные! Группа NullReference в сети!",
      },
      {
        speaker: "hacker",
        text: "[ NullReference ] Доступ к вашим узлам — наш. Сто пятьдесят целей. Ноль шансов.",
      },
      {
        speaker: "professor",
        text: "Это не сбой. Целенаправленный взлом. Целостность системы падает!",
      },
    ],
    panels: [
      {
        id: "prologue_mon_p1",
        layout: "wide",
        locationKey: "monitoring",
        panelStyle: "glitch",
        caption: "Штаб B · мониторинг",
        sfx: "whoosh",
        lines: [
          {
            speaker: "pelageechka",
            text: "Данил Евгеньевич! Логи красные! Группа NullReference в сети!",
          },
        ],
      },
      {
        id: "prologue_mon_p2",
        layout: "dual",
        locationKey: "monitoring",
        panelStyle: "alarm",
        lines: [
          {
            speaker: "hacker",
            text: "[ NullReference ] Доступ к вашим узлам — наш. Сто пятьдесят целей. Ноль шансов.",
          },
          {
            speaker: "professor",
            text: "Это не сбой. Целенаправленный взлом. Целостность системы падает!",
          },
        ],
      },
    ],
  },
  {
    id: "prologue_command",
    title: "Страница III · Захват управления",
    locationKey: "command",
    panelStyle: "alarm",
    triggerExplosion: true,
    sfx: "bang",
    pageTurn: true,
    lines: [
      {
        speaker: "narrator",
        text: "Комната управления мигает красным. Целостность системы — тридцать процентов.",
      },
      {
        speaker: "professor",
        text: "Они почти захватили шлюз. Нужен новый боец — стажёр, который выучит Python.",
      },
      {
        speaker: "hacker",
        text: "[ NullReference ] Сдавайтесь. Ваш код — null. Ваши данные — наши.",
      },
    ],
    panels: [
      {
        id: "prologue_cmd_p1",
        layout: "triple",
        locationKey: "command",
        panelStyle: "alarm",
        caption: "Штаб C · командный пункт",
        sfx: "bang",
        lines: [
          {
            speaker: "narrator",
            text: "Комната управления мигает красным. Целостность системы — тридцать процентов.",
          },
        ],
      },
      {
        id: "prologue_cmd_p2",
        layout: "dual",
        locationKey: "command",
        panelStyle: "alarm",
        lines: [
          {
            speaker: "professor",
            text: "Они почти захватили шлюз. Нужен новый боец — стажёр, который выучит Python.",
          },
          {
            speaker: "hacker",
            text: "[ NullReference ] Сдавайтесь. Ваш код — null. Ваши данные — наши.",
          },
        ],
      },
    ],
  },
  {
    id: "prologue_server",
    title: "Страница IV · Эвакуация узла",
    locationKey: "server",
    panelStyle: "glitch",
    pageTurn: true,
    lines: [
      {
        speaker: "pelageechka",
        text: "Пелагея эвакуирует резервный узел! Серверная A — под огнём!",
      },
      {
        speaker: "professor",
        text: "Держи линию! Стажёр скоро подключится — не дай им стереть архив!",
      },
      {
        speaker: "narrator",
        text: "Серверная A. Искры по кабелям. NullReference бьёт по периметру.",
      },
    ],
    panels: [
      {
        id: "prologue_srv_p1",
        layout: "wide",
        locationKey: "server",
        panelStyle: "glitch",
        caption: "Штаб D · серверная",
        lines: [
          {
            speaker: "narrator",
            text: "Серверная A. Искры по кабелям. NullReference бьёт по периметру.",
          },
          {
            speaker: "pelageechka",
            text: "Пелагея эвакуирует резервный узел! Серверная A — под огнём!",
          },
        ],
      },
      {
        id: "prologue_srv_p2",
        layout: "splash",
        locationKey: "server",
        panelStyle: "alarm",
        lines: [
          {
            speaker: "professor",
            text: "Держи линию! Стажёр скоро подключится — не дай им стереть архив!",
          },
        ],
      },
    ],
  },
  {
    id: "prologue_corridor",
    title: "Страница V · Четверо стажёров",
    locationKey: "corridor",
    panelStyle: "calm",
    pageTurn: true,
    lines: [
      {
        speaker: "narrator",
        text: "Коридор C. Четверо стажёров в разных штабах — каждый держит свой сектор.",
      },
      {
        speaker: "pelageechka",
        text: "Вэл, Лин, Корбен и Зоя — готовы! У каждого свой бонус в бою!",
      },
      {
        speaker: "player",
        text: "NullReference выбрал не ту лабораторию. Мы ответим кодом.",
      },
    ],
    panels: [
      {
        id: "prologue_cor_p1",
        layout: "dual",
        locationKey: "corridor",
        panelStyle: "calm",
        caption: "Коридор C · стажёры",
        lines: [
          {
            speaker: "narrator",
            text: "Коридор C. Четверо стажёров в разных штабах — каждый держит свой сектор.",
          },
          {
            speaker: "pelageechka",
            text: "Вэл, Лин, Корбен и Зоя — готовы! У каждого свой бонус в бою!",
          },
        ],
      },
      {
        id: "prologue_cor_p2",
        layout: "splash",
        locationKey: "corridor",
        panelStyle: "calm",
        lines: [
          {
            speaker: "player",
            text: "NullReference выбрал не ту лабораторию. Мы ответим кодом.",
          },
        ],
      },
    ],
  },
  {
    id: "prologue_dev_wing",
    title: "Страница VI · Терминал Данила",
    locationKey: "dev_wing",
    panelStyle: "glitch",
    pageTurn: true,
    lines: [
      {
        speaker: "professor",
        text: "Данил держит терминал в крыле разработки. Последний шлюз — не сдавать!",
      },
      {
        speaker: "hacker",
        text: "[ NullReference ] Терминал danil_e — наша цель номер один.",
      },
      {
        speaker: "pelageechka",
        text: "Стажёр, скоро выберешь героя — и первый узел ждёт на карте!",
      },
    ],
    panels: [
      {
        id: "prologue_dev_p1",
        layout: "wide",
        locationKey: "dev_wing",
        panelStyle: "glitch",
        caption: "Крыло разработки · терминал",
        lines: [
          {
            speaker: "professor",
            text: "Данил держит терминал в крыле разработки. Последний шлюз — не сдавать!",
          },
        ],
      },
      {
        id: "prologue_dev_p2",
        layout: "dual",
        locationKey: "dev_wing",
        panelStyle: "alarm",
        lines: [
          {
            speaker: "hacker",
            text: "[ NullReference ] Терминал danil_e — наша цель номер один.",
          },
          {
            speaker: "pelageechka",
            text: "Стажёр, скоро выберешь героя — и первый узел ждёт на карте!",
          },
        ],
      },
    ],
  },
  {
    id: "prologue_terminal",
    title: "Страница VII · Призыв",
    locationKey: "terminal",
    panelStyle: "calm",
    pageTurn: true,
    lines: [
      {
        speaker: "narrator",
        text: "Сто пятьдесят узлов впереди. Каждые пять — сюжетный бит. Каждые десять — кризис.",
      },
      {
        speaker: "professor",
        text: "Стажёр, начни с первого узла. Лаборатория на тебя надеется.",
      },
      {
        speaker: "pelageechka",
        text: "Каждые пятьдесят уровней — грандиозная сага. На 100-м — киберпредатель!",
      },
    ],
    panels: [
      {
        id: "prologue_term_p1",
        layout: "triple",
        locationKey: "terminal",
        panelStyle: "calm",
        caption: "Терминал стажёра",
        lines: [
          {
            speaker: "narrator",
            text: "Сто пятьдесят узлов впереди. Каждые пять — сюжетный бит. Каждые десять — кризис.",
          },
        ],
      },
      {
        id: "prologue_term_p2",
        layout: "dual",
        locationKey: "terminal",
        panelStyle: "calm",
        lines: [
          {
            speaker: "professor",
            text: "Стажёр, начни с первого узла. Лаборатория на тебя надеется.",
          },
          {
            speaker: "pelageechka",
            text: "Каждые пятьдесят уровней — грандиозная сага. На 100-м — киберпредатель!",
          },
        ],
      },
    ],
  },
  {
    id: "prologue_hero_splash",
    title: "Страница VIII · ВЫБЕРИ ГЕРОЯ",
    locationKey: "lab",
    panelStyle: "calm",
    pageTurn: true,
    lines: [
      {
        speaker: "narrator",
        text: "ВЫБЕРИ ГЕРОЯ. Вэл · Лин · Корбен · Зоя — четыре пути к победе.",
      },
      {
        speaker: "pelageechka",
        text: "Жми «Дальше» — и откроется экран выбора! Удачи, стажёр!",
      },
    ],
    panels: [
      {
        id: "prologue_splash_p1",
        layout: "splash",
        locationKey: "lab",
        panelStyle: "calm",
        caption: "Pytholingo · NullReference",
        sfx: "pow",
        lines: [
          {
            speaker: "narrator",
            text: "ВЫБЕРИ ГЕРОЯ. Вэл · Лин · Корбен · Зоя — четыре пути к победе.",
          },
        ],
      },
      {
        id: "prologue_splash_p2",
        layout: "splash",
        locationKey: "terminal",
        panelStyle: "calm",
        lines: [
          {
            speaker: "pelageechka",
            text: "Жми «Дальше» — и откроется экран выбора! Удачи, стажёр!",
          },
        ],
      },
    ],
  },
];

export const PROLOGUE_SCENES: Cutscene[] = RAW_PROLOGUE.map((scene) =>
  scene.panels?.length ? scene : withMarvelPanels(scene)
);
