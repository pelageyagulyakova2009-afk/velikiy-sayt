"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Cookies from "js-cookie";
import StatsBar from "@/components/StatsBar";
import { AnimatePresence } from "framer-motion";
import PrologueSequence from "@/components/PrologueSequence";
import { useProgress } from "@/components/ProgressProvider";
import { formatPlayTime, formatUnlockRemaining } from "@/lib/progress";
import { TOTAL_LEVELS } from "@/lib/levels";

export default function Home() {
  const router = useRouter();
  const {
    progress,
    storyState,
    markPrologueComplete,
    setCutscenePlaying,
    resetGame,
    hasActiveSave,
    isUnlockAllActive,
    unlockAllRemainingSeconds,
    grantUnlockAllLevels,
    startNewGamePlus,
  } = useProgress();
  const continueLevel = progress.currentLevel;
  const [showPrologue, setShowPrologue] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const canContinue = storyState.characterSelectComplete;

  useEffect(() => {
    if (!Cookies.get("userId")) {
      Cookies.set("userId", crypto.randomUUID(), { expires: 365 });
    }
  }, []);

  const beginNewGame = () => {
    resetGame();
    setShowPrologue(true);
    setCutscenePlaying(true);
  };

  const startGame = () => {
    if (hasActiveSave()) {
      setShowResetConfirm(true);
      return;
    }
    beginNewGame();
  };

  const confirmNewGame = () => {
    setShowResetConfirm(false);
    beginNewGame();
  };

  const onPrologueComplete = () => {
    markPrologueComplete();
    setShowPrologue(false);
    setCutscenePlaying(false);
    router.push("/character-select");
  };

  const continueGame = () => {
    if (!storyState.characterSelectComplete) {
      router.push("/character-select");
      return;
    }
    router.push(`/game/${continueLevel}`);
  };

  const unlockAllRanks = () => {
    grantUnlockAllLevels(15);
    if (!storyState.prologueComplete) {
      markPrologueComplete();
    }
    router.push("/character-select");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-sky-900 via-emerald-800 to-green-900 px-4">
      <AnimatePresence>
        {showPrologue && (
          <PrologueSequence onComplete={onPrologueComplete} />
        )}
      </AnimatePresence>

      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-zinc-600 bg-zinc-900 p-6 shadow-2xl">
            <h2 className="mb-2 text-xl font-bold text-white">
              Начать заново?
            </h2>
            <p className="mb-6 text-zinc-400">
              Весь прогресс, персонаж и сюжет будут сброшены. Вы начнёте с
              пролога и выбора героя.
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-zinc-600 bg-transparent text-zinc-300 hover:bg-zinc-800"
                onClick={() => setShowResetConfirm(false)}
              >
                Отмена
              </Button>
              <Button
                className="flex-1 bg-red-600 font-semibold hover:bg-red-500"
                onClick={confirmNewGame}
              >
                Начать заново
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-2xl rounded-2xl border border-white/20 bg-white/10 px-12 py-10 shadow-2xl backdrop-blur-md">
        <div className="mb-6 text-center">
          <h1 className="mb-2 text-5xl font-bold text-white">Pytholingo</h1>
          <p className="text-lg text-sky-100">
            Взломай хакеров — учи Python и спаси лабораторию
          </p>
        </div>

        <div className="mb-8 flex flex-col items-center gap-3">
          <StatsBar />
          {canContinue && (
            <p className="text-sm text-sky-200/90">
              Прогресс: {progress.completedLevels.length}/{TOTAL_LEVELS} уровней
            </p>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <Button
            className="w-full rounded-xl border border-red-400/60 bg-red-600 py-6 text-lg font-semibold text-white shadow-xl hover:bg-red-500"
            onClick={startGame}
          >
            Начать игру
          </Button>

          {canContinue && (
            <Button
              className="w-full rounded-xl border border-lab-emerald bg-lab-emerald py-6 text-lg font-semibold text-white shadow-xl hover:bg-emerald-400"
              onClick={continueGame}
            >
              Продолжить: Уровень {continueLevel}
            </Button>
          )}

          <Button
            className="w-full rounded-xl border border-lab-sky bg-lab-sky py-6 text-lg font-semibold text-white shadow-xl hover:bg-sky-400"
            onClick={() => router.push("/rank")}
          >
            Прогресс по рангам
          </Button>

          <Button
            className="w-full rounded-xl border border-zinc-600 bg-zinc-800/80 py-6 text-lg font-semibold text-white hover:bg-zinc-700"
            onClick={() => router.push("/overworld")}
          >
            Комната лаборатории
          </Button>

          {storyState.storyComplete && (
            <Button
              className="w-full rounded-xl border border-violet-400/60 bg-violet-700 py-5 text-base font-semibold text-white shadow-xl hover:bg-violet-600"
              onClick={() => {
                startNewGamePlus();
                router.push("/game/1");
              }}
            >
              {storyState.newGamePlus ? "New Game+ · продолжить" : "New Game+ · сложнее с начала"}
            </Button>
          )}

          {!isUnlockAllActive ? (
            <Button
              className="w-full rounded-xl border border-amber-400/60 bg-amber-600/90 py-5 text-base font-semibold text-white shadow-xl hover:bg-amber-500"
              onClick={unlockAllRanks}
            >
              Открыть все ранги на 15 минут
            </Button>
          ) : (
            <div className="rounded-xl border border-amber-400/50 bg-amber-950/40 px-4 py-4 text-center">
              <p className="text-sm font-semibold text-amber-200">
                Все {TOTAL_LEVELS} уровней открыты
              </p>
              <p className="mt-1 text-xs text-amber-400/90">
                Осталось: {formatUnlockRemaining(unlockAllRemainingSeconds)}
              </p>
            </div>
          )}
        </div>

        {(progress.playTimeSeconds ?? 0) > 0 && (
          <p className="mt-4 text-center text-sm text-zinc-400">
            Время в игре: {formatPlayTime(progress.playTimeSeconds ?? 0)}
          </p>
        )}

        <p className="mt-6 text-center text-xs text-zinc-500">
          Сюжет: команда против NullReference · 150 уровней
        </p>
      </div>
    </div>
  );
}
