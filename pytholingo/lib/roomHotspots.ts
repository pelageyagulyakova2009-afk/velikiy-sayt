import type { Rank } from "@/lib/levels/types";

export interface RankZone {
  rank: Rank;
  label: string;
  rangeLabel: string;
  levelStart: number;
  levelEnd: number;
  left: string;
  top: string;
  width: string;
  height: string;
  tint: string;
}

/** Три ранговые зоны на overworld */
export const rankZones: RankZone[] = [
  {
    rank: "beginner",
    label: "Начальный",
    rangeLabel: "1–50",
    levelStart: 1,
    levelEnd: 50,
    left: "3%",
    top: "55%",
    width: "28%",
    height: "38%",
    tint: "border-emerald-400/60 hover:bg-emerald-500/15",
  },
  {
    rank: "intermediate",
    label: "Средний",
    rangeLabel: "51–100",
    levelStart: 51,
    levelEnd: 100,
    left: "36%",
    top: "12%",
    width: "28%",
    height: "38%",
    tint: "border-orange-400/60 hover:bg-orange-500/15",
  },
  {
    rank: "advanced",
    label: "Продвинутый",
    rangeLabel: "101–150",
    levelStart: 101,
    levelEnd: 150,
    left: "69%",
    top: "55%",
    width: "28%",
    height: "38%",
    tint: "border-red-400/60 hover:bg-red-500/15",
  },
];
