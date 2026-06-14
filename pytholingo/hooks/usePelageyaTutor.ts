"use client";

import { useCallback, useEffect, useState } from "react";
import { answerOfflineQuestion } from "@/lib/ai/offlineAnswers";
import type { TutorMode } from "@/lib/ai/providers/types";

export interface TutorMessage {
  role: "pelageya" | "user";
  text: string;
}

interface UsePelageyaTutorOptions {
  levelId: number;
  userCode: string;
  lastOutput?: string;
  checkpointIndex?: number;
  characterId?: string | null;
  staticHint?: string;
  enabled?: boolean;
  /** Зоя: усиленный намёк без ожидания после 2 ошибок */
  instantHint?: boolean;
}

export function usePelageyaTutor({
  levelId,
  userCode,
  lastOutput,
  checkpointIndex = 0,
  characterId,
  staticHint = "",
  enabled = true,
  instantHint = false,
}: UsePelageyaTutorOptions) {
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [hintLevel, setHintLevel] = useState(1);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [theoryExtra, setTheoryExtra] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    fetch("/api/tutor")
      .then((r) => r.json())
      .then((d: { available?: boolean }) => setAvailable(!!d.available))
      .catch(() => setAvailable(false));
  }, [enabled, levelId]);

  const ask = useCallback(
    async (
      mode: TutorMode,
      userQuestion?: string
    ): Promise<string | null> => {
      if (!enabled) return null;
      setLoading(true);
      try {
        const res = await fetch("/api/tutor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode,
            levelId,
            userCode,
            lastOutput,
            userQuestion,
            hintLevel: mode === "hint" ? hintLevel : 1,
            checkpointIndex,
            characterId,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error ?? "Ошибка");
        }

        const message = data.message as string;
        if (typeof data.remaining === "number") {
          setRemaining(data.remaining);
        }
        if (mode === "hint") {
          setHintLevel((h) => Math.min(3, h + 1));
        }
        if (mode === "explain_theory") {
          setTheoryExtra(message);
        } else {
          setMessages((prev) => [
            ...prev,
            ...(userQuestion
              ? [{ role: "user" as const, text: userQuestion }]
              : []),
            { role: "pelageya", text: message },
          ]);
        }
        return message;
      } catch {
        const fallback =
          (mode === "ask" && userQuestion?.trim()
            ? answerOfflineQuestion(userQuestion)
            : null) ||
          staticHint.trim() ||
          "Попробуй ещё раз. Открой «Справку» или блок «Подсказки» выше.";
        setMessages((prev) => [
          ...prev,
          ...(userQuestion
            ? [{ role: "user" as const, text: userQuestion }]
            : []),
          { role: "pelageya", text: fallback },
        ]);
        return fallback;
      } finally {
        setLoading(false);
      }
    },
    [
      enabled,
      levelId,
      userCode,
      lastOutput,
      hintLevel,
      checkpointIndex,
      characterId,
      staticHint,
    ]
  );

  const askHint = useCallback(() => ask("hint"), [ask]);
  const explainTheory = useCallback(() => ask("explain_theory"), [ask]);
  const askQuestion = useCallback(
    (q: string) => ask("ask", q),
    [ask]
  );

  const reset = useCallback(() => {
    setMessages([]);
    setHintLevel(1);
    setTheoryExtra(null);
  }, []);

  useEffect(() => {
    reset();
  }, [levelId, reset]);

  useEffect(() => {
    if (!instantHint || !enabled || loading) return;
    if (messages.some((m) => m.role === "pelageya" && m.text === staticHint)) {
      return;
    }
    if (staticHint.trim()) {
      setMessages([{ role: "pelageya", text: `💡 ${staticHint}` }]);
    }
  }, [instantHint, enabled, staticHint, loading, messages]);

  return {
    messages,
    loading,
    hintLevel,
    remaining,
    available,
    theoryExtra,
    askHint,
    explainTheory,
    askQuestion,
    reset,
  };
}
