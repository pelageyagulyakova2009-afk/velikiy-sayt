import type { CharacterId } from "@/data/playableCharacters";

export type SkinUnlockType = "default" | "rank" | "level" | "achievement";

export interface CharacterSkin {
  id: string;
  characterId: CharacterId;
  name: string;
  avatar: string;
  border: string;
  unlockType: SkinUnlockType;
  unlockAt?: number;
  unlockLabel: string;
}

export const CHARACTER_SKINS: CharacterSkin[] = [
  { id: "vel_default", characterId: "vel", name: "Базовый", avatar: "/game/characters/vel.png", border: "border-cyan-400", unlockType: "default", unlockLabel: "Стартовый" },
  { id: "vel_neon", characterId: "vel", name: "Неон-щит", avatar: "/game/characters/vel-neon.png", border: "border-sky-300", unlockType: "rank", unlockAt: 50, unlockLabel: "Ранг 2" },
  { id: "vel_glitch", characterId: "vel", name: "Глитч-оператор", avatar: "/game/characters/vel-glitch.png", border: "border-emerald-400", unlockType: "level", unlockAt: 100, unlockLabel: "Уровень 100" },
  { id: "vel_finale", characterId: "vel", name: "Интерпол", avatar: "/game/characters/vel-finale.png", border: "border-white", unlockType: "achievement", unlockAt: 150, unlockLabel: "Финал" },

  { id: "lin_default", characterId: "lin", name: "Базовый", avatar: "/game/characters/lin.png", border: "border-violet-400", unlockType: "default", unlockLabel: "Стартовый" },
  { id: "lin_matrix", characterId: "lin", name: "Матрица", avatar: "/game/characters/lin-matrix.png", border: "border-green-400", unlockType: "rank", unlockAt: 50, unlockLabel: "Ранг 2" },
  { id: "lin_archive", characterId: "lin", name: "Архивариус", avatar: "/game/characters/lin-archive.png", border: "border-indigo-400", unlockType: "level", unlockAt: 100, unlockLabel: "Уровень 100" },
  { id: "lin_finale", characterId: "lin", name: "Аналитик Интерпол", avatar: "/game/characters/lin-finale.png", border: "border-white", unlockType: "achievement", unlockAt: 150, unlockLabel: "Финал" },

  { id: "korben_default", characterId: "korben", name: "Базовый", avatar: "/game/characters/korben.png", border: "border-amber-400", unlockType: "default", unlockLabel: "Стартовый" },
  { id: "korben_iron", characterId: "korben", name: "Железный узел", avatar: "/game/characters/korben-iron.png", border: "border-orange-500", unlockType: "rank", unlockAt: 50, unlockLabel: "Ранг 2" },
  { id: "korben_bunker", characterId: "korben", name: "Бункер", avatar: "/game/characters/korben-bunker.png", border: "border-stone-400", unlockType: "level", unlockAt: 100, unlockLabel: "Уровень 100" },
  { id: "korben_finale", characterId: "korben", name: "Страж данных", avatar: "/game/characters/korben-finale.png", border: "border-white", unlockType: "achievement", unlockAt: 150, unlockLabel: "Финал" },

  { id: "zoya_default", characterId: "zoya", name: "Базовый", avatar: "/game/characters/zoya.png", border: "border-fuchsia-400", unlockType: "default", unlockLabel: "Стартовый" },
  { id: "zoya_stream", characterId: "zoya", name: "Стрим", avatar: "/game/characters/zoya-stream.png", border: "border-pink-400", unlockType: "rank", unlockAt: 50, unlockLabel: "Ранг 2" },
  { id: "zoya_comic", characterId: "zoya", name: "Комикс-редактор", avatar: "/game/characters/zoya-comic.png", border: "border-rose-400", unlockType: "level", unlockAt: 100, unlockLabel: "Уровень 100" },
  { id: "zoya_finale", characterId: "zoya", name: "Герой ленты", avatar: "/game/characters/zoya-finale.png", border: "border-white", unlockType: "achievement", unlockAt: 150, unlockLabel: "Финал" },
];

export function getDefaultSkinId(characterId: CharacterId): string {
  return `${characterId}_default`;
}

export function getSkinById(skinId: string | null | undefined): CharacterSkin | undefined {
  if (!skinId) return undefined;
  return CHARACTER_SKINS.find((s) => s.id === skinId);
}

export function getSkinsForCharacter(characterId: CharacterId): CharacterSkin[] {
  return CHARACTER_SKINS.filter((s) => s.characterId === characterId);
}

export function computeUnlockedSkins(
  characterId: CharacterId,
  completedLevel: number,
  storyComplete: boolean
): string[] {
  const unlocked: string[] = [];
  for (const skin of getSkinsForCharacter(characterId)) {
    if (skin.unlockType === "default") {
      unlocked.push(skin.id);
      continue;
    }
    if (skin.unlockType === "rank" && completedLevel >= (skin.unlockAt ?? 999)) {
      unlocked.push(skin.id);
      continue;
    }
    if (skin.unlockType === "level" && completedLevel >= (skin.unlockAt ?? 999)) {
      unlocked.push(skin.id);
      continue;
    }
    if (skin.unlockType === "achievement" && storyComplete) {
      unlocked.push(skin.id);
    }
  }
  return unlocked;
}
