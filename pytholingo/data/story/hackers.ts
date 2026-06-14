import type { CutsceneSpeaker } from "@/data/cutscenes";
import type { SpeakerMeta } from "@/lib/cutsceneSpeaker";

export type HackerId = "veil" | "cipher" | "glitch" | "null";

export interface HackerProfile {
  id: HackerId;
  speaker: CutsceneSpeaker;
  name: string;
  codename: string;
  role: string;
  bio: string;
  avatar: string;
  border: string;
  accentColor: string;
  firstAppearanceLevel: number;
  captureEvent?: string;
}

export const HACKER_ROSTER: Record<HackerId, HackerProfile> = {
  veil: {
    id: "veil",
    speaker: "hacker_veil",
    name: "Вуаль",
    codename: "Veil",
    role: "Саботаж логов",
    bio: "Стирает следы атак. Бывшая стажёрка лаборатории.",
    avatar: "/game/hackers/veil.png",
    border: "border-rose-600",
    accentColor: "#e11d48",
    firstAppearanceLevel: 20,
    captureEvent: "Захватила терминал мониторинга на ур. 20",
  },
  cipher: {
    id: "cipher",
    speaker: "hacker_cipher",
    name: "Шифр",
    codename: "Cipher",
    role: "Шифрование узлов",
    bio: "Подменяет ответы в тестах. Любит XOR и base64.",
    avatar: "/game/hackers/cipher.png",
    border: "border-sky-400",
    accentColor: "#38bdf8",
    firstAppearanceLevel: 40,
    captureEvent: "Подменил результаты кризиса на ур. 40",
  },
  glitch: {
    id: "glitch",
    speaker: "hacker_glitch",
    name: "Глитч",
    codename: "Glitch",
    role: "Баги в коде",
    bio: "Живой сбой в сети. Ошибка Стража, которую нельзя отладить.",
    avatar: "/game/hackers/glitch.png",
    border: "border-emerald-400",
    accentColor: "#34d399",
    firstAppearanceLevel: 60,
    captureEvent: "Показал ложный «успех» на ур. 60",
  },
  null: {
    id: "null",
    speaker: "hacker_null",
    name: "Нуль",
    codename: "Null",
    role: "Лидер NullReference",
    bio: "Лидер NullReference. Пустота в коде — его корона.",
    avatar: "/game/hackers/null.png",
    border: "border-slate-300",
    accentColor: "#cbd5e1",
    firstAppearanceLevel: 100,
    captureEvent: "Ведёт штурм серверной на ур. 100",
  },
};

/** Спектр — только сюжетные катсены (ур. 80), не играбельный */
export const HACKER_SPECTRUM = {
  speaker: "hacker_spectrum" as CutsceneSpeaker,
  name: "Спектр",
  codename: "Spectrum",
  role: "Подмена экранов",
  bio: "Меняет то, что видишь на мониторе. Доверяй коду, не глазам.",
  avatar: "/game/hackers/spectrum.png",
  border: "border-fuchsia-500",
  accentColor: "#d946ef",
  firstAppearanceLevel: 80,
};

export const HACKER_NULL = {
  speaker: "hacker_null" as CutsceneSpeaker,
  name: "Нуль",
  codename: "Null",
  role: "Лидер NullReference",
  avatar: "/game/hackers/null.png",
  border: "border-zinc-300",
  accentColor: "#cbd5e1",
};

export const PLAYABLE_HACKER_IDS: HackerId[] = ["veil", "cipher", "glitch", "null"];

export function getHackerById(id: string | null | undefined): HackerProfile | undefined {
  if (!id || !(id in HACKER_ROSTER)) return undefined;
  return HACKER_ROSTER[id as HackerId];
}

export function getHackerForLevel(level: number): HackerProfile | undefined {
  return Object.values(HACKER_ROSTER).find((h) => h.firstAppearanceLevel === level);
}

export function getHackerSpeakerMeta(speaker: CutsceneSpeaker): SpeakerMeta | null {
  if (speaker === "hacker") {
    return {
      name: "NullReference",
      avatar: "/game/hacker-avatar.png",
      border: "border-red-600",
      enterFrom: 40,
      shake: true,
    };
  }
  if (speaker === "hacker_null") {
    const nullProfile = HACKER_ROSTER.null;
    return {
      name: `${nullProfile.name} · NullReference`,
      avatar: nullProfile.avatar,
      border: nullProfile.border,
      enterFrom: 40,
      shake: true,
      grayscale: true,
    };
  }
  if (speaker === "hacker_spectrum") {
    return {
      name: `${HACKER_SPECTRUM.name} · хакер`,
      avatar: HACKER_SPECTRUM.avatar,
      border: HACKER_SPECTRUM.border,
      enterFrom: 40,
      shake: true,
      grayscale: true,
    };
  }
  const profile = Object.values(HACKER_ROSTER).find((h) => h.speaker === speaker);
  if (!profile) return null;
  return {
    name: `${profile.name} · хакер`,
    avatar: profile.avatar,
    border: profile.border,
    enterFrom: 40,
    shake: true,
    grayscale: speaker === "hacker_veil",
  };
}
