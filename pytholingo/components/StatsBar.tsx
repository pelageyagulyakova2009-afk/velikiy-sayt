"use client";

import { Clock, Flame, Zap, Star } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { formatPlayTime } from "@/lib/progress";

export default function StatsBar() {
  const { progress, level } = useProgress();
  const streakHot = progress.streak >= 3;
  const playTime = progress.playTimeSeconds ?? 0;

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 rounded-xl border border-white/20 bg-white/10 px-6 py-3 backdrop-blur-md sm:gap-6">
      <div className="flex items-center gap-2 text-orange-400">
        <Flame
          className={`h-5 w-5 ${streakHot ? "animate-streak-flame" : ""}`}
        />
        <span className="font-bold">{progress.streak}</span>
      </div>
      <div className="flex items-center gap-2 text-lab-amber">
        <Zap className="h-5 w-5" />
        <span className="font-bold">{progress.xp} XP</span>
      </div>
      <div className="flex items-center gap-2 text-lab-sky">
        <Star className="h-5 w-5" />
        <span className="font-bold">Ур. {level}</span>
      </div>
      {playTime > 0 && (
        <div className="flex items-center gap-2 text-emerald-300">
          <Clock className="h-5 w-5" />
          <span className="font-bold">{formatPlayTime(playTime)}</span>
        </div>
      )}
    </div>
  );
}
