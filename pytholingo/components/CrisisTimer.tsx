"use client";

import { useEffect, useState } from "react";
import { AlertTriangle } from "lucide-react";

interface CrisisTimerProps {
  initialSeconds?: number;
  onExpire?: () => void;
}

/** Таймер напряжения (уровень 7 — 3 минуты) */
export default function CrisisTimer({
  initialSeconds = 180,
  onExpire,
}: CrisisTimerProps) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    setSeconds(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          onExpire?.();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [onExpire]);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const urgent = seconds < 60;

  return (
    <div
      className={`absolute right-4 top-14 z-20 flex items-center gap-2 rounded-xl border px-4 py-2 backdrop-blur ${
        urgent
          ? "animate-pulse border-red-500/70 bg-red-900/80 text-red-200"
          : "border-orange-500/50 bg-orange-900/60 text-orange-200"
      }`}
    >
      <AlertTriangle className="h-5 w-5" />
      <span className="font-mono text-sm font-bold">
        До перегрева: {mins}:{secs.toString().padStart(2, "0")}
      </span>
    </div>
  );
}
