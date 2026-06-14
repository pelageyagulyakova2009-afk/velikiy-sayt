"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import PyDialogue from "@/components/PyDialogue";
import LabStatusHUD from "@/components/LabStatusHUD";
import CrisisTimer from "@/components/CrisisTimer";
import CrisisMeter from "@/components/CrisisMeter";
import RankProgress from "@/components/RankProgress";
import HelperModal from "@/components/HelperModal";
import type { ComponentProps } from "react";
import type { StoryHelper, TensionFactor } from "@/levels";
import type { Rank } from "@/lib/levels/types";
import { useProgress } from "@/components/ProgressProvider";

interface GameLevelLayoutProps {
  levelNumber: number;
  levelTitle: string;
  xpReward: number;
  backgroundSrc: string;
  backgroundClassName?: string;
  tensionFactor?: TensionFactor;
  helper?: StoryHelper;
  rank?: Rank;
  theory?: string;
  showCrisisTimer?: boolean;
  timerSeconds?: number;
  onTimerExpire?: () => void;
  scene?: React.ReactNode;
  dialogue: ComponentProps<typeof PyDialogue>;
  editor: React.ReactNode;
  onExplainSimpler?: () => void;
  theoryExtra?: string | null;
  explainLoading?: boolean;
  tutorAvailable?: boolean | null;
}

const TENSION_BG: Record<TensionFactor, string> = {
  none: "",
  warning: "after:absolute after:inset-0 after:bg-orange-900/20 after:pointer-events-none",
  danger: "after:absolute after:inset-0 after:bg-red-900/35 after:pointer-events-none",
  explosion: "after:absolute after:inset-0 after:bg-red-600/25 after:pointer-events-none",
};

const RANK_TINT: Record<Rank, string> = {
  beginner: "",
  intermediate: "brightness-90 saturate-90",
  advanced: "hue-rotate-[330deg] saturate-150 brightness-75",
};

export default function GameLevelLayout({
  levelNumber,
  levelTitle,
  xpReward,
  backgroundSrc,
  backgroundClassName = "object-right blur-md",
  tensionFactor = "none",
  helper = "professor",
  rank = "beginner",
  theory = "",
  showCrisisTimer = false,
  timerSeconds = 180,
  onTimerExpire,
  scene,
  dialogue,
  editor,
  onExplainSimpler,
  theoryExtra,
  explainLoading,
  tutorAvailable,
}: GameLevelLayoutProps) {
  const { explosionActive } = useProgress();
  const [helpOpen, setHelpOpen] = useState(false);

  const shake =
    tensionFactor === "explosion" || explosionActive ? "animate-screen-shake" : "";
  const showCrisis = rank !== "beginner";

  return (
    <main
      className={`flex h-screen bg-lab-zinc dark ${shake} ${
        explosionActive ? "animate-flash-red" : ""
      }`}
    >
      <div className={`relative flex-grow ${TENSION_BG[tensionFactor]}`}>
        <Image
          src={backgroundSrc}
          alt="Фон лаборатории"
          fill
          sizes="100vw"
          className={`object-cover ${backgroundClassName} ${RANK_TINT[rank]} ${
            tensionFactor === "danger" ? "hue-rotate-[330deg] saturate-150" : ""
          }`}
          priority
        />


        {explosionActive && (
          <div className="pointer-events-none absolute inset-0 z-30 bg-red-500/30 mix-blend-overlay" />
        )}
        {explosionActive && (
          <div className="pointer-events-none absolute inset-0 z-30 animate-smoke-fade bg-gradient-to-t from-zinc-900/60 to-transparent" />
        )}

        <div className="absolute left-4 top-4 z-20 flex gap-2">
          <Link
            href="/rank"
            className="rounded-lg bg-zinc-900/80 px-3 py-2 text-sm font-semibold text-white backdrop-blur hover:bg-zinc-800"
          >
            ← Ранги
          </Link>
        </div>

        <LabStatusHUD currentLevel={levelNumber} />
        {showCrisis && <CrisisMeter />}
        {showCrisisTimer && (
          <CrisisTimer
            initialSeconds={timerSeconds}
            onExpire={onTimerExpire}
          />
        )}

        {scene}
        <PyDialogue key={dialogue.stepIndex} helper={helper} {...dialogue} />
      </div>

      <ScrollArea className="game-panel w-2/5 border-l border-zinc-700">
        <aside className="flex flex-col space-y-4 p-6">
          <RankProgress levelNumber={levelNumber} rank={rank} />

          <div className="rounded-xl border border-zinc-700 bg-zinc-800/50 p-4">
            <p className="text-sm text-lab-sky">+{xpReward} XP</p>
            <h1 className="text-2xl font-bold text-zinc-100">{levelTitle}</h1>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-500">Редактор кода</span>
            {theory && (
              <button
                type="button"
                onClick={() => setHelpOpen(true)}
                className="rounded-lg bg-lab-sky/20 px-3 py-1.5 text-sm font-semibold text-lab-sky hover:bg-lab-sky/30"
              >
                📘 Справка
              </button>
            )}
          </div>

          {editor}
        </aside>
      </ScrollArea>

      {theory && (
        <HelperModal
          open={helpOpen}
          onClose={() => setHelpOpen(false)}
          theory={theory}
          title={levelTitle}
          onExplainSimpler={onExplainSimpler}
          theoryExtra={theoryExtra}
          explainLoading={explainLoading}
          tutorAvailable={tutorAvailable}
        />
      )}
    </main>
  );
}
