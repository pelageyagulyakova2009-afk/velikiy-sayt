"use client";

import Image from "next/image";
import type { Helper } from "@/lib/levels/types";
import { CHARACTER_AVATARS } from "@/lib/characters";

interface HelperAvatarProps {
  helper: Helper;
  hint: string;
  professorStatus?: "free" | "locked" | "deleted";
}

const HELPER_CONFIG: Record<
  Helper,
  { src: string; name: string; offline?: boolean }
> = {
  professor: {
    src: CHARACTER_AVATARS.professor.src,
    name: CHARACTER_AVATARS.professor.name,
  },
  pelageechka: {
    src: CHARACTER_AVATARS.pelageechka.src,
    name: CHARACTER_AVATARS.pelageechka.name,
  },
  none: {
    src: CHARACTER_AVATARS.system.src,
    name: "Связь потеряна…",
    offline: true,
  },
};

export default function HelperAvatar({
  helper,
  hint,
  professorStatus = "free",
}: HelperAvatarProps) {
  const cfg = HELPER_CONFIG[helper];

  return (
    <div className="flex items-start gap-3 rounded-xl border border-zinc-700 bg-zinc-800/60 p-3">
      <Image
        src={cfg.src}
        alt={cfg.name}
        width={40}
        height={40}
        className="rounded-full border-2 border-zinc-600"
      />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-lab-sky">
          {cfg.offline ? "📡 Связь потеряна…" : cfg.name}
          {helper === "professor" && (
            <span className="ml-2 text-zinc-500">
              {professorStatus === "locked" ? "OFFLINE · текст" : "ONLINE"}
            </span>
          )}
          {helper === "professor" && cfg.name && (
            <span className="sr-only">профессор</span>
          )}
        </p>
        <p className="mt-1 text-sm text-zinc-300">
          {cfg.offline
            ? "Профессор недоступен. Пелагея рядом — читай справку!"
            : hint}
        </p>
      </div>
    </div>
  );
}
