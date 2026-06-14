"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/components/ProgressProvider";

export default function VictoryModal() {
  const { victory, dismissVictory, progress, level } = useProgress();

  return (
    <AnimatePresence>
      {victory && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={dismissVictory}
        >
          <motion.div
            className="w-full max-w-md rounded-2xl border border-lab-emerald/40 bg-zinc-900 p-8 text-center shadow-2xl"
            initial={{ scale: 0.8, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15, type: "spring" }}
              className="mb-4 text-5xl"
            >
              🎉
            </motion.div>

            <h2 className="mb-2 text-2xl font-bold text-white">
              Уровень пройден!
            </h2>
            <p className="mb-6 text-zinc-400">{victory.lessonTitle}</p>

            <motion.div
              className="mb-6 flex justify-center gap-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex flex-col items-center gap-1">
                <Zap className="h-6 w-6 text-lab-amber" />
                <span className="text-lg font-bold text-lab-amber">
                  +{victory.xpEarned} XP
                </span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Flame className="h-6 w-6 text-orange-400" />
                <span className="text-lg font-bold text-orange-400">
                  {progress.streak} дн.
                </span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Star className="h-6 w-6 text-lab-sky" />
                <span className="text-lg font-bold text-lab-sky">
                  Ур. {level}
                </span>
              </div>
            </motion.div>

            {victory.leveledUp && (
              <motion.p
                className="mb-4 rounded-lg bg-lab-amber/20 px-4 py-2 text-sm font-semibold text-lab-amber"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Новый уровень — {victory.newLevel}! 🚀
              </motion.p>
            )}

            <div className="flex flex-col gap-3">
              {victory.nextLessonRoute && (
                <Link href={victory.nextLessonRoute} onClick={dismissVictory}>
                  <Button className="w-full bg-lab-sky py-5 text-lg font-semibold hover:bg-sky-500">
                    Следующий урок
                    {victory.nextLessonTitle
                      ? `: ${victory.nextLessonTitle}`
                      : ""}
                  </Button>
                </Link>
              )}
              <Link href="/rank" onClick={dismissVictory}>
                <Button
                  variant="outline"
                  className="w-full border-zinc-600 py-5 text-lg"
                >
                  К рангам
                </Button>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
