"use client";

import Image from "next/image";
import PixelSpeechBubble from "@/components/PixelSpeechBubble";
import { useProgress } from "@/components/ProgressProvider";
import { getRankForLevel, getRankLabel } from "@/lib/levels";
import { CHARACTER_AVATARS } from "@/lib/characters";

function getDialogueText(
  completedCount: number,
  currentLevel: number,
  professorStatus: string
): string {
  const rank = getRankForLevel(currentLevel);
  const rankLabel = getRankLabel(rank);

  if (completedCount === 0) {
    return "Привет! Я Пелагея. Начни с зоны «Начальный» — уровень 1. Профессор на связи!";
  }
  if (completedCount >= 150) {
    return "Мы победили! 150 уровней — Интерпол уже в пути. Ты — герой!";
  }
  if (rank === "advanced") {
    return (
      "Продвинутый ранг — красная зона! Профессор пропал, но я с тобой. Уровень " +
      currentLevel +
      "."
    );
  }
  if (rank === "intermediate" || professorStatus === "locked") {
    return (
      "Средний ранг — профессор заперт, но подсказывает текстом. Сейчас: " +
      rankLabel +
      ", ур. " +
      currentLevel
    );
  }
  return `Прогресс: ${completedCount} ур. Пройдено. Продолжай ${rankLabel} ранг — уровень ${currentLevel}!`;
}

export default function LabRoomDialogue() {
  const { progress, professorStatus } = useProgress();
  const completedCount = progress.completedLevels.length;
  const text = getDialogueText(
    completedCount,
    progress.currentLevel,
    professorStatus
  );

  return (
    <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-20 flex items-end gap-3 sm:left-6 sm:right-6">
      <div className="hidden shrink-0 sm:block">
        <Image
          src={CHARACTER_AVATARS.pelageechka.src}
          alt={CHARACTER_AVATARS.pelageechka.name}
          width={56}
          height={56}
          className="pixel-avatar rounded-full border-2 border-pink-400"
        />
      </div>
      <PixelSpeechBubble tailPosition="left">{text}</PixelSpeechBubble>
    </div>
  );
}
