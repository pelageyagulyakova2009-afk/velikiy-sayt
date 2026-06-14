/**
 * Аватары персонажей (пиксель-арт / комикс).
 */

import {
  getPlayableCharacter,
  type CharacterId,
} from "@/data/playableCharacters";
import { getDefaultSkinId, getSkinById } from "@/data/characterSkins";

export const ROOM_BACKGROUND = "/game/bg-lab-pelageya.png";

export const CHARACTER_AVATARS = {
  professor: {
    src: "/game/danil-avatar.png",
    name: "Данил Евгеньевич",
    border: "border-amber-400",
  },
  pelageechka: {
    src: "/game/pelageya-avatar.png",
    name: "Пелагея",
    border: "border-pink-400",
    roomSprite: "/game/pelageya-room.png",
  },
  hacker: {
    src: "/game/hacker-avatar.png",
    name: "NullReference",
    border: "border-red-600",
    grayscale: false,
  },
  system: {
    src: "/game/terminal.png",
    name: "Система",
    border: "border-zinc-600",
  },
} as const;

export function getPlayerAvatar(
  characterId: string | null | undefined,
  skinId?: string | null
) {
  const c = getPlayableCharacter(characterId);
  const skin = getSkinById(skinId);
  if (skin) {
    return {
      src: skin.avatar,
      name: c ? `${c.name} «${c.nickname}»` : "Стажёр",
      border: skin.border,
    };
  }
  if (c) {
    return { src: c.avatar, name: `${c.name} «${c.nickname}»`, border: c.border };
  }
  return {
    src: "/game/py-avatar.png",
    name: "Стажёр",
    border: "border-emerald-400",
  };
}

export function getPlayerAvatarFromStory(
  characterId: string | null | undefined,
  selectedSkinId: string | null | undefined
) {
  return getPlayerAvatar(
    characterId,
    selectedSkinId ??
      (characterId
        ? getDefaultSkinId(characterId as CharacterId)
        : null)
  );
}

export function isPlayerCharacterId(
  id: string | null | undefined
): id is CharacterId {
  return !!getPlayableCharacter(id);
}
