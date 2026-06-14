"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import type { PlayableCharacter } from "@/data/playableCharacters";

interface CharacterPortraitProps {
  character: PlayableCharacter;
  size?: "sm" | "md" | "lg";
  selected?: boolean;
  showGlow?: boolean;
}

const SIZE_CLASS = {
  sm: "h-16 w-16",
  md: "h-28 w-28",
  lg: "h-40 w-40",
} as const;

export default function CharacterPortrait({
  character,
  size = "md",
  selected = false,
  showGlow = false,
}: CharacterPortraitProps) {
  return (
    <div
      className={`relative shrink-0 ${SIZE_CLASS[size]} ${
        selected || showGlow ? "character-portrait-glow" : ""
      }`}
      style={
        {
          "--portrait-accent": character.accentColor,
        } as CSSProperties
      }
    >
      <div
        className={`comic-portrait-frame absolute inset-0 rounded-2xl border-[3px] ${character.border} ${
          selected ? "comic-portrait-selected" : ""
        }`}
      />
      <div className="absolute inset-1 overflow-hidden rounded-xl bg-zinc-950">
        <Image
          src={character.avatar}
          alt={character.name}
          fill
          sizes={size === "lg" ? "160px" : size === "md" ? "112px" : "64px"}
          className="pixel-avatar object-cover object-top"
          priority={size === "lg"}
        />
      </div>
      <span
        className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-lg border-2 border-zinc-900 text-base shadow-lg"
        style={{ backgroundColor: character.accentColor }}
        aria-hidden
      >
        {character.icon}
      </span>
    </div>
  );
}
