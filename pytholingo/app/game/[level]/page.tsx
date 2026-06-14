"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, notFound, useRouter } from "next/navigation";
import CodeEditorSection from "@/components/CodeEditorSection";
import GameLevelLayout from "@/components/GameLevelLayout";
import CutsceneManager from "@/components/CutsceneManager";
import FinaleModal from "@/components/FinaleModal";
import EditorTutorial from "@/components/EditorTutorial";
import PlayTimeTracker from "@/components/PlayTimeTracker";
import Terminal from "@/components/Terminal";
import { useGameLevel } from "@/hooks/useGameLevel";
import { formatExecuteOutput, type ExecuteResult } from "@/lib/runPython";
import { useProgress } from "@/components/ProgressProvider";
import { getCheckpointIntro } from "@/data/checkpointStories";
import { getTotalLevels } from "@/lib/levels";
import { isLevelUnlocked } from "@/lib/progress";
import {
  getTimerBonusSeconds,
} from "@/lib/characterBonuses";
import { usePelageyaTutor } from "@/hooks/usePelageyaTutor";
import { getLevelBackgroundSrc } from "@/lib/levelBackground";
import PelageyaTutor from "@/components/PelageyaTutor";

export default function GameLevelPage() {
  const router = useRouter();
  const params = useParams();
  const levelNumber = Number(params.level);
  const isValid =
    Number.isFinite(levelNumber) &&
    levelNumber >= 1 &&
    levelNumber <= getTotalLevels();

  const game = useGameLevel(isValid ? levelNumber : 1);
  const {
    setCutscenePlaying,
    syncProfessorForLevel,
    drainIntegrity,
    progress,
    storyState,
    isStorageReady,
  } = useProgress();

  const [showTutorial, setShowTutorial] = useState(false);
  const [hadFailure, setHadFailure] = useState(false);
  const initRef = useRef<number | null>(null);

  const lastOutputStr =
    game.output && Object.keys(game.output).length > 0
      ? formatExecuteOutput(game.output as ExecuteResult)
      : "";

  const tutor = usePelageyaTutor({
    levelId: levelNumber,
    userCode: game.code,
    lastOutput: lastOutputStr || game.failureMessage,
    checkpointIndex: game.checkpointIndex,
    characterId: storyState.selectedCharacterId,
    staticHint: game.hint,
    instantHint: game.zoyaInstantHintReady,
  });

  useEffect(() => {
    if (game.failureMessage) setHadFailure(true);
  }, [game.failureMessage]);

  useEffect(() => {
    setHadFailure(false);
  }, [levelNumber]);

  useEffect(() => {
    if (!isStorageReady || !isValid) return;
    if (!storyState.characterSelectComplete) {
      router.replace("/character-select");
      return;
    }
    if (levelNumber === 100) {
      if (storyState.infiltrationPhase === "select") {
        router.replace("/hacker-select");
        return;
      }
      if (
        storyState.infiltrationPhase === "active" &&
        storyState.infiltrationProgress < 2
      ) {
        router.replace(`/game/infiltration/${storyState.infiltrationProgress + 1}`);
        return;
      }
    }
    if (!isLevelUnlocked(levelNumber, progress)) {
      router.replace("/rank");
    }
  }, [
    isStorageReady,
    isValid,
    levelNumber,
    storyState.characterSelectComplete,
    storyState.infiltrationPhase,
    storyState.infiltrationProgress,
    progress,
    router,
  ]);

  useEffect(() => {
    if (!isValid) return;
    if (initRef.current === levelNumber) return;
    initRef.current = levelNumber;
    syncProfessorForLevel(levelNumber);

    if (levelNumber === 1 && !progress.editorTutorialSeen) {
      setShowTutorial(true);
    }
  }, [levelNumber, isValid, syncProfessorForLevel, progress.editorTutorialSeen]);

  if (!isValid) {
    notFound();
  }

  if (!isStorageReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-900 text-white">
        Загрузка уровня…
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

  const { level } = game;

  const timerWithBonus = level.timerSeconds
    ? level.timerSeconds +
      getTimerBonusSeconds(storyState.selectedCharacterId)
    : undefined;

  const terminalOutput =
    game.output && Object.keys(game.output).length > 0
      ? formatExecuteOutput(game.output as ExecuteResult)
      : "";

  return (
    <>
      <PlayTimeTracker />
      <CutsceneManager levelNumber={levelNumber} />

      {showTutorial && (
        <EditorTutorial onDismiss={() => setShowTutorial(false)} />
      )}

      {game.showFinale && (
        <FinaleModal
          onSendInterpol={() => {
            game.handleFinaleSubmit();
            setCutscenePlaying(true);
          }}
          onClose={() => game.setShowFinale(false)}
        />
      )}

      <GameLevelLayout
        levelNumber={level.id}
        levelTitle={level.title}
        xpReward={level.xpReward}
        backgroundSrc={getLevelBackgroundSrc(level.id)}
        backgroundClassName="object-cover object-center"
        tensionFactor={level.tensionFactor}
        helper={level.helper}
        rank={level.rank}
        theory={level.theory}
        showCrisisTimer={!!level.timerSeconds}
        timerSeconds={timerWithBonus ?? level.timerSeconds}
        onTimerExpire={() => drainIntegrity(15)}
        onExplainSimpler={tutor.explainTheory}
        theoryExtra={tutor.theoryExtra}
        explainLoading={tutor.loading}
        tutorAvailable={tutor.available}
        scene={
          <div
            id="terminal"
            className="pointer-events-none absolute left-1/2 top-1/3 z-10 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-md"
          >
            <Terminal input={terminalOutput} status={game.runStatus} />
          </div>
        }
        dialogue={{
          text: game.levelDone
            ? "Отлично! Код верный — задание выполнено. Жми «Продолжить»!"
            : game.dialogueText,
          stepIndex: game.levelDone ? 2 : 0,
          stepType: game.levelDone ? "complete" : "narration",
          helper: level.helper,
          continueHref: game.nextRoute,
          continueLabel:
            level.id === 150 ? "Завершить миссию" : "Продолжить",
          onContinue: game.handleContinue,
          reactionMessage: game.levelDone ? "" : game.reactionMessage,
        }}
        editor={
          <>
            {level.isCheckpoint && (
              <div className="rounded-xl border border-amber-500/40 bg-amber-950/50 p-4">
                <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-lab-amber">
                  Мини-тест
                </h2>
                <p className="text-sm leading-relaxed text-amber-100">
                  {getCheckpointIntro(levelNumber)}
                </p>
                <p className="mt-2 text-xs text-amber-400/90">
                  Задание {game.checkpointIndex + 1} из{" "}
                  {game.totalCheckpointTasks}
                </p>
              </div>
            )}
            <div className="rounded-xl border border-zinc-600 bg-zinc-800/80 p-4">
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-lab-sky">
                Задание
              </h2>
              <p className="text-sm leading-relaxed text-zinc-200">
                {game.activeTask?.task ?? level.task}
              </p>
            </div>
            <CodeEditorSection
              code={game.code}
              onCodeChange={game.setCode}
              onRunCode={game.runCode}
              isEditorLoading={false}
              isDisabled={game.levelDone}
              failureMessage={game.failureMessage}
              currentStep={{
                text: game.activeTask?.task ?? level.task,
                expectedOutput: {
                  output: game.activeTask?.expectedOutput,
                },
              }}
              isRunning={game.isRunning}
            />
            <PelageyaTutor
              messages={tutor.messages}
              loading={tutor.loading}
              available={tutor.available}
              remaining={tutor.remaining}
              showPrompt={hadFailure}
              onAskHint={tutor.askHint}
              onAskQuestion={tutor.askQuestion}
            />
            {game.levelDone && (
              <button
                type="button"
                onClick={() => game.handleContinue()}
                className="w-full rounded-xl bg-lab-emerald py-4 text-lg font-bold text-white shadow-lg hover:bg-emerald-400"
              >
                {level.id === 150 ? "Завершить миссию →" : "Продолжить →"}
              </button>
            )}
          </>
        }
      />
    </>
  );
}
