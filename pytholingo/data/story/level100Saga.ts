/** Расширенная сюжетная арка уровня 100 — ~10 минут, смена локаций, команда хакеров */

import type { Cutscene } from "@/data/cutscenes";
import { withMarvelPanelsList } from "@/lib/marvelPanels";

/** Сцены при входе на уровень 100 (до мини-теста) */
const LEVEL_100_ENTRY_RAW: Cutscene[] = [
  {
    id: "saga100_01_corridor",
    title: "Акт I · Тревога",
    location: "Коридор B · лаборатория",
    locationKey: "corridor",
    lines: [
      {
        speaker: "narrator",
        text: "23:47. Коридор B. Сирены режут уши — красный свет пульсирует на стенах.",
      },
      {
        speaker: "pelageechka",
        text: "Стажёр! Хакеры прошли периметр! Все датчики на 100-м уровне — в красной зоне!",
      },
      {
        speaker: "player",
        text: "Я на месте. Что с Данилом Евгеньевичем?",
      },
      {
        speaker: "professor",
        text: "Я в серверной A! Держу главный шлюз… но их слишком много. Стажёр, готовься!",
      },
    ],
  },
  {
    id: "saga100_02_monitoring",
    title: "Акт II · Зал мониторинга",
    location: "Зал мониторинга",
    locationKey: "monitoring",
    lines: [
      {
        speaker: "narrator",
        text: "Пелагея тащит тебя в зал мониторинга. Экраны мерцают — на каждом чужой код.",
      },
      {
        speaker: "hacker",
        text: "[ СИСТЕМА ] Добро пожаловать в нашу сеть. Pytholingo — скоро наша.",
      },
      {
        speaker: "hacker_veil",
        text: "Меня зовут Вуаль. Я стёрла ваши логи за последние десять уровней. Ничего не найдёте.",
      },
      {
        speaker: "player",
        text: "Тогда восстановим их вручную. По одному узлу.",
      },
      {
        speaker: "pelageechka",
        text: "Вуаль — новое лицо в их команде… Стажёр, не слушай её!",
      },
    ],
  },
  {
    id: "saga100_03_server",
    title: "Акт III · Серверная A",
    location: "Серверная A · главный шлюз",
    locationKey: "server",
    lines: [
      {
        speaker: "narrator",
        text: "Связь с серверной. Сквозь помехи видно: Данил Евгеньевич у стойки, дверь дрожит от ударов.",
      },
      {
        speaker: "professor",
        text: "Стажёр, слушай! Они прислали второго — «Шифр». Он ломает мои пароли в реальном времени!",
      },
      {
        speaker: "hacker_cipher",
        text: "Шифр на связи. Твой профессор — хороший, но медленный. Ещё минута — и шлюз наш.",
      },
      {
        speaker: "player",
        text: "Шифр, ты не пройдёшь. Я защищу этот узел кодом.",
      },
      {
        speaker: "hacker",
        text: "[ СИСТЕМА ] Команда «Теневой Реестр» пополнена. Операция: УРОВЕНЬ_100.",
      },
    ],
  },
  {
    id: "saga100_04_office",
    title: "Акт IV · Кабинет",
    location: "Кабинет Данила Евгеньевича",
    locationKey: "office",
    lines: [
      {
        speaker: "narrator",
        text: "Камера кабинета показывает: пусто. Но микрофон ещё работает — профессор говорит с телефона.",
      },
      {
        speaker: "professor",
        text: "Пелагея, отключи удалённый доступ к кабинету! Они пытаются украсть мои записи лекций!",
      },
      {
        speaker: "pelageechka",
        text: "Уже делаю! Стажёр — их трое: Вуаль, Шифр и кто-то третий… Система молчит о нём.",
      },
      {
        speaker: "hacker_glitch",
        text: "…третий — это я. Глитч. Я уже внутри вашего туннеля данных. Слышите скрежет?",
      },
      {
        speaker: "player",
        text: "Трое хакеров… Значит, нам нужна идеальная команда. Пелагея, Данил — я с вами.",
      },
    ],
  },
  {
    id: "saga100_05_tunnel",
    title: "Акт V · Туннель данных",
    location: "Туннель данных · под лабораторией",
    locationKey: "tunnel",
    lines: [
      {
        speaker: "narrator",
        text: "Локация сменилась. Вы с Пелагеей бежите по туннелю — кабели искрят, пол вибрирует.",
      },
      {
        speaker: "pelageechka",
        text: "Главный сервер впереди! Если они его возьмут — начальный ранг рухнет навсегда!",
      },
      {
        speaker: "hacker_veil",
        text: "Бегите. Всё равно опоздаете. Мини-тест на 100-м — наша ловушка.",
      },
      {
        speaker: "hacker_cipher",
        text: "Три задания — три ловушки. Ошибёшься раз — и шлюз откроется сам.",
      },
      {
        speaker: "player",
        text: "Ловушки не страшны. Я прошёл девяносто девять уровней — три задания не остановят.",
      },
    ],
  },
  {
    id: "saga100_06_mainframe",
    title: "Акт VI · Главный сервер",
    location: "Главный сервер · ядро ранга",
    locationKey: "mainframe",
    lines: [
      {
        speaker: "narrator",
        text: "Главный сервер. Стеклянные панели потеют. За ними — пульсирующее ядро начального ранга.",
      },
      {
        speaker: "hacker_glitch",
        text: "Красиво, правда? Сто уровней вашего труда — и одна кнопка «удалить».",
      },
      {
        speaker: "professor",
        text: "Стажёр! Мини-тест — три задания подряд. Всё, что учил за сто уровней. Я верю в тебя!",
      },
      {
        speaker: "pelageechka",
        text: "Я прикрою связь! Пока ты решаешь — я не дам хакерам перебить канал!",
      },
      {
        speaker: "player",
        text: "Команда «Теневой Реестр» — вы на мне. Мини-тест начинается. Сейчас.",
      },
    ],
  },
  {
    id: "saga100_07_briefing",
    title: "Акт VII · Перед боем",
    location: "Терминал стажёра · у главного сервера",
    locationKey: "terminal",
    lines: [
      {
        speaker: "narrator",
        text: "Тишина. Три задачи ждут в редакторе. За стеной — трое хакеров и голос Системы.",
      },
      {
        speaker: "hacker",
        text: "[ СИСТЕМА ] Мини-проверка: задание 1 из 3. Время пошло.",
      },
      {
        speaker: "pelageechka",
        text: "Дыши ровно. print, циклы, условия — ты это уже умеешь. Просто сделай.",
      },
      {
        speaker: "player",
        text: "Данил Евгеньевич, Пелагея — я не подведу. Начинаю.",
      },
    ],
  },
];

export const LEVEL_100_ENTRY_SAGA = withMarvelPanelsList(LEVEL_100_ENTRY_RAW);

/** Сцены после прохождения мини-теста (перед rank_intermediate) */
const LEVEL_100_EXIT_RAW: Cutscene[] = [
  {
    id: "saga100_08_victory",
    title: "Акт VIII · Прорыв",
    location: "Главный сервер · ядро ранга",
    locationKey: "mainframe",
    lines: [
      {
        speaker: "player",
        text: "Три из трёх! Мини-тест пройден! Ядро начального ранга — под нашим контролем!",
      },
      {
        speaker: "professor",
        text: "Отлично, стажёр! Шлюз держится! Я вижу их сигнатуры — они отступа… Стойте, нет!",
      },
      {
        speaker: "hacker_veil",
        text: "Ты выиграл раунд. Но война — не один тест. Шифр, Глитч — фаза два!",
      },
    ],
  },
  {
    id: "saga100_09_capture",
    title: "Акт IX · Захват",
    location: "Серверная A · штурм",
    locationKey: "server",
    lines: [
      {
        speaker: "narrator",
        text: "Взрыв света на камере. Дверь серверной A выбивают. Трое хакеров врываются внутрь.",
      },
      {
        speaker: "hacker_cipher",
        text: "Профессор, вы арестованы. Сопротивление бесполезно.",
      },
      {
        speaker: "professor",
        text: "Стажёр… не приходи за мной… продолжай средний ранг… я напишу из кабинета…",
      },
      {
        speaker: "pelageechka",
        text: "НЕТ! Данила уводят! Стажёр, они забрали его в глубину серверной!",
      },
      {
        speaker: "hacker_glitch",
        text: "Пользователь danil_e — изолирован. Добро пожаловать в Теневой Реестр, профессор.",
      },
      {
        speaker: "player",
        text: "Отпустите его! …Чёрт. Связь обрывается. Пелагея, мы его вернём.",
      },
    ],
  },
  {
    id: "saga100_10_command",
    title: "Акт X · Новое командование",
    location: "Командный пункт · коридор C",
    locationKey: "command",
    lines: [
      {
        speaker: "narrator",
        text: "Коридор C. Сирены стихают. Начальный ранг спасён — но цена высока.",
      },
      {
        speaker: "pelageechka",
        text: "Стажёр, слушай. Данила увели, но лаборатория жива. Заводи книгу улик — с уровня 105 каждая подсказка важна. Средний ранг — моя операция.",
      },
      {
        speaker: "player",
        text: "Принято. Уровни 51–100 — мы вытащим профессора и разобьём Теневой Реестр.",
      },
      {
        speaker: "hacker",
        text: "[ СИСТЕМА ] Вуаль, Шифр, Глитч — статус: активны. Цель: средний ранг.",
      },
      {
        speaker: "pelageechka",
        text: "Пусть приходят. У нас есть ты. Вперёд — к уровню 101!",
      },
    ],
  },
];

export const LEVEL_100_EXIT_SAGA = withMarvelPanelsList(LEVEL_100_EXIT_RAW);

export const LEVEL_100_SAGA_ENTER_ID = "saga_level_100_enter";
export const LEVEL_100_SAGA_EXIT_ID = "saga_level_100_exit";

export function getLevel100CheckpointIntro(): string {
  return "Киберпредатель: NullReference штурмует главный сервер. Пять заданий — ООП и JSON. Split-экран не спасёт хакеров.";
}
