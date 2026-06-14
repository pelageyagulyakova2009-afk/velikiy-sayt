import type { CutsceneSpeaker } from "@/data/cutscenes";
import { getHackerSpeakerMeta } from "@/data/story/hackers";
import { CHARACTER_AVATARS, getPlayerAvatarFromStory } from "@/lib/characters";
import { getCharacterDisplayName } from "@/lib/characterBonuses";

export interface SpeakerMeta {
  name: string;
  avatar: string;
  border: string;
  grayscale?: boolean;
  enterFrom: number;
  shake?: boolean;
  pulse?: boolean;
}

export function buildSpeakerMeta(
  speaker: CutsceneSpeaker,
  playerCharacterId?: string | null,
  selectedSkinId?: string | null
): SpeakerMeta {
  if (speaker === "player") {
    const p = getPlayerAvatarFromStory(playerCharacterId, selectedSkinId);
    return {
      name: getCharacterDisplayName(playerCharacterId),
      avatar: p.src,
      border: p.border,
      enterFrom: -40,
      pulse: true,
    };
  }
  if (speaker === "professor") {
    return {
      name: CHARACTER_AVATARS.professor.name,
      avatar: CHARACTER_AVATARS.professor.src,
      border: CHARACTER_AVATARS.professor.border,
      enterFrom: -30,
    };
  }
  if (speaker === "pelageechka") {
    return {
      name: CHARACTER_AVATARS.pelageechka.name,
      avatar: CHARACTER_AVATARS.pelageechka.src,
      border: CHARACTER_AVATARS.pelageechka.border,
      enterFrom: 30,
    };
  }
  const hackerMeta = getHackerSpeakerMeta(speaker);
  if (hackerMeta) return hackerMeta;
  if (speaker === "guardian_ai") {
    return {
      name: "Страж · ИИ лаборатории",
      avatar: CHARACTER_AVATARS.system.src,
      border: "border-amber-400",
      enterFrom: 0,
      pulse: true,
    };
  }
  return {
    name: "Система",
    avatar: CHARACTER_AVATARS.system.src,
    border: CHARACTER_AVATARS.system.border,
    enterFrom: 0,
  };
}
