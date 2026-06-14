"use client";

import { useState } from "react";
import Image from "next/image";
import { CHARACTER_AVATARS } from "@/lib/characters";
import type { TutorMessage } from "@/hooks/usePelageyaTutor";

interface PelageyaTutorProps {
  messages: TutorMessage[];
  loading: boolean;
  available: boolean | null;
  remaining: number | null;
  showPrompt?: boolean;
  onAskHint: () => void;
  onAskQuestion?: (question: string) => void;
}

export default function PelageyaTutor({
  messages,
  loading,
  available,
  remaining,
  showPrompt = false,
  onAskHint,
  onAskQuestion,
}: PelageyaTutorProps) {
  const [question, setQuestion] = useState("");
  const aiOnline = available === true;
  const aiOffline = available === false;

  return (
    <div className="rounded-xl border border-lab-sky/30 bg-zinc-900/80 p-4">
      <div className="mb-3 flex items-center gap-3">
        <Image
          src={CHARACTER_AVATARS.pelageechka.src}
          alt="Пелагея"
          width={40}
          height={40}
          className="rounded-full border-2 border-lab-sky/50"
        />
        <div>
          <p className="text-sm font-semibold text-lab-sky">Пелагея · ИИ-помощник</p>
          <p className="text-xs text-zinc-500">
            {aiOnline && remaining !== null
              ? `ИИ онлайн · осталось вопросов: ${remaining}`
              : aiOffline
                ? "ИИ не подключён — нажми кнопку, Пелагея даст подсказку"
                : "Спроси, если непонятно"}
          </p>
        </div>
      </div>

      {showPrompt && messages.length === 0 && !loading && (
        <p className="mb-3 text-sm text-zinc-400">
          Похоже, застрял? Пелагея подскажет направление — без готового ответа.
        </p>
      )}

      {messages.length > 0 && (
        <ul className="mb-3 max-h-56 space-y-2 overflow-y-auto text-sm">
          {messages.map((m, i) => (
            <li
              key={i}
              className={
                m.role === "user"
                  ? "text-right text-zinc-400"
                  : "rounded-lg bg-zinc-800 p-2 text-zinc-200"
              }
            >
              {m.text}
            </li>
          ))}
        </ul>
      )}

      {loading && (
        <p className="mb-2 text-sm text-lab-sky animate-pulse">Пелагея думает…</p>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={loading}
          onClick={onAskHint}
          className="rounded-lg bg-lab-sky/20 px-3 py-2 text-sm font-semibold text-lab-sky hover:bg-lab-sky/30 disabled:opacity-50"
        >
          Пелагея, помоги!
        </button>
      </div>

      {onAskQuestion && (
        <form
          className="mt-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const q = question.trim();
            if (!q || loading) return;
            onAskQuestion(q);
            setQuestion("");
          }}
        >
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Спросить Пелагею…"
            className="min-w-0 flex-1 rounded-lg border border-zinc-600 bg-zinc-800 px-3 py-2 text-sm text-zinc-100"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="rounded-lg bg-zinc-700 px-3 py-2 text-sm text-white disabled:opacity-50"
          >
            →
          </button>
        </form>
      )}
    </div>
  );
}
