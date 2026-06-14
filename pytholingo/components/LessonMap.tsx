"use client";

import Link from "next/link";
import { Lock, CheckCircle2, Circle } from "lucide-react";
import type { Lesson } from "@/lib/lessons";
import { getLessonStatus, isLessonUnlocked } from "@/lib/progress";
import { useProgress } from "@/components/ProgressProvider";
import { Button } from "@/components/ui/button";

interface LessonMapProps {
  lessons: Lesson[];
}

export default function LessonMap({ lessons }: LessonMapProps) {
  const { progress } = useProgress();
  const completedCount = progress.completedLessons.length;
  const total = lessons.length;
  const progressPct = total > 0 ? (completedCount / total) * 100 : 0;

  const currentAvailableId = lessons.find(
    (l) => getLessonStatus(l, lessons) === "available"
  )?.id;

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center py-4">
      <div className="mb-8 w-full max-w-md">
        <div className="mb-2 flex justify-between text-sm text-sky-100">
          <span>Прогресс курса</span>
          <span className="font-semibold">
            {completedCount} из {total} уроков
          </span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-zinc-800/80">
          <div
            className="h-full rounded-full bg-gradient-to-r from-lab-sky to-lab-emerald transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <div className="relative flex w-full max-w-md flex-col items-center">
        {lessons.map((lesson, index) => {
          const status = getLessonStatus(lesson, lessons);
          const unlocked = isLessonUnlocked(lesson, lessons);
          const isCurrent = lesson.id === currentAvailableId;
          const isLast = index === lessons.length - 1;

          return (
            <div key={lesson.id} className="flex w-full flex-col items-center">
              <div
                className={`relative z-10 flex w-full items-center gap-4 rounded-2xl border p-4 transition-all ${
                  status === "completed"
                    ? "border-lab-emerald/50 bg-lab-emerald/10 animate-bounce-in"
                    : isCurrent
                      ? "border-lab-sky/60 bg-lab-sky/10 shadow-lg shadow-sky-500/20"
                      : status === "available"
                        ? "border-lab-sky/40 bg-lab-sky/5 hover:bg-lab-sky/15"
                        : "border-zinc-600/50 bg-zinc-800/40 opacity-50"
                }`}
              >
                <div
                  className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${
                    status === "completed"
                      ? "bg-lab-emerald text-white"
                      : isCurrent
                        ? "animate-pulse-ring bg-lab-sky text-white"
                        : status === "available"
                          ? "bg-lab-sky text-white"
                          : "bg-zinc-600 text-zinc-400"
                  }`}
                >
                  {status === "completed" ? (
                    <CheckCircle2 className="h-7 w-7" />
                  ) : status === "locked" ? (
                    <Lock className="h-5 w-5" />
                  ) : (
                    <Circle className="h-6 w-6" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-wide text-zinc-400">
                    {lesson.topic} · +{lesson.xp_reward} XP
                  </p>
                  <h3 className="font-bold text-white">{lesson.title}</h3>
                  <p className="text-sm text-zinc-400">{lesson.description}</p>
                </div>

                {unlocked && status !== "completed" && (
                  <Link href={lesson.route}>
                    <Button
                      size="sm"
                      className={
                        isCurrent
                          ? "bg-lab-sky font-semibold hover:bg-sky-400"
                          : "bg-sky-600 hover:bg-sky-500"
                      }
                    >
                      {isCurrent ? "Продолжить" : "Начать"}
                    </Button>
                  </Link>
                )}
                {status === "completed" && (
                  <Link href={lesson.route}>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-lab-emerald/50"
                    >
                      Повтор
                    </Button>
                  </Link>
                )}
              </div>

              {!isLast && (
                <div className="flex h-10 w-full justify-center">
                  <div
                    className={`w-1 rounded-full ${
                      status === "completed"
                        ? "bg-lab-emerald/60"
                        : "bg-zinc-600"
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
