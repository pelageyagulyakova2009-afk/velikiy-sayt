"use client";

import Link from "next/link";
import type { RankZone } from "@/lib/roomHotspots";
import { getRankLevelCount } from "@/lib/levels";
import { isLevelUnlocked } from "@/lib/progress";
import { useProgress } from "@/components/ProgressProvider";

interface RankZoneHotspotProps {
  zone: RankZone;
}

export default function RankZoneHotspot({ zone }: RankZoneHotspotProps) {
  const { progress } = useProgress();
  const unlocked = isLevelUnlocked(zone.levelStart, progress);
  const zoneTotal = getRankLevelCount(zone.rank);
  const completedInZone = progress.completedLevels.filter(
    (id) => id >= zone.levelStart && id <= zone.levelEnd
  ).length;
  const pct = Math.round((completedInZone / zoneTotal) * 100);

  return (
    <Link
      href={unlocked ? `/rank?zone=${zone.rank}` : "#"}
      className={`absolute flex flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all ${zone.tint} ${
        unlocked
          ? "cursor-pointer opacity-90"
          : "cursor-not-allowed opacity-40 grayscale"
      }`}
      style={{
        left: zone.left,
        top: zone.top,
        width: zone.width,
        height: zone.height,
      }}
      onClick={(e) => {
        if (!unlocked) e.preventDefault();
      }}
    >
      <span className="rounded-lg bg-zinc-900/80 px-2 py-1 text-xs font-bold text-white">
        {zone.label}
      </span>
      <span className="mt-1 text-[10px] text-zinc-300">
        Ур. {zone.rangeLabel}
      </span>
      <span className="mt-1 text-[10px] text-lab-sky">
        {completedInZone}/{zoneTotal} · {pct}%
      </span>
      {!unlocked && (
        <span className="mt-1 text-[10px] text-zinc-500">🔒</span>
      )}
    </Link>
  );
}
