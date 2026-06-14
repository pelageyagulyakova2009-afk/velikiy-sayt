"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { restoreIntegrityOnLevelRestart } from "@/lib/storyProgress";

export default function CrisisMeter() {
  const { storyState, refreshStory } = useProgress();
  const [showGameOver, setShowGameOver] = useState(false);
  const integrity = storyState.systemIntegrity;

  useEffect(() => {
    setShowGameOver(integrity <= 0);
  }, [integrity]);

  const barColor =
    integrity > 60
      ? "bg-lab-emerald"
      : integrity > 30
        ? "bg-orange-500"
        : "bg-red-500";

  const handleRestart = () => {
    restoreIntegrityOnLevelRestart();
    refreshStory();
    window.location.reload();
  };

  return (
    <>
      <div className="absolute right-4 top-14 z-20 w-44 rounded-xl border border-zinc-700/80 bg-zinc-900/90 px-3 py-2 backdrop-blur">
        <div className="mb-1 flex items-center justify-between text-[10px] font-medium text-zinc-400">
          <span>Целостность системы</span>
          <span className={integrity <= 30 ? "text-red-400" : "text-zinc-300"}>
            {integrity}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
          <div
            className={`h-full transition-all duration-500 ${barColor}`}
            style={{ width: `${integrity}%` }}
          />
        </div>
      </div>

      {showGameOver && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-w-sm rounded-2xl border border-red-500/50 bg-zinc-900 p-6 text-center text-white">
            <AlertTriangle className="mx-auto mb-3 h-12 w-12 text-red-500" />
            <h2 className="mb-2 text-xl font-bold">Система уничтожена</h2>
            <p className="mb-4 text-sm text-zinc-400">
              Целостность упала до 0%. Хакеры почти победили — но уровень можно
              пройти заново.
            </p>
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 rounded-xl bg-lab-sky px-4 py-2 font-semibold hover:bg-sky-400"
            >
              <RotateCcw className="h-4 w-4" />
              Перезапустить уровень
            </button>
          </div>
        </div>
      )}
    </>
  );
}
