"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useProgress } from "@/components/ProgressProvider";
import { CHARACTER_AVATARS, getPlayerAvatar } from "@/lib/characters";
import { formatUnlockRemaining } from "@/lib/progress";
import { getTotalLevels } from "@/lib/levels";

interface LabStatusHUDProps {
  currentLevel: number;
}

export default function LabStatusHUD({ currentLevel }: LabStatusHUDProps) {
  const {
    storyState,
    explosionActive,
    isUnlockAllActive,
    unlockAllRemainingSeconds,
  } = useProgress();
  const [showExplosionBadge, setShowExplosionBadge] = useState(false);
  const assistant = CHARACTER_AVATARS.pelageechka;
  const player = getPlayerAvatar(storyState.selectedCharacterId);

  useEffect(() => {
    if (!explosionActive) return;
    setShowExplosionBadge(true);
    const t = setTimeout(() => setShowExplosionBadge(false), 3000);
    return () => clearTimeout(t);
  }, [explosionActive]);

  return (
    <div className="absolute left-4 top-14 z-20 flex flex-col gap-2">
      {storyState.selectedCharacterId && (
        <div className="flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900/90 px-3 py-2 backdrop-blur">
          <div
            className={`relative h-9 w-9 overflow-hidden rounded-full border-2 ${player.border}`}
          >
            <Image
              src={player.src}
              alt={player.name}
              fill
              sizes="36px"
              className="pixel-avatar object-cover"
            />
          </div>
          <div>
            <p className="text-[10px] text-zinc-500">Твой герой</p>
            <p className="text-xs font-semibold text-white">{player.name}</p>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900/90 px-3 py-2 backdrop-blur">
        <div className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-pink-400">
          <Image
            src={assistant.src}
            alt={assistant.name}
            fill
            sizes="36px"
            className="pixel-avatar object-cover"
          />
        </div>
        <div>
          <p className="text-[10px] text-zinc-500">Помощник</p>
          <p className="text-xs font-semibold text-white">{assistant.name}</p>
        </div>
      </div>

      <div className="rounded-lg border border-zinc-700/60 bg-zinc-900/80 px-2 py-1 text-center text-[10px] text-zinc-400">
        Уровень {currentLevel}/{getTotalLevels()} · {storyState.systemIntegrity}% целостность
      </div>

      {isUnlockAllActive && (
        <div className="rounded-lg border border-amber-500/50 bg-amber-950/80 px-2 py-1 text-center text-[10px] font-semibold text-amber-200">
          Все уровни · {formatUnlockRemaining(unlockAllRemainingSeconds)}
        </div>
      )}

      {showExplosionBadge && (
        <div className="animate-pulse rounded-lg border border-red-500 bg-red-900/90 px-3 py-2 text-center text-sm font-bold text-red-200">
          ВЗРЫВ! ⚠️
        </div>
      )}
    </div>
  );
}
