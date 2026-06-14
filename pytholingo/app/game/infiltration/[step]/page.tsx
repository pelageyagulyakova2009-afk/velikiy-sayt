"use client";

import { useEffect, useRef } from "react";
import { useParams, notFound, useRouter } from "next/navigation";
import CodeEditorSection from "@/components/CodeEditorSection";
import GameLevelLayout from "@/components/GameLevelLayout";
import PlayTimeTracker from "@/components/PlayTimeTracker";
import Terminal from "@/components/Terminal";
import { useInfiltrationLevel } from "@/hooks/useInfiltrationLevel";
import { formatExecuteOutput, type ExecuteResult } from "@/lib/runPython";
import { useProgress } from "@/components/ProgressProvider";
import { INFILTRATION_STEPS } from "@/lib/infiltrationLevels";
import { getLevelBackgroundSrc } from "@/lib/levelBackground";

export default function InfiltrationLevelPage() {
  const router = useRouter();
  const params = useParams();
  const step = Number(params.step);
  const isValid = Number.isFinite(step) && step >= 1 && step <= INFILTRATION_STEPS;

  const game = useInfiltrationLevel(isValid ? step : 1);
  const { storyState, isStorageReady } = useProgress();
  const initRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isStorageReady || !isValid) return;
    if (storyState.infiltrationPhase === "none" || storyState.infiltrationPhase === "select") {
      router.replace("/hacker-select");
      return;
    }
    if (storyState.infiltrationPhase === "done") {
      router.replace("/game/100");
    }
  }, [isStorageReady, isValid, storyState.infiltrationPhase, router]);

  useEffect(() => {
    if (!isValid) return;
    if (initRef.current === step) return;
    initRef.current = step;
  }, [step, isValid]);

  if (!isValid) notFound();

  if (!isStorageReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-900 text-white">
        Загрузка…
      </div>
    );
  }

  if (!game.level) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-900 text-white">
        {game.error}
      </div>
    );
  }

  const terminalOutput =
    game.output && Object.keys(game.output).length > 0
      ? formatExecuteOutput(game.output as ExecuteResult)
      : "";

  return (
    <>
      <PlayTimeTracker />
      <GameLevelLayout
        levelNumber={100}
        levelTitle={game.level.title}
        xpReward={game.level.xpReward}
        backgroundSrc={getLevelBackgroundSrc(100)}
        backgroundClassName="object-cover object-center grayscale"
        tensionFactor="danger"
        helper="none"
        rank="intermediate"
        theory={game.level.theory}
        scene={
          <div className="pointer-events-none absolute left-1/2 top-1/3 z-10 -translate-x-1/2 -translate-y-1/2">
            <Terminal input={terminalOutput} status={game.runStatus} />
          </div>
        }
        dialogue={{
          text: game.levelDone
            ? "Cover intact. Следующий узел проникновения!"
            : game.dialogueText,
          stepIndex: game.levelDone ? 2 : 0,
          stepType: game.levelDone ? "complete" : "narration",
          helper: "none",
          continueHref: game.nextRoute,
          continueLabel:
            step === INFILTRATION_STEPS ? "Вернуться к герою →" : "Дальше →",
          onContinue: () => {
            game.handleContinue();
            router.push(game.nextRoute);
          },
          reactionMessage: game.levelDone ? "" : game.reactionMessage,
        }}
        editor={
          <>
            <div className="rounded-xl border border-red-500/40 bg-red-950/40 p-4">
              <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-red-300">
                Проникновение {step}/{INFILTRATION_STEPS}
              </h2>
              <p className="text-sm text-red-100">
                Хакер: {storyState.selectedHackerId ?? "—"} · Cover blown:{" "}
                {game.coverBlown}/3
              </p>
            </div>
            <div className="rounded-xl border border-zinc-600 bg-zinc-800/80 p-4">
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-lab-sky">
                Задание
              </h2>
              <p className="text-sm leading-relaxed text-zinc-200">{game.level.task}</p>
            </div>
            <CodeEditorSection
              code={game.code}
              onCodeChange={game.setCode}
              onRunCode={game.runCode}
              isEditorLoading={false}
              isDisabled={game.levelDone}
              failureMessage={game.failureMessage}
              currentStep={{
                text: game.level.task,
                expectedOutput: { output: game.level.expectedOutput },
              }}
              isRunning={game.isRunning}
            />
            {game.levelDone && (
              <button
                type="button"
                onClick={() => {
                  game.handleContinue();
                  router.push(game.nextRoute);
                }}
                className="w-full rounded-xl bg-red-700 py-4 text-lg font-bold text-white hover:bg-red-600"
              >
                {step === INFILTRATION_STEPS
                  ? "Вернуться к герою →"
                  : "Следующее проникновение →"}
              </button>
            )}
          </>
        }
      />
    </>
  );
}
