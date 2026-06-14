"use client";

import { motion } from "framer-motion";
import type { Rank } from "@/lib/levels/types";
import {
  getRankLabel,
  getLevelInRank,
  getRankLevelCount,
  TOTAL_LEVELS,
} from "@/lib/levels";

interface RankProgressProps {
  levelNumber: number;
  rank: Rank;
  compact?: boolean;
}

const RANK_COLORS: Record<Rank, string> = {
  beginner: "bg-emerald-500",
  intermediate: "bg-orange-500",
  advanced: "bg-red-500",
};

const RANK_BG: Record<Rank, string> = {
  beginner: "bg-emerald-900/40",
  intermediate: "bg-orange-900/40",
  advanced: "bg-red-900/40",
};

export default function RankProgress({
  levelNumber,
  rank,
  compact = false,
}: RankProgressProps) {
  const inRank = getLevelInRank(levelNumber);
  const rankTotal = getRankLevelCount(rank);
  const percent = Math.min(100, (inRank / rankTotal) * 100);
  const label = getRankLabel(rank);

  if (compact) {
    return (
      <p className="text-sm text-lab-sky">
        Уровень {levelNumber}/{TOTAL_LEVELS} · {label} ранг
      </p>
    );
  }

  return (
    <motion.div
      key={rank}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border border-zinc-700 p-3 ${RANK_BG[rank]}`}
    >
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-semibold text-zinc-100">{label} ранг</span>
        <span className="text-zinc-400">
          {inRank}/{rankTotal} в ранге · ур. {levelNumber}/{TOTAL_LEVELS}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
        <motion.div
          className={`h-full ${RANK_COLORS[rank]}`}
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}
