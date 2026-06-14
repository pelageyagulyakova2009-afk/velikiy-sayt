"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import CharacterCard from "@/components/CharacterCard";
import CharacterPortrait from "@/components/CharacterPortrait";
import {
  PLAYABLE_CHARACTERS,
  getPlayableCharacter,
  type CharacterId,
} from "@/data/playableCharacters";
import { useProgress } from "@/components/ProgressProvider";

const CharacterEpilogue = dynamic(
  () => import("@/components/CharacterEpilogue"),
  { ssr: false }
);

export default function CharacterSelectPage() {
  const router = useRouter();
  const {
    storyState,
    setSelectedCharacter,
    completeCharacterIntro,
    setCutscenePlaying,
    progress,
    isStorageReady,
    isUnlockAllActive,
  } = useProgress();
  const [selected, setSelected] = useState<CharacterId | null>(null);
  const [showEpilogue, setShowEpilogue] = useState(false);
  const [epilogueCharacterId, setEpilogueCharacterId] =
    useState<CharacterId | null>(null);

  const preview = useMemo(
    () => (selected ? getPlayableCharacter(selected) : null),
    [selected]
  );

  useEffect(() => {
    if (!isStorageReady) return;

    if (!storyState.prologueComplete) {
      router.replace("/");
      return;
    }
    if (storyState.characterSelectComplete && storyState.selectedCharacterId) {
      router.replace(isUnlockAllActive ? "/rank" : `/game/${progress.currentLevel}`);
      return;
    }
    if (
      storyState.selectedCharacterId &&
      !storyState.characterSelectComplete
    ) {
      setEpilogueCharacterId(storyState.selectedCharacterId);
      setShowEpilogue(true);
      setCutscenePlaying(true);
    }
  }, [
    isStorageReady,
    storyState.prologueComplete,
    storyState.characterSelectComplete,
    storyState.selectedCharacterId,
    progress.currentLevel,
    isUnlockAllActive,
    router,
    setCutscenePlaying,
  ]);

  if (!isStorageReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
        Загрузка…
      </div>
    );
  }

  const handleConfirm = () => {
    if (!selected) return;
    setSelectedCharacter(selected);
    setEpilogueCharacterId(selected);
    setShowEpilogue(true);
    setCutscenePlaying(true);
  };

  const handleEpilogueComplete = () => {
    completeCharacterIntro();
    setShowEpilogue(false);
    setCutscenePlaying(false);
    router.push(isUnlockAllActive ? "/rank" : "/game/1");
  };

  if (showEpilogue && epilogueCharacterId) {
    return (
      <CharacterEpilogue
        characterId={epilogueCharacterId}
        onComplete={handleEpilogueComplete}
      />
    );
  }

  return (
    <div className="comic-character-select min-h-screen bg-gradient-to-br from-zinc-950 via-sky-950 to-emerald-950 px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="comic-panel mb-8 rounded-2xl border-2 border-zinc-700/80 bg-zinc-900/50 px-6 py-8 text-center backdrop-blur-sm">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-red-400">
            NullReference · вторжение отбито
          </p>
          <h1 className="mb-2 text-3xl font-bold text-white md:text-4xl">
            Выбери своего героя
          </h1>
          <p className="mx-auto max-w-2xl text-zinc-300">
            Четверо стажёров готовы защищать лабораторию. У каждого — свой
            талант и бонус на 150 уровней.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
          <div className="grid gap-4 sm:grid-cols-2">
            {PLAYABLE_CHARACTERS.map((c) => (
              <CharacterCard
                key={c.id}
                character={c}
                selected={selected === c.id}
                onSelect={() => setSelected(c.id)}
              />
            ))}
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-8 rounded-2xl border-2 border-zinc-700 bg-zinc-900/80 p-5">
              <p className="mb-4 text-center text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Превью героя
              </p>
              <AnimatePresence mode="wait">
                {preview ? (
                  <motion.div
                    key={preview.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="flex flex-col items-center text-center"
                  >
                    <CharacterPortrait
                      character={preview}
                      size="lg"
                      selected
                      showGlow
                    />
                    <h2 className="mt-4 text-2xl font-bold text-white">
                      {preview.name}
                    </h2>
                    <p
                      className="text-sm font-medium"
                      style={{ color: preview.accentColor }}
                    >
                      {preview.role}
                    </p>
                    <p className="comic-quote-bubble mt-4 rounded-xl border border-zinc-600 bg-zinc-800/80 px-3 py-2 text-sm italic text-zinc-200">
                      «{preview.selectQuote}»
                    </p>
                    <p className="mt-4 text-xs leading-relaxed text-zinc-400">
                      {preview.bonusDescription}
                    </p>
                  </motion.div>
                ) : (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-16 text-center text-sm text-zinc-500"
                  >
                    Нажми на карточку стажёра, чтобы увидеть портрет и бонус
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </aside>
        </div>

        <motion.div layout className="mt-8">
          <Button
            className="w-full rounded-xl py-6 text-lg font-bold text-white disabled:opacity-40"
            style={
              preview
                ? { backgroundColor: preview.accentColor }
                : undefined
            }
            disabled={!selected}
            onClick={handleConfirm}
          >
            {preview ? `${preview.name} — в бой!` : "В бой!"}
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
