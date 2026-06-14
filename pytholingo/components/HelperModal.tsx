"use client";

import { useEffect } from "react";
import Markdown from "react-markdown";

interface HelperModalProps {
  open: boolean;
  onClose: () => void;
  theory: string;
  title: string;
  onExplainSimpler?: () => void;
  theoryExtra?: string | null;
  explainLoading?: boolean;
  tutorAvailable?: boolean | null;
}

export default function HelperModal({
  open,
  onClose,
  theory,
  title,
  onExplainSimpler,
  theoryExtra,
  explainLoading = false,
  tutorAvailable,
}: HelperModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="relative max-h-[85vh] max-w-2xl overflow-y-auto rounded-2xl border border-lab-sky/40 bg-zinc-900 p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="helper-title"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 rounded-lg px-2 py-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          aria-label="Закрыть"
        >
          ✕
        </button>

        <h2
          id="helper-title"
          className="mb-4 text-xl font-bold text-lab-sky"
        >
          📘 Справка: {title}
        </h2>

        <div className="prose prose-invert prose-sm max-w-none prose-headings:text-lab-sky prose-strong:text-zinc-100 prose-pre:bg-zinc-800 prose-pre:text-emerald-300 prose-code:text-emerald-300">
          <Markdown>{theory}</Markdown>
        </div>

        {onExplainSimpler && (
          <div className="mt-6 border-t border-zinc-700 pt-4">
            <button
              type="button"
              onClick={onExplainSimpler}
              disabled={explainLoading}
              className="rounded-lg bg-lab-sky/20 px-4 py-2 text-sm font-semibold text-lab-sky hover:bg-lab-sky/30 disabled:opacity-50"
            >
              {explainLoading ? "Пелагея объясняет…" : "Объясни проще (Пелагея)"}
            </button>
            {theoryExtra && (
              <div className="mt-4 rounded-xl border border-lab-sky/20 bg-zinc-800/80 p-4">
                <p className="mb-2 text-xs font-semibold uppercase text-lab-sky">
                  Дополнение от Пелагеи
                </p>
                <p className="text-sm leading-relaxed text-zinc-200 whitespace-pre-wrap">
                  {theoryExtra}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
