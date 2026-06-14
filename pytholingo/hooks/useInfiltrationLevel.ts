"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { executePython } from "@/lib/runPython";
import { validateGameLevel } from "@/lib/validateStep";
import { getRandomErrorReaction } from "@/lib/storyReactions";
import { playSuccessDing } from "@/lib/sounds";
import {
  buildInfiltrationGameLevel,
  getInfiltrationRoute,
  INFILTRATION_STEPS,
} from "@/lib/infiltrationLevels";
import { useProgress } from "@/components/ProgressProvider";

type RunStatus = "idle" | "success" | "error";

export function useInfiltrationLevel(step: number) {
  const { storyState, advanceInfiltration, blowCover } = useProgress();
  const level = buildInfiltrationGameLevel(step, storyState.selectedHackerId);

  const [code, setCode] = useState("");
  const [output, setOutput] = useState<Record<string, unknown>>({});
  const [levelDone, setLevelDone] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [runStatus, setRunStatus] = useState<RunStatus>("idle");
  const [failureMessage, setFailureMessage] = useState("");
  const [reactionMessage, setReactionMessage] = useState("");
  const nullFreeRetryUsedRef = useRef(false);

  useEffect(() => {
    if (level) {
      setCode(level.starterCode);
      setLevelDone(false);
      setRunStatus("idle");
      setFailureMessage("");
      setReactionMessage("");
      nullFreeRetryUsedRef.current = false;
    }
  }, [level, step]);

  const applyCoverBlown = useCallback(() => {
    if (
      storyState.selectedHackerId === "null" &&
      !nullFreeRetryUsedRef.current
    ) {
      nullFreeRetryUsedRef.current = true;
      return;
    }
    blowCover(1);
  }, [blowCover, storyState.selectedHackerId]);

  const runCode = useCallback(async () => {
    if (!level) return false;
    setIsRunning(true);
    setFailureMessage("");
    setReactionMessage("");
    setRunStatus("idle");

    try {
      const result = await executePython(code);
      setOutput(result);

      if (result.error) {
        setRunStatus("error");
        setReactionMessage(getRandomErrorReaction(10000 + step));
        setFailureMessage("Ошибка в коде. Cover blown!");
        applyCoverBlown();
        return false;
      }

      const ok = validateGameLevel(level.expectedOutput, undefined, result);
      if (ok) {
        setRunStatus("success");
        playSuccessDing();
        setTimeout(() => setLevelDone(true), 900);
        return true;
      }

      setRunStatus("error");
      setReactionMessage(getRandomErrorReaction(10000 + step));
      setFailureMessage("Лог не подменён. NullReference заметил!");
      applyCoverBlown();
      return false;
    } catch {
      setOutput({ output: "Не удалось выполнить код.", error: true });
      setRunStatus("error");
      return false;
    } finally {
      setIsRunning(false);
    }
  }, [level, code, step, applyCoverBlown]);

  const handleContinue = useCallback(() => {
    advanceInfiltration();
  }, [advanceInfiltration]);

  const nextRoute =
    step < INFILTRATION_STEPS
      ? getInfiltrationRoute(step + 1)
      : "/game/100";

  return {
    level,
    error: level ? null : "Задание проникновения не найдено",
    code,
    setCode,
    output,
    levelDone,
    isRunning,
    runStatus,
    failureMessage,
    reactionMessage,
    runCode,
    handleContinue,
    nextRoute,
    dialogueText:
      reactionMessage ||
      level?.storyDialogue ||
      "NullReference: «Кто там в сети?»",
    hint: level?.hint ?? "",
    coverBlown: storyState.coverBlown,
    hackerId: storyState.selectedHackerId,
  };
}
