/** Сюжетная сага уровня 50 — «Первая осада», заложник-лаборант */

import type { Cutscene } from "@/data/cutscenes";
import { withMarvelPanelsList } from "@/lib/marvelPanels";

export const LEVEL_50_SAGA_ENTER_ID = "saga_level_50_enter";
export const LEVEL_50_SAGA_EXIT_ID = "saga_level_50_exit";

const LEVEL_50_ENTRY_RAW: Cutscene[] = [
  {
    id: "saga50_01_alarm",
    title: "Акт I · Тревога",
    location: "Командный пункт · лаборатория",
    locationKey: "command",
    panelStyle: "alarm",
    sfx: "bang",
    lines: [
      {
        speaker: "narrator",
        text: "Полдень. Сирены. NullReference штурмует периметр начального ранга.",
      },
      {
        speaker: "pelageechka",
        text: "Стажёр! Они взяли лаборанта в заложники у серверной!",
      },
      {
        speaker: "player",
        text: "Держите линию. Я пройду пять задач — и вытащим его.",
      },
      {
        speaker: "hacker",
        text: "[ NullReference ] Пять минут — и узел ваш. Сдавайтесь.",
      },
    ],
  },
  {
    id: "saga50_02_hostage",
    title: "Акт II · Заложник",
    location: "Серверная A",
    locationKey: "server",
    panelStyle: "alarm",
    comicLayout: "split",
    triggerExplosion: true,
    lines: [
      {
        speaker: "professor",
        text: "Я связан логами… Стажёр, решай функции и рекурсию — это ключ к двери!",
      },
      {
        speaker: "pelageechka",
        text: "Красная рамка на экране — это не шутка. Таймер пошёл!",
      },
      {
        speaker: "player",
        text: "NullReference, отпусти лаборанта. Код — мой ответ.",
      },
    ],
  },
  {
    id: "saga50_03_breach",
    title: "Акт III · Прорыв",
    location: "Туннель данных",
    locationKey: "tunnel",
    panelStyle: "glitch",
    lines: [
      {
        speaker: "narrator",
        text: "Пять сложных заданий ждут в мини-проверке. Ошибка — минус целостность.",
      },
      {
        speaker: "professor",
        text: "Функции, рекурсия, комбо — всё, что мы прошли. Ты готов.",
      },
      {
        speaker: "pelageechka",
        text: "Я верю в тебя! Лаборант уже машет рукой из-под стола!",
      },
    ],
  },
];

export const LEVEL_50_ENTRY_SAGA = withMarvelPanelsList(LEVEL_50_ENTRY_RAW);

const LEVEL_50_EXIT_RAW: Cutscene[] = [
  {
    id: "saga50_exit_01",
    title: "Победа · первая осада",
    locationKey: "lab",
    panelStyle: "calm",
    lines: [
      {
        speaker: "professor",
        text: "Лаборант свободен. Начальный ранг удержан. NullReference отступил… пока.",
      },
      {
        speaker: "player",
        text: "Первая осада отбита. Средний ранг — следующий.",
      },
      {
        speaker: "pelageechka",
        text: "Ты герой дня! Печеньки уже в микроволновке!",
      },
    ],
  },
];

export const LEVEL_50_EXIT_SAGA = withMarvelPanelsList(LEVEL_50_EXIT_RAW);

export function getLevel50CheckpointIntro(): string {
  return "Первая осада: пять задач на функции и рекурсию. Лаборант ждёт!";
}
