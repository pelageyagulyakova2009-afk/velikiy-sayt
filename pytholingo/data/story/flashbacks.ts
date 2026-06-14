/** Флешбеки после победы на сагах 50 и 100 */

import type { Cutscene } from "@/data/cutscenes";

export const FLASHBACK_50: Cutscene = {
  id: "flashback_50",
  title: "Флешбек · первый штурм",
  locationKey: "lab",
  panelStyle: "calm",
  lines: [
    {
      speaker: "narrator",
      text: "Год назад. Лаборатория только открылась. Данил Евгеньевич пишет первый print('Hello').",
    },
    {
      speaker: "professor",
      text: "Если мы научим стажёров Python — никакой NullReference нас не сломает.",
    },
    {
      speaker: "pelageechka",
      text: "А я принесу печеньки на каждый пройденный уровень!",
    },
  ],
};

export const FLASHBACK_100: Cutscene = {
  id: "flashback_100",
  title: "Флешбек · киберпредатель",
  locationKey: "monitoring",
  panelStyle: "glitch",
  comicLayout: "split",
  lines: [
    {
      speaker: "narrator",
      text: "Запись с камеры: незнакомец в капюшоне оставил USB в серверной.",
    },
    {
      speaker: "player",
      text: "Это не случайность. Кто-то знал пароль заранее.",
    },
    {
      speaker: "hacker",
      text: "[ NullReference ] Вы близко. Но правда дороже, чем вы думаете.",
    },
  ],
};

export const FLASHBACKS_BY_LEVEL: Record<number, Cutscene> = {
  50: FLASHBACK_50,
  100: FLASHBACK_100,
};
