"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import RankProgress from "@/components/RankProgress";
import LevelGridModal from "@/components/LevelGridModal";
import { useProgress } from "@/components/ProgressProvider";
import {
  getRankLabel,
  getRankBounds,
  getRankForLevel,
  getRankLevelCount,
  TOTAL_LEVELS,
} from "@/lib/levels";
import type { Rank } from "@/lib/levels/types";
import { rankZones } from "@/lib/roomHotspots";
import { getArtifactById } from "@/data/story/artifacts";
import { getSkinsForCharacter } from "@/data/characterSkins";

const RANKS: Rank[] = ["beginner", "intermediate", "advanced"];

const RANK_CARD_STYLE: Record<Rank, string> = {
  beginner: "border-emerald-500/40 bg-emerald-900/20",
  intermediate: "border-orange-500/40 bg-orange-900/20",
  advanced: "border-red-500/40 bg-red-900/20",
};

function RankPageContent() {
  const { progress, currentLevel, storyState, setSelectedSkin } = useProgress();
  const searchParams = useSearchParams();
  const zoneParam = searchParams.get("zone") as Rank | null;
  const [gridRank, setGridRank] = useState<Rank | null>(zoneParam);

  const activeRank = getRankForLevel(currentLevel);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-zinc-900 to-zinc-950 px-4 py-8 text-white">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex items-center justify-between">
            <Link
              href="/"
              className="text-sm text-zinc-400 hover:text-white"
            >
              ← Главная
            </Link>
            <Link
              href="/theory"
              className="text-sm text-lab-sky hover:text-sky-300"
            >
              📘 Глоссарий
            </Link>
          </div>

          <h1 className="mb-2 text-3xl font-bold">Прогресс по рангам</h1>
          <p className="mb-6 text-zinc-400">
            Пройдено уровней: {progress.completedLevels.length}/{TOTAL_LEVELS}
          </p>

          <RankProgress levelNumber={currentLevel} rank={activeRank} />

          {storyState.artifacts.length > 0 && (
            <div className="mt-6 rounded-2xl border border-zinc-700 bg-zinc-900/60 p-4">
              <h2 className="mb-3 text-lg font-semibold">Артефакты</h2>
              <div className="flex flex-wrap gap-2">
                {storyState.artifacts.map((id) => {
                  const art = getArtifactById(id);
                  return (
                    <span
                      key={id}
                      className="rounded-lg border border-zinc-600 bg-zinc-800/80 px-3 py-2 text-sm"
                      title={art?.description}
                    >
                      {art?.icon} {art?.name ?? id}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {storyState.selectedCharacterId && storyState.unlockedSkins.length > 1 && (
            <div className="mt-6 rounded-2xl border border-zinc-700 bg-zinc-900/60 p-4">
              <h2 className="mb-3 text-lg font-semibold">Скины героя</h2>
              <div className="flex flex-wrap gap-2">
                {getSkinsForCharacter(storyState.selectedCharacterId)
                  .filter((s) => storyState.unlockedSkins.includes(s.id))
                  .map((skin) => (
                    <button
                      key={skin.id}
                      type="button"
                      onClick={() => setSelectedSkin(skin.id)}
                      className={`rounded-lg border px-3 py-2 text-sm ${
                        storyState.selectedSkinId === skin.id
                          ? "border-lab-sky bg-lab-sky/20"
                          : "border-zinc-600 hover:border-zinc-400"
                      }`}
                    >
                      {skin.name}
                    </button>
                  ))}
              </div>
            </div>
          )}

          <Link
            href={`/game/${currentLevel}`}
            className="mt-6 block rounded-xl bg-lab-sky py-4 text-center text-lg font-semibold hover:bg-sky-500"
          >
            Продолжить · Уровень {currentLevel}
          </Link>

          <div className="mt-8 grid gap-4">
            {RANKS.map((rank) => {
              const bounds = getRankBounds(rank);
              const rankTotal = getRankLevelCount(rank);
              const done = progress.completedLevels.filter(
                (id) => id >= bounds.start && id <= bounds.end
              ).length;
              const pct = Math.round((done / rankTotal) * 100);
              const zone = rankZones.find((z) => z.rank === rank);

              return (
                <motion.button
                  key={rank}
                  type="button"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`w-full rounded-2xl border p-5 text-left transition hover:scale-[1.01] ${RANK_CARD_STYLE[rank]}`}
                  onClick={() => setGridRank(rank)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold">
                        {getRankLabel(rank)} ранг
                      </h2>
                      <p className="text-sm text-zinc-400">
                        Уровни {bounds.start}–{bounds.end} · 5 блоков по 10
                      </p>
                    </div>
                    <span className="text-2xl font-bold text-lab-sky">
                      {done}/{rankTotal}
                    </span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-800/80">
                    <div
                      className="h-full bg-lab-sky/80 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  {zone && (
                    <p className="mt-2 text-xs text-zinc-500">
                      Зона: {zone.label} на карте лаборатории
                    </p>
                  )}
                </motion.button>
              );
            })}
          </div>

          <Link
            href="/overworld"
            className="mt-6 block text-center text-sm text-zinc-400 hover:text-white"
          >
            Открыть лабораторию (overworld)
          </Link>
        </div>
      </div>

      {gridRank && (
        <LevelGridModal rank={gridRank} onClose={() => setGridRank(null)} />
      )}
    </>
  );
}

export default function RankPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-zinc-900 text-white">
          Загрузка…
        </div>
      }
    >
      <RankPageContent />
    </Suspense>
  );
}
