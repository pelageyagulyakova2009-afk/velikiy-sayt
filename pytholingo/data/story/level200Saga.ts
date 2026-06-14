/** Расширенная сюжетная арка уровня 200 — холодный архив, Спектр и Нуль */

import type { Cutscene } from "@/data/cutscenes";

export const LEVEL_200_ENTRY_SAGA: Cutscene[] = [
  {
    id: "saga200_01_corridor",
    title: "Акт I · Ночная тревога",
    location: "Коридор C · ночь",
    locationKey: "corridor",
    lines: [
      {
        speaker: "narrator",
        text: "02:14. Коридор C пуст. Только гул вентиляции и красные индикаторы на полу.",
      },
      {
        speaker: "pelageechka",
        text: "Стажёр, связь с Данилом — односторонняя. Он пишет крошками в логах. Я веду операцию одна.",
      },
      {
        speaker: "player",
        text: "Мы не одни. Книга улик с уровней 105–195 — у меня. Идём по следам.",
      },
      {
        speaker: "hacker",
        text: "[ СИСТЕМА ] Средний ранг — наша территория. Резервный сервер — следующая цель.",
      },
    ],
  },
  {
    id: "saga200_02_ghost",
    title: "Акт II · Кабинет-призрак",
    location: "Кабинет-призрак · цифровой след",
    locationKey: "ghost_office",
    lines: [
      {
        speaker: "narrator",
        text: "Экран мерцает. Из кабинета профессора приходят обрывки: «холодный архив… порт 7… не верь взрыву…»",
      },
      {
        speaker: "professor",
        text: "Стажёр… если слышишь… резерв — ловушка. Настоящие данные… под лабораторией…",
      },
      {
        speaker: "pelageechka",
        text: "Записываю! Это улика номер семь в нашей книге. Данил жив — он нам помогает!",
      },
      {
        speaker: "player",
        text: "Тогда взрыв на 200-м — не конец. Это начало ловушки.",
      },
    ],
  },
  {
    id: "saga200_03_bridge",
    title: "Акт III · Мост кабелей",
    location: "Мост кабелей · над туннелем",
    locationKey: "cable_bridge",
    lines: [
      {
        speaker: "narrator",
        text: "Вы выходите на мост из переплетённых кабелей. Внизу — тьма туннеля.",
      },
      {
        speaker: "hacker_spectrum",
        text: "Спектр на связи. Вы меня не видите — но я вижу каждый ваш пакет.",
      },
      {
        speaker: "pelageechka",
        text: "Новый хакер! Стажёр, не отвлекайся — канал связи под ударом!",
      },
      {
        speaker: "player",
        text: "Спектр, невидимость — не сила. Код видит всё.",
      },
      {
        speaker: "hacker",
        text: "[ СИСТЕМА ] Команда пополнена: Спектр. Операция: РЕЗЕРВ_200.",
      },
    ],
  },
  {
    id: "saga200_04_cold",
    title: "Акт IV · Резервный зал",
    location: "Резервный зал · лёд",
    locationKey: "cold_reserve",
    lines: [
      {
        speaker: "narrator",
        text: "Резервный зал. Иней на стенах, пар изо рта. Серверы похожи на айсберги в тумане.",
      },
      {
        speaker: "hacker_null",
        text: "Нуль. Я стираю бэкапы быстрее, чем вы их пишете. Ноль — моё любимое число.",
      },
      {
        speaker: "pelageechka",
        text: "Второй новичок в их команде! Стажёр, резервный сервер впереди — не дай Нулю нас обнулить!",
      },
      {
        speaker: "player",
        text: "Нуль, ноль — это ещё и начало нового цикла. while True: мы боремся.",
      },
    ],
  },
  {
    id: "saga200_05_tunnel",
    title: "Акт V · Туннель",
    location: "Туннель под лабораторией",
    locationKey: "tunnel",
    lines: [
      {
        speaker: "narrator",
        text: "Погоня по туннелю. Сигнал Данила усиливается — он близко к резервному ядру.",
      },
      {
        speaker: "hacker_spectrum",
        text: "Бегите. Всё равно опоздаете к мини-тесту.",
      },
      {
        speaker: "hacker_null",
        text: "Три задания — три шанса обнулить ваш прогресс.",
      },
      {
        speaker: "player",
        text: "Мы прошли сто девяносто девять уровней. Три задания — не остановят.",
      },
    ],
  },
  {
    id: "saga200_06_reserve",
    title: "Акт VI · Резервный сервер",
    location: "Резервный сервер · ядро",
    locationKey: "mainframe",
    lines: [
      {
        speaker: "narrator",
        text: "Резервный сервер. На главном экране — красная кнопка «СИМУЛЯЦИЯ ВЗРЫВА».",
      },
      {
        speaker: "hacker",
        text: "[ СИСТЕМА ] Запуск демонстрации через 60 секунд. Зрители любят фейерверки.",
      },
      {
        speaker: "professor",
        text: "Стажёр! Это подделка! Не верь экрану! Мини-тест — единственный реальный шлюз!",
      },
      {
        speaker: "pelageechka",
        text: "Данил прав! Стажёр, три задания — пока они не нажали «взрыв»!",
      },
      {
        speaker: "player",
        text: "Принято. Уровень 200 — сейчас.",
      },
    ],
  },
  {
    id: "saga200_07_terminal",
    title: "Акт VII · Перед мини-тестом",
    location: "Терминал стажёра · резервный зал",
    locationKey: "terminal",
    lines: [
      {
        speaker: "narrator",
        text: "Тишина. Три задачи ждут. За стеной — Спектр, Нуль и мигающая кнопка.",
      },
      {
        speaker: "hacker",
        text: "[ СИСТЕМА ] Мини-проверка среднего ранга: задание 1 из 3.",
      },
      {
        speaker: "pelageechka",
        text: "Списки, словари, функции — ты это уже умеешь. Дыши и решай.",
      },
      {
        speaker: "player",
        text: "Данил, мы услышали тебя. Начинаю мини-тест.",
      },
    ],
  },
];

export const LEVEL_200_EXIT_SAGA: Cutscene[] = [
  {
    id: "saga200_08_aftertest",
    title: "Акт VIII · После теста",
    location: "Резервный зал · лёд",
    locationKey: "cold_reserve",
    triggerExplosion: true,
    lines: [
      {
        speaker: "player",
        text: "Три из трёх! Мини-тест сдан! Резервный сервер — под контролем!",
      },
      {
        speaker: "narrator",
        text: "Экран вспыхивает. СИРЕНА. «ВЗРЫВ» — на весь зал. Пол дрожит.",
      },
      {
        speaker: "pelageechka",
        text: "Стажёр, держись! Это их шоу! Не отступай!",
      },
      {
        speaker: "hacker_null",
        text: "Красиво, правда? Вы проиграли. Резерв уничтожен.",
      },
    ],
  },
  {
    id: "saga200_09_archive",
    title: "Акт IX · Холодный архив",
    location: "Холодный архив · под лабораторией",
    locationKey: "cold_reserve",
    lines: [
      {
        speaker: "narrator",
        text: "Дым рассеивается. Пелагея находит люк в полу — лестница в холодный архив.",
      },
      {
        speaker: "pelageechka",
        text: "Данил был прав! Данные не сгорели — их спрятали здесь! Последняя улика: «продвинутый ранг — в глубину».",
      },
      {
        speaker: "professor",
        text: "Стажёр… слабый сигнал… взрыв был фейком… я ещё жив… но связь рвётся…",
      },
      {
        speaker: "player",
        text: "Мы нашли архив. Хакеры обманули сами себя. Продвинутый ранг — наш.",
      },
      {
        speaker: "hacker_spectrum",
        text: "Вы выиграли раунд. Но Страж ждёт вас внизу. До встречи на 300-м.",
      },
    ],
  },
  {
    id: "saga200_10_command",
    title: "Акт X · Новый фронт",
    location: "Командный пункт · коридор C",
    locationKey: "command",
    lines: [
      {
        speaker: "narrator",
        text: "Коридор C. Средний ранг спасён. Цена — тишина Данила.",
      },
      {
        speaker: "pelageechka",
        text: "Стажёр, продвинутый ранг — только мы. Уровни 201–300 — финальная охота за правдой.",
      },
      {
        speaker: "player",
        text: "Страж, Спектр, Нуль — мы разберёмся. Данила вернём.",
      },
      {
        speaker: "hacker",
        text: "[ СИСТЕМА ] Цель: продвинутый ранг. Страж — активирован.",
      },
      {
        speaker: "pelageechka",
        text: "Вперёд — к уровню 201!",
      },
    ],
  },
];

export const LEVEL_200_SAGA_ENTER_ID = "saga_level_200_enter";
export const LEVEL_200_SAGA_EXIT_ID = "saga_level_200_exit";

export function getLevel200CheckpointIntro(): string {
  return "Операция «Резерв 200»: Спектр и Нуль атакуют резервный сервер. Пройди 3 задания среднего ранга — взрыв может быть ловушкой, а настоящие данные спрятаны в холодном архиве.";
}
