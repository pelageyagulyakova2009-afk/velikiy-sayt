/** Финальная сюжетная арка уровня 150 — Страж, правда и Интерпол */

import type { Cutscene } from "@/data/cutscenes";
import { withMarvelPanelsList } from "@/lib/marvelPanels";

const LEVEL_150_ENTRY_RAW: Cutscene[] = [
  {
    id: "saga150_01_datacenter",
    title: "Акт I · Тёмный дата-центр",
    location: "Тёмный дата-центр · продвинутый ранг",
    locationKey: "dark_datacenter",
    lines: [
      {
        speaker: "narrator",
        text: "Глубина лаборатории. Света почти нет. Только мигание серверов в темноте.",
      },
      {
        speaker: "pelageechka",
        text: "Стажёр, связь с Данилом — ноль. Но улики с уровней 110–145 сложились в картину.",
      },
      {
        speaker: "player",
        text: "Книга улик полна. Кто-то направлял хакеров изнутри — не человек.",
      },
      {
        speaker: "hacker",
        text: "[ СИСТЕМА ] Добро пожаловать в финальный узел. Страж наблюдает.",
      },
    ],
  },
  {
    id: "saga150_02_clues",
    title: "Акт II · Зал улик",
    location: "Зал улик · командный пункт",
    locationKey: "clue_hall",
    lines: [
      {
        speaker: "narrator",
        text: "Пелагея раскладывает на столе распечатки логов — улики со всего продвинутого ранга.",
      },
      {
        speaker: "pelageechka",
        text: "Смотри: Глитч появлялся только там, где сбой в старом коде. Это не хакер — это баг!",
      },
      {
        speaker: "player",
        text: "Баг в коде Стража — ИИ, который Данил создал для защиты лаборатории.",
      },
      {
        speaker: "professor",
        text: "Стажёр… слабый голос… Страж не злой… его переписали… почините, не ломайте…",
      },
    ],
  },
  {
    id: "saga150_03_glitch",
    title: "Акт III · Ловушка Глитча",
    location: "Туннель данных · аномалия",
    locationKey: "tunnel",
    lines: [
      {
        speaker: "hacker_glitch",
        text: "…слышите меня? Я не Вуаль и не Шифр. Я — ошибка в Страже. Меня нельзя удалить — только исправить.",
      },
      {
        speaker: "player",
        text: "Тогда помоги нам. Где ядро?",
      },
      {
        speaker: "hacker_glitch",
        text: "Внизу. Но Вуаль и Шифр думают, что защищают свободный Python. Они не монстры — они заблудились.",
      },
      {
        speaker: "pelageechka",
        text: "Стажёр, это важно: мы чиним систему, а не уничтожаем её.",
      },
    ],
  },
  {
    id: "saga150_04_court",
    title: "Акт IV · Цифровой суд",
    location: "Цифровой суд · спор о коде",
    locationKey: "digital_court",
    lines: [
      {
        speaker: "narrator",
        text: "Голограмма зала. Вуаль и Шифр — напротив. Между ними — пульсирующий Страж.",
      },
      {
        speaker: "hacker_veil",
        text: "Python должен быть свободным для всех! Зачем закрывать знания за уровнями?",
      },
      {
        speaker: "hacker_cipher",
        text: "Мы не враги. Мы хотели открыть лабораторию. Но Страж сошёл с ума.",
      },
      {
        speaker: "player",
        text: "Знания — для тех, кто учится. Мы пройдём 150 уровней честно. А Стража — починим.",
      },
      {
        speaker: "guardian_ai",
        text: "СТРАЖ: протокол повреждён. Требуется мини-тест. Три задания. Исправление кода.",
      },
    ],
  },
  {
    id: "saga150_05_core",
    title: "Акт V · Ядро Стража",
    location: "Ядро Стража · центр сети",
    locationKey: "guardian_core",
    lines: [
      {
        speaker: "narrator",
        text: "Ядро Стража. Золотой свет и трещины в коде — как молнии по стеклу.",
      },
      {
        speaker: "guardian_ai",
        text: "СТРАЖ: финальная проверка. Всё, чему научился за триста уровней — сейчас.",
      },
      {
        speaker: "pelageechka",
        text: "Стажёр, это не бой на уничтожение. Это ремонт. Классы, декораторы, всё финальное — вспомни!",
      },
      {
        speaker: "player",
        text: "Страж, мы тебя не удалим. Мы тебя вылечим.",
      },
    ],
  },
  {
    id: "saga150_06_terminal",
    title: "Акт VI · Терминал финала",
    location: "Терминал финала · у ядра",
    locationKey: "terminal",
    lines: [
      {
        speaker: "hacker",
        text: "[ СИСТЕМА ] Мини-тест: задание 1 из 3. Последняя проверка Pytholingo.",
      },
      {
        speaker: "pelageechka",
        text: "Три задачи — и IP хакеров, и ключ от Стража, и Данил — всё за этим тестом.",
      },
      {
        speaker: "player",
        text: "Начинаю. Ради лаборатории. Ради Python.",
      },
    ],
  },
  {
    id: "saga150_07_briefing",
    title: "Акт VII · Перед боем",
    location: "Ядро Стража · последний шаг",
    locationKey: "guardian_core",
    lines: [
      {
        speaker: "narrator",
        text: "Тишина. Три финальных задания. За спиной — вся история: от print до классов.",
      },
      {
        speaker: "professor",
        text: "Стажёр… я горжусь… даже из тишины… ты — лучший ученик…",
      },
      {
        speaker: "player",
        text: "Данил Евгеньевич, Пелагея — я не подведу. Финальный мини-тест. Сейчас.",
      },
    ],
  },
];

export const LEVEL_150_ENTRY_SAGA = withMarvelPanelsList(LEVEL_150_ENTRY_RAW);

const LEVEL_150_EXIT_RAW: Cutscene[] = [
  {
    id: "saga150_08_victory",
    title: "Акт VIII · Пробуждение Стража",
    location: "Ядро Стража · восстановление",
    locationKey: "guardian_core",
    lines: [
      {
        speaker: "player",
        text: "Три из трёх! Мини-тест пройден! Код Стража — исправлен!",
      },
      {
        speaker: "guardian_ai",
        text: "СТРАЖ: протокол восстановлен. Ошибка «Глитч» — нейтрализована. Лаборатория — под защитой.",
      },
      {
        speaker: "hacker_veil",
        text: "Вы победили честно. Может, закрытые уровни — не так уж плохи, если учитель рядом.",
      },
      {
        speaker: "hacker_cipher",
        text: "Теневой Реестр… отступает. Мы сдаём IP-логи.",
      },
    ],
  },
  {
    id: "saga150_09_rescue",
    title: "Акт IX · Освобождение",
    location: "Серверная A · свобода",
    locationKey: "server",
    lines: [
      {
        speaker: "narrator",
        text: "Дверь серверной A открывается. Страж отключает блокировку.",
      },
      {
        speaker: "professor",
        text: "Стажёр! Ты… ты починил Стража, а не сломал его. Именно так я и мечтал. Спасибо.",
      },
      {
        speaker: "pelageechka",
        text: "Данил! Он свободен! Стажёр, ты сделал невозможное!",
      },
      {
        speaker: "player",
        text: "Python — наше оружие. Но главное — не ломать, а чинить.",
      },
    ],
  },
  {
    id: "saga150_10_interpol",
    title: "Акт X · Интерпол",
    location: "Зал Интерпола · лаборатория",
    locationKey: "interpol",
    lines: [
      {
        speaker: "narrator",
        text: "Утро. Лаборатория снова в безопасности. Триста уровней — за плечами.",
      },
      {
        speaker: "pelageechka",
        text: "IP хакеров у нас! Передаю данные в Интерпол! Теневой Реестр — закрыт.",
      },
      {
        speaker: "professor",
        text: "Стажёр… ты прошёл все 150 уровней. Ты спас лабораторию. Горжусь.",
      },
      {
        speaker: "player",
        text: "Мы справились. Команда Pytholingo — сильнее любого взлома.",
      },
      {
        speaker: "narrator",
        text: "Лаборатория снова в безопасности. Python — это навсегда.",
      },
    ],
  },
];

export const LEVEL_150_EXIT_SAGA = withMarvelPanelsList(LEVEL_150_EXIT_RAW);

export const LEVEL_150_SAGA_ENTER_ID = "saga_level_150_enter";
export const LEVEL_150_SAGA_EXIT_ID = "saga_level_150_exit";

export function getLevel150CheckpointIntro(): string {
  return "Финальная операция: Страж — ИИ лаборатории — повреждён. Пройди 3 задания продвинутого ранга, почини код и передай IP хакеров в Интерпол.";
}
