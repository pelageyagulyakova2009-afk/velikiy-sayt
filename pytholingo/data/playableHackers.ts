import type { HackerId } from "@/data/story/hackers";
import { HACKER_ROSTER } from "@/data/story/hackers";

export interface PlayableHacker {
  id: HackerId;
  name: string;
  codename: string;
  role: string;
  bio: string;
  bonusDescription: string;
  avatar: string;
  border: string;
  accentColor: string;
  stats: { stealth: number; sabotage: number; speed: number; chaos: number };
}

const INFILTRATION_BONUSES: Record<HackerId, string> = {
  veil: "+1 попытка на каждую задачу проникновения",
  cipher: "Скрытые подсказки в starter-коде",
  glitch: "Случайный «баг» иногда помогает",
  null: "Первая ошибка не повышает cover blown",
};

const INFILTRATION_STATS: Record<HackerId, PlayableHacker["stats"]> = {
  veil: { stealth: 9, sabotage: 7, speed: 6, chaos: 4 },
  cipher: { stealth: 7, sabotage: 9, speed: 5, chaos: 5 },
  glitch: { stealth: 5, sabotage: 8, speed: 7, chaos: 10 },
  null: { stealth: 10, sabotage: 10, speed: 8, chaos: 9 },
};

export const PLAYABLE_HACKERS: PlayableHacker[] = (
  Object.keys(HACKER_ROSTER) as HackerId[]
).map((id) => {
  const h = HACKER_ROSTER[id];
  return {
    id,
    name: h.name,
    codename: h.codename,
    role: h.role,
    bio: h.bio,
    bonusDescription: INFILTRATION_BONUSES[id],
    avatar: h.avatar,
    border: h.border,
    accentColor: h.accentColor,
    stats: INFILTRATION_STATS[id],
  };
});

export function getPlayableHacker(id: string | null | undefined): PlayableHacker | undefined {
  return PLAYABLE_HACKERS.find((h) => h.id === id);
}
