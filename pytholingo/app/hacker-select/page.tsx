"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PLAYABLE_HACKERS, getPlayableHacker } from "@/data/playableHackers";
import type { HackerId } from "@/data/story/hackers";
import { getInfiltrationRoute } from "@/lib/infiltrationLevels";
import { useProgress } from "@/components/ProgressProvider";

export default function HackerSelectPage() {
  const router = useRouter();
  const { storyState, setSelectedHacker, isStorageReady } = useProgress();
  const [selected, setSelected] = useState<HackerId | null>(null);

  const preview = useMemo(
    () => (selected ? getPlayableHacker(selected) : null),
    [selected]
  );

  useEffect(() => {
    if (!isStorageReady) return;
    if (!storyState.characterSelectComplete) {
      router.replace("/character-select");
      return;
    }
    if (storyState.infiltrationPhase === "done") {
      router.replace("/game/100");
      return;
    }
    if (
      storyState.infiltrationPhase === "active" &&
      storyState.infiltrationProgress < 2
    ) {
      router.replace(getInfiltrationRoute(storyState.infiltrationProgress + 1));
    }
  }, [
    isStorageReady,
    storyState.characterSelectComplete,
    storyState.infiltrationPhase,
    storyState.infiltrationProgress,
    router,
  ]);

  if (!isStorageReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
        Загрузка…
      </div>
    );
  }

  const confirm = () => {
    if (!selected) return;
    setSelectedHacker(selected);
    router.push(getInfiltrationRoute(1));
  };

  return (
    <div className="comic-character-select min-h-screen bg-zinc-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-500">
            NullReference · режим проникновения
          </p>
          <h1 className="mt-2 text-3xl font-black uppercase md:text-4xl">
            Выбери хакера
          </h1>
          <p className="mt-3 text-sm text-zinc-400">
            Два уровня проникновения · без штрафа целостности героя
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="grid gap-4 sm:grid-cols-2">
            {PLAYABLE_HACKERS.map((hacker) => (
              <motion.button
                key={hacker.id}
                type="button"
                onClick={() => setSelected(hacker.id)}
                whileHover={{ scale: 1.02 }}
                className={`comic-character-card rounded-2xl border-2 bg-zinc-900/90 p-4 text-left ${
                  selected === hacker.id
                    ? `${hacker.border} ring-2 ring-offset-2 ring-offset-zinc-950`
                    : "border-zinc-700 hover:border-zinc-500"
                }`}
              >
                <div className="flex gap-4">
                  <div
                    className={`relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border-2 ${hacker.border}`}
                  >
                    <Image
                      src={hacker.avatar}
                      alt={hacker.name}
                      fill
                      sizes="96px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-xs uppercase text-zinc-500">{hacker.role}</p>
                    <h3 className="text-lg font-bold">{hacker.name}</h3>
                    <p className="text-xs" style={{ color: hacker.accentColor }}>
                      {hacker.codename}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-zinc-300">{hacker.bio}</p>
                <p
                  className="mt-3 rounded-lg px-2 py-1 text-xs"
                  style={{
                    backgroundColor: `${hacker.accentColor}18`,
                    color: hacker.accentColor,
                  }}
                >
                  {hacker.bonusDescription}
                </p>
              </motion.button>
            ))}
          </div>

          <div className="comic-character-card rounded-2xl border-2 border-zinc-700 bg-zinc-900/80 p-5">
            {preview ? (
              <>
                <div
                  className={`relative mx-auto h-32 w-32 overflow-hidden rounded-xl border-2 ${preview.border}`}
                >
                  <Image
                    src={preview.avatar}
                    alt={preview.name}
                    fill
                    sizes="128px"
                    className="object-cover object-top"
                  />
                </div>
                <h2 className="mt-4 text-center text-xl font-bold">{preview.name}</h2>
                <p className="text-center text-xs text-zinc-500">{preview.codename}</p>
                <p className="mt-3 text-sm text-zinc-300">{preview.bio}</p>
                <p className="mt-4 rounded-lg border border-violet-500/30 bg-violet-950/30 p-3 text-sm text-violet-200">
                  {preview.bonusDescription}
                </p>
              </>
            ) : (
              <p className="text-sm text-zinc-500">
                Выбери одного из четырёх хакеров NullReference.
              </p>
            )}

            <Button
              className="mt-6 w-full bg-red-700 py-6 text-base font-bold hover:bg-red-600"
              disabled={!selected}
              onClick={confirm}
            >
              Начать проникновение →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
