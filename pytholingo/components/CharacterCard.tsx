"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import type { PlayableCharacter } from "@/data/playableCharacters";
import CharacterPortrait from "@/components/CharacterPortrait";

const STAT_LABELS: Record<keyof PlayableCharacter["stats"], string> = {
  logic: "Логика",
  speed: "Скорость",
  resilience: "Стойкость",
  intuition: "Интуиция",
};

interface CharacterCardProps {
  character: PlayableCharacter;
  selected: boolean;
  onSelect: () => void;
}

export default function CharacterCard({
  character,
  selected,
  onSelect,
}: CharacterCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      layout
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`comic-character-card group relative flex w-full flex-col overflow-hidden rounded-2xl border-2 bg-zinc-900/90 p-4 text-left transition-colors ${
        selected
          ? `${character.border} ring-2 ring-offset-2 ring-offset-zinc-950`
          : "border-zinc-700 hover:border-zinc-500"
      }`}
      style={
        selected
          ? ({
              boxShadow: `0 0 32px ${character.accentColor}40`,
              ringColor: character.accentColor,
            } as CSSProperties)
          : undefined
      }
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: character.accentColor }}
      />

      <div className="mb-4 flex items-start gap-4">
        <CharacterPortrait
          character={character}
          size="md"
          selected={selected}
          showGlow={selected}
        />
        <div className="min-w-0 flex-1 pt-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            {character.role}
          </p>
          <h3 className="text-xl font-bold text-white">
            {character.name}
          </h3>
          <p className="text-sm font-medium" style={{ color: character.accentColor }}>
            «{character.nickname}»
          </p>
          <p className="mt-1 text-xs text-lab-sky">{character.archetype}</p>
        </div>
      </div>

      <p className="mb-3 text-sm leading-relaxed text-zinc-300">{character.bio}</p>

      {selected && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="comic-quote-bubble mb-3 rounded-xl border border-zinc-600 bg-zinc-800/80 px-3 py-2 text-sm italic text-zinc-200"
        >
          «{character.selectQuote}»
        </motion.p>
      )}

      <div className="mb-3 space-y-1.5">
        {(Object.keys(character.stats) as Array<keyof PlayableCharacter["stats"]>).map(
          (key) => (
            <div key={key} className="flex items-center gap-2 text-xs">
              <span className="w-20 text-zinc-500">{STAT_LABELS[key]}</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${character.stats[key] * 10}%`,
                    backgroundColor: character.accentColor,
                  }}
                />
              </div>
              <span className="w-6 text-right text-zinc-400">
                {character.stats[key]}
              </span>
            </div>
          )
        )}
      </div>

      <p className="mb-2 text-xs text-zinc-500">
        {character.traits.join(" · ")}
      </p>
      <p
        className="rounded-lg px-2 py-1.5 text-xs font-medium"
        style={{
          backgroundColor: `${character.accentColor}18`,
          color: character.accentColor,
        }}
      >
        Бонус: {character.bonusDescription}
      </p>
    </motion.button>
  );
}
