import type { Cutscene } from "@/data/cutscenes";
import type { CharacterId } from "@/data/playableCharacters";

export const CHARACTER_EPILOGUES: Record<CharacterId, Cutscene> = {
  vel: {
    id: "epilogue_vel",
    title: "Вэл вступает в бой",
    locationKey: "terminal",
    panelStyle: "glitch",
    lines: [
      {
        speaker: "player",
        text: "Перчатки калиброваны. Терминал — мой. NullReference, держитесь.",
      },
      {
        speaker: "pelageechka",
        text: "Вэл, ты как всегда — три слова и в код. Люблю таких!",
      },
      {
        speaker: "professor",
        text: "Инженер на связи. Первая ошибка не должна ронять узел — используй форс-мажор с умом.",
      },
    ],
  },
  lin: {
    id: "epilogue_lin",
    title: "Лин берёт аналитику",
    locationKey: "monitoring",
    panelStyle: "calm",
    lines: [
      {
        speaker: "player",
        text: "Схема атаки уже в голове. Дам себе десять секунд запаса — этого хватит.",
      },
      {
        speaker: "pelageechka",
        text: "Лин, ты видишь паттерн раньше, чем хакеры успевают моргнуть!",
      },
      {
        speaker: "professor",
        text: "Аналитик на позиции. На босс-уровнях считай секунды — таймер твой союзник.",
      },
    ],
  },
  korben: {
    id: "epilogue_korben",
    title: "Корбен держит периметр",
    locationKey: "server",
    panelStyle: "alarm",
    lines: [
      {
        speaker: "player",
        text: "Узел не падает, пока я здесь. Целостность — моя работа.",
      },
      {
        speaker: "pelageechka",
        text: "Корбен, с тобой лаборатория дышит спокойнее. Даже NullReference злится!",
      },
      {
        speaker: "professor",
        text: "Хранитель данных. Твой бонус — крепкий старт. Не трать его впустую.",
      },
    ],
  },
  zoya: {
    id: "epilogue_zoya",
    title: "Зоя включает эфир",
    locationKey: "command",
    panelStyle: "glitch",
    lines: [
      {
        speaker: "player",
        text: "Две ошибки — и Пелагея выдаёт точный намёк. Стрим спасения начинается!",
      },
      {
        speaker: "pelageechka",
        text: "Зоя, ты читаешь подсказки между строк! Мы команда мемов и Python!",
      },
      {
        speaker: "hacker",
        text: "[ NullReference ] Ваши намёки не помогут. Сдавайтесь.",
      },
      {
        speaker: "player",
        text: "Ещё как помогут. Смотри на мой код.",
      },
    ],
  },
};

export function getCharacterEpilogue(id: CharacterId): Cutscene {
  return CHARACTER_EPILOGUES[id];
}

export function getCharacterEpilogueId(id: CharacterId): string {
  return `epilogue_${id}`;
}
