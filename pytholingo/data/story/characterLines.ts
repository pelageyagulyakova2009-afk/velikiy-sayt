import type { CharacterId } from "@/data/playableCharacters";

/** Шаблоны реплик player в сюжетных битах */
export const CHARACTER_BEAT_LINES: Record<CharacterId, string[]> = {
  vel: [
    "Перекалибрую узел — NullReference не пройдёт.",
    "Инженерный подход: сначала код, потом победа.",
    "Терминал под контролем. Дальше — по плану.",
  ],
  lin: [
    "Паттерн атаки вижу. Следующий ход — наш.",
    "Десять секунд запаса — хватит, чтобы закрыть брешь.",
    "Аналитика не врёт: лаборатория держится.",
  ],
  korben: [
    "Периметр цел. Целостность — приоритет.",
    "Хранитель на связи. Узел не падёт.",
    "NullReference бьёт сильно — мы держимся крепче.",
  ],
  zoya: [
    "Эфир спасения включён! Код — в прямом эфире!",
    "Две ошибки — и Пелагея выдаёт точный намёк. Работаем!",
    "Стрим защиты лаборатории продолжается!",
  ],
};

export function getCharacterBeatLine(
  characterId: CharacterId | null,
  beatIndex: number
): string {
  const lines = characterId
    ? CHARACTER_BEAT_LINES[characterId]
    : CHARACTER_BEAT_LINES.vel;
  return lines[beatIndex % lines.length];
}

export const CHARACTER_CHECKPOINT_LINES: Record<CharacterId, string> = {
  vel: "Кризис закрыт — пять шагов, один узел спасён.",
  lin: "Пять заданий — один вывод: NullReference отступает.",
  korben: "Пять этапов защиты пройдены. Целостность держим.",
  zoya: "Пять задач в эфире — зрители ликуют, хакеры нервничают!",
};

export function getCharacterCheckpointLine(
  characterId: CharacterId | null
): string {
  if (!characterId) return CHARACTER_CHECKPOINT_LINES.vel;
  return CHARACTER_CHECKPOINT_LINES[characterId];
}
