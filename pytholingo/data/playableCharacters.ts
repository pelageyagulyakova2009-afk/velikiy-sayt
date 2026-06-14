/** Играбельные персонажи — выбор при старте игры */

export type CharacterId = "vel" | "lin" | "korben" | "zoya";

export interface CharacterStats {
  logic: number;
  speed: number;
  resilience: number;
  intuition: number;
}

export interface PlayableCharacter {
  id: CharacterId;
  name: string;
  nickname: string;
  role: string;
  archetype: string;
  bio: string;
  traits: string[];
  stats: CharacterStats;
  bonusDescription: string;
  selectQuote: string;
  avatar: string;
  border: string;
  accentColor: string;
  icon: string;
}

export const PLAYABLE_CHARACTERS: PlayableCharacter[] = [
  {
    id: "vel",
    name: "Вэл",
    nickname: "Инженер",
    role: "Инженер узлов",
    archetype: "Прагматик",
    bio: "Калибрует терминалы и чинит узлы лаборатории. AR-очки, перчатки с сенсорами — и ни одного лишнего слова.",
    traits: ["Прагматичный", "Точный", "Хладнокровный"],
    stats: { logic: 9, speed: 6, resilience: 7, intuition: 5 },
    bonusDescription: "Форс-мажор: первая ошибка на уровне без штрафа к целостности",
    selectQuote: "Один баг — один фикс. NullReference, держитесь.",
    avatar: "/game/characters/vel.png",
    border: "border-cyan-400",
    accentColor: "#22d3ee",
    icon: "⚙️",
  },
  {
    id: "lin",
    name: "Лин",
    nickname: "Аналитик",
    role: "Аналитик атак",
    archetype: "Стратег",
    bio: "Видит паттерны в логах раньше, чем срабатывает тревога. Минималист в свитере, максималист в Python.",
    traits: ["Спокойная", "Логичная", "Собранная"],
    stats: { logic: 8, speed: 9, resilience: 5, intuition: 7 },
    bonusDescription: "Быстрый старт: +10 сек к таймеру на босс-уровнях",
    selectQuote: "Схема атаки уже в голове. Доверься данным.",
    avatar: "/game/characters/lin.png",
    border: "border-violet-400",
    accentColor: "#a78bfa",
    icon: "📊",
  },
  {
    id: "korben",
    name: "Корбен",
    nickname: "Хранитель",
    role: "Хранитель данных",
    archetype: "Защитник",
    bio: "Держит периметр, когда все паникуют. Массивный, прямой, с планшетом мониторинга целостности системы.",
    traits: ["Стойкий", "Надёжный", "Прямой"],
    stats: { logic: 6, speed: 4, resilience: 10, intuition: 5 },
    bonusDescription: "Крепкий узел: стартовая целостность системы +15%",
    selectQuote: "Узел не падёт, пока я на связи.",
    avatar: "/game/characters/korben.png",
    border: "border-amber-400",
    accentColor: "#fbbf24",
    icon: "🛡️",
  },
  {
    id: "zoya",
    name: "Зоя",
    nickname: "Медиа",
    role: "Медиа-специалистка",
    archetype: "Интуит",
    bio: "Ведёт «эфир спасения» и ловит подсказки там, где другие видят шум. Яркая, быстрая, с графическим планшетом.",
    traits: ["Энергичная", "Наблюдательная", "Остроумная"],
    stats: { logic: 7, speed: 7, resilience: 5, intuition: 10 },
    bonusDescription: "Подсказка Пелагеи: после 2 ошибок — точный намёк без ожидания",
    selectQuote: "Мемы — сила, но Python — оружие. В эфир!",
    avatar: "/game/characters/zoya.png",
    border: "border-fuchsia-400",
    accentColor: "#e879f9",
    icon: "📡",
  },
];

const BY_ID = Object.fromEntries(
  PLAYABLE_CHARACTERS.map((c) => [c.id, c])
) as Record<CharacterId, PlayableCharacter>;

const LEGACY_ID_MAP: Record<string, CharacterId> = {
  byte: "vel",
  pixel: "lin",
  shield: "korben",
  spark: "zoya",
};

export function getPlayableCharacter(
  id: string | null | undefined
): PlayableCharacter | undefined {
  if (!id) return undefined;
  if (id in BY_ID) return BY_ID[id as CharacterId];
  const mapped = LEGACY_ID_MAP[id];
  return mapped ? BY_ID[mapped] : undefined;
}

export function isValidCharacterId(id: string): id is CharacterId {
  return id in BY_ID;
}

export function normalizeCharacterId(id: string | null | undefined): CharacterId | null {
  if (!id) return null;
  if (isValidCharacterId(id)) return id;
  return LEGACY_ID_MAP[id] ?? null;
}
