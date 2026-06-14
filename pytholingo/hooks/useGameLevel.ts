"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  getLevelById,
  getTotalLevels,
  type GameLevel,
} from "@/lib/levels";
import type { CheckpointTask } from "@/lib/levels/types";
import { useProgress } from "@/components/ProgressProvider";
import { executePython } from "@/lib/runPython";
import { validateGameLevel } from "@/lib/validateStep";
import { getRandomErrorReaction } from "@/lib/storyReactions";
import { playSuccessDing } from "@/lib/sounds";
import {
  getAutoCheckIntervalMs,
  isZoyaCharacter,
  resolveCharacterId,
} from "@/lib/characterBonuses";
import { applyBranchToLevel } from "@/lib/storyBranch";

type RunStatus = "idle" | "success" | "error";

interface ActiveTask {
  task: string;
  starterCode: string;
  expectedOutput: string;
  expectedVariables?: Record<string, unknown>;
  hint: string;
}

function getActiveTask(level: GameLevel, checkpointIndex: number): ActiveTask {
  if (level.isCheckpoint && level.checkpointTasks?.length) {
    const ct = level.checkpointTasks[checkpointIndex] as CheckpointTask;
    return {
      task: ct.task,
      starterCode: ct.starterCode,
      expectedOutput: ct.expectedOutput,
      expectedVariables: ct.expectedVariables,
      hint: ct.hint,
    };
  }
  return {
    task: level.task,
    starterCode: level.starterCode,
    expectedOutput: level.expectedOutput,
    expectedVariables: level.expectedVariables,
    hint: level.hint,
  };
}

export function useGameLevel(levelNumber: number) {
  const baseLevel = getLevelById(levelNumber) ?? null;

  const { completeLevelAndRefresh, drainIntegrity, progress, storyState } =
    useProgress();

  const level = useMemo(() => {
    if (!baseLevel) return null;
    return applyBranchToLevel(baseLevel, storyState.storyBranch);
  }, [baseLevel, storyState.storyBranch]);

  const [checkpointIndex, setCheckpointIndex] = useState(0);
  const [code, setCode] = useState("");
  const [output, setOutput] = useState<Record<string, unknown>>({});
  const [levelDone, setLevelDone] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [runStatus, setRunStatus] = useState<RunStatus>("idle");
  const [failureMessage, setFailureMessage] = useState("");
  const [reactionMessage, setReactionMessage] = useState("");
  const [showFinale, setShowFinale] = useState(false);
  const [failureCount, setFailureCount] = useState(0);
  const autoCheckRef = useRef(false);
  const velFreeRetryUsedRef = useRef(false);

  const charId = storyState.selectedCharacterId;
  const isVel = resolveCharacterId(charId) === "vel";

  const activeTask = level ? getActiveTask(level, checkpointIndex) : null;
  const totalCheckpointTasks = level?.checkpointTasks?.length ?? 1;

  useEffect(() => {
    velFreeRetryUsedRef.current = false;
    setFailureCount(0);
    if (level) {
      const task = getActiveTask(level, 0);
      setCode(task.starterCode);
      setCheckpointIndex(0);
      setLevelDone(false);
      setRunStatus("idle");
      setFailureMessage("");
      setReactionMessage("");
    }
  }, [level, levelNumber]);

  useEffect(() => {
    if (level && checkpointIndex > 0) {
      const task = getActiveTask(level, checkpointIndex);
      setCode(task.starterCode);
      setRunStatus("idle");
      setFailureMessage("");
    }
  }, [checkpointIndex, level]);

  const applyFailureDrain = useCallback(
    (amount: number) => {
      const freeRetry = isVel && !velFreeRetryUsedRef.current;
      if (freeRetry) {
        velFreeRetryUsedRef.current = true;
        return;
      }
      drainIntegrity(amount, false);
      setFailureCount((c) => c + 1);
    },
    [drainIntegrity, isVel]
  );

  const runCode = useCallback(
    async (silent = false) => {
      if (!level || !activeTask) return false;
      if (!silent) {
        setIsRunning(true);
        setFailureMessage("");
        setReactionMessage("");
        setRunStatus("idle");
      }

      try {
        const result = await executePython(code);
        if (!silent) setOutput(result);

        if (result.error) {
          if (!silent) {
            setRunStatus("error");
            setReactionMessage(getRandomErrorReaction(levelNumber));
            setFailureMessage("Ошибка в коде. Попробуй ещё раз!");
            applyFailureDrain(5);
          }
          return false;
        }

        const ok = validateGameLevel(
          activeTask.expectedOutput,
          activeTask.expectedVariables,
          result
        );

        if (ok) {
          if (!silent) {
            setRunStatus("success");
            playSuccessDing();
          }

          if (level.isCheckpoint && checkpointIndex < totalCheckpointTasks - 1) {
            setTimeout(() => {
              setCheckpointIndex((i) => i + 1);
              setRunStatus("idle");
            }, silent ? 0 : 1500);
            return false;
          }

          if (!silent) {
            setTimeout(() => {
              setLevelDone(true);
              setRunStatus("success");
            }, 1200);
          } else {
            setLevelDone(true);
          }
          return true;
        }

        if (!silent) {
          setRunStatus("error");
          setReactionMessage(getRandomErrorReaction(levelNumber));
          setFailureMessage("Результат не совпадает. Загляни в справку!");
          applyFailureDrain(3);
        }
        return false;
      } catch {
        if (!silent) {
          setOutput({ output: "Не удалось выполнить код.", error: true });
          setRunStatus("error");
          setReactionMessage(getRandomErrorReaction(levelNumber));
        }
        return false;
      } finally {
        if (!silent) setIsRunning(false);
      }
    },
    [
      level,
      activeTask,
      code,
      levelNumber,
      applyFailureDrain,
      checkpointIndex,
      totalCheckpointTasks,
    ]
  );

  const autoCheckMs = getAutoCheckIntervalMs(storyState.selectedCharacterId);

  useEffect(() => {
    if (!progress.autoCheckEnabled || !level || levelDone) return;

    const interval = setInterval(() => {
      if (!autoCheckRef.current && !isRunning) {
        autoCheckRef.current = true;
        runCode(true).finally(() => {
          autoCheckRef.current = false;
        });
      }
    }, autoCheckMs);

    return () => clearInterval(interval);
  }, [
    progress.autoCheckEnabled,
    level,
    levelDone,
    isRunning,
    runCode,
    autoCheckMs,
  ]);

  const handleContinue = useCallback(() => {
    if (!level) return;
    if (levelNumber === 150) {
      setShowFinale(true);
      return;
    }
    completeLevelAndRefresh(level.id, level.xpReward, level.title);
  }, [completeLevelAndRefresh, level, levelNumber]);

  const handleFinaleSubmit = useCallback(() => {
    if (!level) return;
    completeLevelAndRefresh(level.id, level.xpReward, level.title);
    setShowFinale(false);
  }, [completeLevelAndRefresh, level]);

  const nextRoute =
    levelNumber < getTotalLevels()
      ? `/game/${levelNumber + 1}`
      : "/rank";

  const storyDialogue =
    level?.storyDialogue ?? level?.storyIntro ?? "Данил Евгеньевич: «Задание справа — вперёд, стажёр!»";

  const dialogueText = reactionMessage || storyDialogue;

  return {
    level,
    gameLevel: level,
    error: level ? null : "Уровень не найден",
    code,
    setCode,
    output,
    levelDone,
    isRunning,
    runStatus,
    failureMessage,
    reactionMessage,
    failureCount,
    zoyaInstantHintReady:
      isZoyaCharacter(charId) && failureCount >= 2,
    runCode: () => runCode(false),
    handleContinue,
    handleFinaleSubmit,
    showFinale,
    setShowFinale,
    nextRoute,
    dialogueText,
    storyDialogue,
    activeTask,
    checkpointIndex,
    totalCheckpointTasks,
    hint: activeTask?.hint ?? level?.hint ?? "",
  };
}
