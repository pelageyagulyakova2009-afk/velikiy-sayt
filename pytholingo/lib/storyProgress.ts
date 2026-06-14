/** Состояние сюжетной арки (localStorage) */

import type { CharacterId } from "@/data/playableCharacters";
import {
  isValidCharacterId,
  normalizeCharacterId,
} from "@/data/playableCharacters";
import {
  computeUnlockedSkins,
  getDefaultSkinId,
} from "@/data/characterSkins";
import { getStartingIntegrityBonus } from "@/lib/characterBonuses";
import type { HackerId } from "@/data/story/hackers";

export type ProfessorStatus = "free" | "locked" | "deleted";
export type StoryBranch = "monitoring" | "archive" | null;
export type InfiltrationPhase = "none" | "select" | "active" | "done";

export interface StoryState {
  version: number;
  introCutsceneSeen: boolean;
  prologueComplete: boolean;
  characterSelectComplete: boolean;
  selectedCharacterId: CharacterId | null;
  selectedSkinId: string | null;
  unlockedSkins: string[];
  seenCutscenes: string[];
  rewardedBeats: string[];
  artifacts: string[];
  storyBranch: StoryBranch;
  newGamePlus: boolean;
  systemIntegrity: number;
  professorStatus: ProfessorStatus;
  storyComplete: boolean;
  pendingRankCutscene: string | null;
  pendingCutscene: string | null;
  pendingCutsceneQueue: string[];
  infiltrationPhase: InfiltrationPhase;
  selectedHackerId: HackerId | null;
  infiltrationProgress: number;
  coverBlown: number;
}

const STORY_KEY = "pytholingo_story";
export const CURRENT_STORY_VERSION = 6;

export const DEFAULT_STORY: StoryState = {
  version: CURRENT_STORY_VERSION,
  introCutsceneSeen: false,
  prologueComplete: false,
  characterSelectComplete: false,
  selectedCharacterId: null,
  selectedSkinId: null,
  unlockedSkins: [],
  seenCutscenes: [],
  rewardedBeats: [],
  artifacts: [],
  storyBranch: null,
  newGamePlus: false,
  systemIntegrity: 100,
  professorStatus: "free",
  storyComplete: false,
  pendingRankCutscene: null,
  pendingCutscene: null,
  pendingCutsceneQueue: [],
  infiltrationPhase: "none",
  selectedHackerId: null,
  infiltrationProgress: 0,
  coverBlown: 0,
};

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function normalizeStory(state: Partial<StoryState>): StoryState {
  const merged = { ...DEFAULT_STORY, ...state };
  const pendingCutscene =
    merged.pendingCutscene ?? merged.pendingRankCutscene ?? null;
  const queue = merged.pendingCutsceneQueue ?? [];
  const characterId = normalizeCharacterId(merged.selectedCharacterId);

  const base: StoryState = {
    ...merged,
    version: CURRENT_STORY_VERSION,
    pendingCutscene,
    pendingRankCutscene: pendingCutscene,
    pendingCutsceneQueue: queue,
    prologueComplete:
      merged.prologueComplete ?? merged.introCutsceneSeen ?? false,
    characterSelectComplete: merged.characterSelectComplete ?? false,
    selectedCharacterId: characterId,
    selectedSkinId:
      merged.selectedSkinId ??
      (characterId ? getDefaultSkinId(characterId) : null),
    unlockedSkins: merged.unlockedSkins ?? [],
    rewardedBeats: merged.rewardedBeats ?? [],
    artifacts: merged.artifacts ?? [],
    storyBranch: merged.storyBranch ?? null,
    newGamePlus: merged.newGamePlus ?? false,
    infiltrationPhase: merged.infiltrationPhase ?? "none",
    selectedHackerId:
      (merged.selectedHackerId as string) === "spectrum"
        ? "null"
        : merged.selectedHackerId ?? null,
    infiltrationProgress: merged.infiltrationProgress ?? 0,
    coverBlown: merged.coverBlown ?? 0,
  };

  if (characterId && base.unlockedSkins.length === 0) {
    base.unlockedSkins = computeUnlockedSkins(
      characterId,
      0,
      base.storyComplete
    );
  }

  return base;
}

function migrateStoryIfNeeded(raw: Partial<StoryState>): StoryState {
  if (!raw.version || raw.version < 6) {
    const legacyChar = raw.selectedCharacterId as string | null | undefined;
    const migrated: Partial<StoryState> = {
      ...raw,
      version: CURRENT_STORY_VERSION,
      prologueComplete: raw.introCutsceneSeen ?? raw.prologueComplete ?? false,
      characterSelectComplete: raw.characterSelectComplete ?? false,
      selectedCharacterId: normalizeCharacterId(legacyChar ?? null),
      selectedSkinId: raw.selectedSkinId ?? null,
      unlockedSkins: raw.unlockedSkins ?? [],
      rewardedBeats: raw.rewardedBeats ?? [],
      artifacts: raw.artifacts ?? [],
      storyBranch: raw.storyBranch ?? null,
      newGamePlus: raw.newGamePlus ?? false,
      pendingCutscene: raw.pendingRankCutscene ?? raw.pendingCutscene ?? null,
      pendingCutsceneQueue: raw.pendingCutsceneQueue ?? [],
      infiltrationPhase: raw.infiltrationPhase ?? "none",
      selectedHackerId: raw.selectedHackerId ?? null,
      infiltrationProgress: raw.infiltrationProgress ?? 0,
      coverBlown: raw.coverBlown ?? 0,
    };
    if (raw.pendingRankCutscene && !migrated.pendingCutsceneQueue?.length) {
      migrated.pendingCutsceneQueue = [raw.pendingRankCutscene];
    }
    return normalizeStory(migrated);
  }
  return normalizeStory(raw);
}

export function getStoryState(): StoryState {
  if (!isBrowser()) return { ...DEFAULT_STORY };
  try {
    const raw = localStorage.getItem(STORY_KEY);
    if (!raw) return { ...DEFAULT_STORY };
    return migrateStoryIfNeeded(JSON.parse(raw) as Partial<StoryState>);
  } catch {
    return { ...DEFAULT_STORY };
  }
}

export function saveStoryState(state: StoryState): void {
  if (!isBrowser()) return;
  localStorage.setItem(STORY_KEY, JSON.stringify(normalizeStory(state)));
}

export function markCutsceneSeen(cutsceneId: string): StoryState {
  return markCutscenesSeen([cutsceneId]);
}

export function markCutscenesSeen(cutsceneIds: string[]): StoryState {
  const state = getStoryState();
  for (const cutsceneId of cutsceneIds) {
    if (!state.seenCutscenes.includes(cutsceneId)) {
      state.seenCutscenes.push(cutsceneId);
    }
    if (cutsceneId === "intro_hack" || cutsceneId.startsWith("prologue_")) {
      state.introCutsceneSeen = true;
    }
    if (cutsceneId.startsWith("prologue_")) {
      state.prologueComplete = true;
    }
    state.pendingCutsceneQueue = state.pendingCutsceneQueue.filter(
      (id) => id !== cutsceneId
    );
  }
  state.pendingCutscene = state.pendingCutsceneQueue[0] ?? null;
  state.pendingRankCutscene = state.pendingCutscene;
  saveStoryState(state);
  return state;
}

export function markPrologueComplete(): StoryState {
  const state = getStoryState();
  state.prologueComplete = true;
  state.introCutsceneSeen = true;
  state.systemIntegrity = 30;
  saveStoryState(state);
  return state;
}

export function setSelectedCharacter(characterId: CharacterId): StoryState {
  const state = getStoryState();
  state.selectedCharacterId = characterId;
  state.selectedSkinId = getDefaultSkinId(characterId);
  state.unlockedSkins = computeUnlockedSkins(
    characterId,
    0,
    state.storyComplete
  );
  const bonus = getStartingIntegrityBonus(characterId);
  state.systemIntegrity = Math.min(100, 30 + bonus);
  saveStoryState(state);
  return state;
}

export function setSelectedSkin(skinId: string): StoryState {
  const state = getStoryState();
  if (state.unlockedSkins.includes(skinId)) {
    state.selectedSkinId = skinId;
    saveStoryState(state);
  }
  return state;
}

export function completeCharacterIntro(): StoryState {
  const state = getStoryState();
  if (state.selectedCharacterId) {
    const epilogueId = `epilogue_${state.selectedCharacterId}`;
    if (!state.seenCutscenes.includes(epilogueId)) {
      state.seenCutscenes.push(epilogueId);
    }
  }
  state.characterSelectComplete = true;
  saveStoryState(state);
  return state;
}

export function enqueuePendingCutscenes(ids: string[]): StoryState {
  const state = getStoryState();
  const next = [...state.pendingCutsceneQueue];
  for (const id of ids) {
    if (!next.includes(id) && !state.seenCutscenes.includes(id)) {
      next.push(id);
    }
  }
  state.pendingCutsceneQueue = next;
  state.pendingCutscene = next[0] ?? null;
  state.pendingRankCutscene = state.pendingCutscene;
  saveStoryState(state);
  return state;
}

export function setPendingRankCutscene(cutsceneId: string | null): StoryState {
  if (!cutsceneId) {
    const state = getStoryState();
    state.pendingCutscene = null;
    state.pendingRankCutscene = null;
    state.pendingCutsceneQueue = [];
    saveStoryState(state);
    return state;
  }
  return enqueuePendingCutscenes([cutsceneId]);
}

export function setPendingCutscene(cutsceneId: string | null): StoryState {
  return setPendingRankCutscene(cutsceneId);
}

export function applyIntegrityDrop(drop: number): StoryState {
  const state = getStoryState();
  state.systemIntegrity = Math.max(0, state.systemIntegrity - drop);
  saveStoryState(state);
  return state;
}

export function restoreIntegrity(amount: number): StoryState {
  const state = getStoryState();
  state.systemIntegrity = Math.min(100, state.systemIntegrity + amount);
  saveStoryState(state);
  return state;
}

export function setProfessorStatus(status: ProfessorStatus): StoryState {
  const state = getStoryState();
  state.professorStatus = status;
  saveStoryState(state);
  return state;
}

export function markStoryComplete(): StoryState {
  const state = getStoryState();
  state.storyComplete = true;
  state.professorStatus = "free";
  if (state.selectedCharacterId) {
    state.unlockedSkins = computeUnlockedSkins(
      state.selectedCharacterId,
      150,
      true
    );
  }
  saveStoryState(state);
  return state;
}

export function enableNewGamePlus(): StoryState {
  const state = getStoryState();
  state.newGamePlus = true;
  saveStoryState(state);
  return state;
}

export function setStoryBranch(branch: StoryBranch): StoryState {
  const state = getStoryState();
  state.storyBranch = branch;
  saveStoryState(state);
  return state;
}

export function addArtifact(artifactId: string): StoryState {
  const state = getStoryState();
  if (!state.artifacts.includes(artifactId)) {
    state.artifacts.push(artifactId);
    saveStoryState(state);
  }
  return state;
}

export function rewardBeat(beatId: string): StoryState {
  const state = getStoryState();
  if (!state.rewardedBeats.includes(beatId)) {
    state.rewardedBeats.push(beatId);
    saveStoryState(state);
  }
  return state;
}

export function refreshUnlockedSkins(completedLevel: number): StoryState {
  const state = getStoryState();
  if (!state.selectedCharacterId) return state;
  state.unlockedSkins = computeUnlockedSkins(
    state.selectedCharacterId,
    completedLevel,
    state.storyComplete
  );
  saveStoryState(state);
  return state;
}

export function restoreIntegrityOnLevelRestart(): StoryState {
  const state = getStoryState();
  state.systemIntegrity = Math.max(50, state.systemIntegrity);
  saveStoryState(state);
  return state;
}

export function resetStoryState(): StoryState {
  const fresh = { ...DEFAULT_STORY };
  saveStoryState(fresh);
  return fresh;
}

export function beginInfiltrationSelect(): StoryState {
  const state = getStoryState();
  state.infiltrationPhase = "select";
  saveStoryState(state);
  return state;
}

export function setSelectedHacker(hackerId: HackerId): StoryState {
  const state = getStoryState();
  state.selectedHackerId = hackerId;
  state.infiltrationPhase = "active";
  state.infiltrationProgress = 0;
  state.coverBlown = 0;
  saveStoryState(state);
  return state;
}

export function advanceInfiltrationProgress(): StoryState {
  const state = getStoryState();
  state.infiltrationProgress = Math.min(
    2,
    state.infiltrationProgress + 1
  );
  if (state.infiltrationProgress >= 2) {
    state.infiltrationPhase = "done";
  }
  saveStoryState(state);
  return state;
}

export function completeInfiltration(): StoryState {
  const state = getStoryState();
  state.infiltrationPhase = "done";
  state.infiltrationProgress = 2;
  saveStoryState(state);
  return state;
}

export function blowCover(amount = 1): StoryState {
  const state = getStoryState();
  state.coverBlown = Math.min(3, state.coverBlown + amount);
  saveStoryState(state);
  return state;
}

export function isValidStoryCharacter(id: string): id is CharacterId {
  return isValidCharacterId(id);
}
