import type { CharacterId } from "@/data/playableCharacters";
import { getPlayableCharacter, normalizeCharacterId } from "@/data/playableCharacters";

const DEFAULT_XP_MULTIPLIER = 1;
const DEFAULT_INTEGRITY_MULTIPLIER = 1;
const DEFAULT_TIMER_BONUS = 0;
const DEFAULT_AUTO_CHECK_MS = 5000;

export function resolveCharacterId(
  characterId: string | null | undefined
): CharacterId | null {
  return normalizeCharacterId(characterId);
}

export function getXpMultiplier(characterId: string | null | undefined): number {
  return DEFAULT_XP_MULTIPLIER;
}

export function getIntegrityMultiplier(
  characterId: string | null | undefined,
  freeRetryAvailable: boolean
): number {
  const id = resolveCharacterId(characterId);
  if (id === "vel" && freeRetryAvailable) return 0;
  if (id === "korben") return 0.75;
  return DEFAULT_INTEGRITY_MULTIPLIER;
}

export function getStartingIntegrityBonus(
  characterId: string | null | undefined
): number {
  if (resolveCharacterId(characterId) === "korben") return 15;
  return 0;
}

export function getTimerBonusSeconds(
  characterId: string | null | undefined
): number {
  if (resolveCharacterId(characterId) === "lin") return 10;
  return DEFAULT_TIMER_BONUS;
}

export function getAutoCheckIntervalMs(
  characterId: string | null | undefined
): number {
  return DEFAULT_AUTO_CHECK_MS;
}

export function getZoyaInstantHintAfterFailures(): number {
  return 2;
}

export function isZoyaCharacter(characterId: string | null | undefined): boolean {
  return resolveCharacterId(characterId) === "zoya";
}

export function applyXpBonus(
  baseXp: number,
  characterId: string | null | undefined
): number {
  return Math.round(baseXp * getXpMultiplier(characterId));
}

export function getCharacterDisplayName(
  characterId: string | null | undefined
): string {
  const c = getPlayableCharacter(characterId);
  if (!c) return "Стажёр";
  return `${c.name} «${c.nickname}»`;
}

export function isCharacterId(id: string | null | undefined): id is CharacterId {
  return resolveCharacterId(id) !== null;
}

export function getAiTutorBonusRequests(
  characterId: string | null | undefined
): number {
  if (resolveCharacterId(characterId) === "zoya") return 3;
  return 0;
}

/** @deprecated подсказки в аккордеоне убраны; оставлено для API tutor */
export function getExtraHint(
  _characterId: string | null | undefined,
  _topic?: string
): string | null {
  return null;
}
