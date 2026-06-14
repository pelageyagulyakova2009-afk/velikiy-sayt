"use client";

import Link from "next/link";
import { Star, X } from "lucide-react";
import type { Rank } from "@/lib/levels/types";
import {
  BOSS_LEVELS,
  CHECKPOINT_INTERVAL,
  SAGA_LEVELS,
  getRankBounds,
  getRankLabel,
  getRankLevelCount,
} from "@/lib/levels";
import { isLevelUnlocked, isLevelCompleted } from "@/lib/progress";
import { useProgress } from "@/components/ProgressProvider";

interface LevelGridModalProps {
  rank: Rank;
  onClose: () => void;
}

const RANK_ACCENT: Record<Rank, string> = {
  beginner: "text-emerald-400",
  intermediate: "text-orange-400",
  advanced: "text-red-400",
};

const RANK_PROGRESS: Record<Rank, string> = {
  beginner: "bg-emerald-500",
  intermediate: "bg-orange-500",
  advanced: "bg-red-500",
};

function isCheckpoint(id: number): boolean {
  return id % CHECKPOINT_INTERVAL === 0;
}

function isSaga(id: number): boolean {
  return (SAGA_LEVELS as readonly number[]).includes(id);
}

function isBoss(id: number): boolean {
  return (BOSS_LEVELS as readonly number[]).includes(id);
}

export default function LevelGridModal({ rank, onClose }: LevelGridModalProps) {
  const { progress } = useProgress();
  const { start, end } = getRankBounds(rank);
  const totalInRank = getRankLevelCount(rank);
  const levels = Array.from({ length: totalInRank }, (_, i) => start + i);
  const done = levels.filter((id) => isLevelCompleted(id)).length;
  const percent = Math.round((done / totalInRank) * 100);

  const blocks = Array.from(
    { length: totalInRank / CHECKPOINT_INTERVAL },
    (_, i) => {
      const blockStart = start + i * CHECKPOINT_INTERVAL;
      return levels.filter(
        (id) => id >= blockStart && id < blockStart + CHECKPOINT_INTERVAL
      );
    }
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="max-h-[88vh] w-full max-w-md overflow-y-auto rounded-2xl border border-zinc-700 bg-zinc-900 p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold text-white">
              {getRankLabel(rank)} ранг
            </h2>
            <p className="text-sm text-zinc-400">
              Уровни {start}–{end} · {done}/{totalInRank} пройдено
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-800">
              <div
                className={`h-full transition-all ${RANK_PROGRESS[rank]}`}
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Закрыть">
            <X className="h-5 w-5 text-zinc-400 hover:text-white" />
          </button>
        </div>

        <div className="mb-3 flex flex-wrap gap-3 text-[10px] text-zinc-500">
          <span className="flex items-center gap-1">
            <span className="inline-block h-2.5 w-2.5 rounded bg-lab-emerald/40" />
            пройден
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block h-2.5 w-2.5 rounded ring-1 ring-amber-400/60" />
            мини-тест
          </span>
          <span className="flex items-center gap-1">
            <Star className="h-2.5 w-2.5 text-purple-400" />
            сага
          </span>
        </div>

        <div className="space-y-4">
          {blocks.map((blockLevels, blockIdx) => {
            const blockStart = blockLevels[0];
            const blockEnd = blockLevels[blockLevels.length - 1];
            return (
              <div key={blockStart}>
                <p
                  className={`mb-1.5 text-[10px] font-semibold uppercase tracking-wide ${RANK_ACCENT[rank]}`}
                >
                  Блок {blockIdx + 1} · ур. {blockStart}–{blockEnd}
                </p>
                <div className="grid grid-cols-10 gap-1.5">
                  {blockLevels.map((id) => {
                    const doneLevel = isLevelCompleted(id);
                    const open = isLevelUnlocked(id, progress);
                    const checkpoint = isCheckpoint(id);
                    const saga = isSaga(id);
                    const boss = isBoss(id);

                    return (
                      <Link
                        key={id}
                        href={open ? `/game/${id}` : "#"}
                        onClick={(e) => {
                          if (!open) e.preventDefault();
                          else onClose();
                        }}
                        title={
                          saga
                            ? `Сюжетная сага · ур. ${id}`
                            : checkpoint
                              ? `Мини-тест · ур. ${id}`
                              : `Уровень ${id}`
                        }
                        className={`relative flex h-9 items-center justify-center rounded-md text-[10px] font-semibold transition sm:text-[11px] ${
                          doneLevel
                            ? "bg-lab-emerald/30 text-lab-emerald"
                            : open
                              ? "bg-lab-sky/20 text-lab-sky hover:bg-lab-sky/40"
                              : "bg-zinc-800 text-zinc-600"
                        } ${checkpoint && !saga ? "ring-1 ring-amber-400/50" : ""} ${
                          saga ? "ring-2 ring-purple-400/70" : ""
                        } ${boss ? "bg-red-950/40" : ""}`}
                      >
                        {saga ? (
                          <Star className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 text-purple-300" />
                        ) : null}
                        {id}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
