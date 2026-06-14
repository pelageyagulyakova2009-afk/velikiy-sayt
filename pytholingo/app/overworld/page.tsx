"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import RankZoneHotspot from "@/components/RankZoneHotspot";
import LabRoomDialogue from "@/components/LabRoomDialogue";
import { rankZones } from "@/lib/roomHotspots";

const INTRO_KEY = "pytholingo_story_intro_seen";

export default function Overworld() {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && !localStorage.getItem(INTRO_KEY)) {
      setShowIntro(true);
    }
  }, []);

  const dismissIntro = () => {
    localStorage.setItem(INTRO_KEY, "1");
    setShowIntro(false);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      <div className="absolute left-4 top-4 z-30 flex gap-2">
        <Link
          href="/"
          className="rounded-lg bg-zinc-900/90 px-3 py-2 text-sm font-semibold text-white shadow-lg backdrop-blur hover:bg-zinc-800"
        >
          ← Главная
        </Link>
        <Link
          href="/rank"
          className="rounded-lg bg-lab-sky/90 px-3 py-2 text-sm font-semibold text-white shadow-lg backdrop-blur hover:bg-sky-400"
        >
          Ранги
        </Link>
      </div>

      {showIntro && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="relative max-w-md rounded-2xl border border-lab-sky/40 bg-zinc-900/95 p-6 text-white shadow-2xl">
            <button
              type="button"
              onClick={dismissIntro}
              className="absolute right-3 top-3 text-zinc-400 hover:text-white"
              aria-label="Закрыть"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="mb-3 text-xl font-bold text-lab-sky">
              Лаборатория: 3 зоны
            </h2>
            <p className="mb-4 leading-relaxed text-zinc-300">
              Комната разделена на три ранга:{" "}
              <strong>Начальный</strong> (1–50), <strong>Средний</strong>{" "}
              (51–100), <strong>Продвинутый</strong> (101–150). Кликай на зону
              — откроется сетка уровней. Пелагея поможет в центре.
            </p>
            <button
              type="button"
              onClick={dismissIntro}
              className="w-full rounded-xl bg-lab-sky py-3 font-semibold hover:bg-sky-400"
            >
              Войти в лабораторию
            </button>
          </div>
        </div>
      )}

      <div className="flex min-h-screen items-center justify-center">
        <div className="relative aspect-[3/2] w-full max-h-screen max-w-[min(100vw,150vh)]">
          <Image
            src="/game/bg-lab-pelageya.png"
            alt="Лаборатория — три ранговые зоны"
            fill
            className="object-contain object-center"
            priority
            sizes="(max-width: 768px) 100vw, 150vh"
          />

          <div className="room-vignette pointer-events-none absolute inset-0 z-10" />

          <div className="absolute inset-0 z-20">
            {rankZones.map((zone) => (
              <RankZoneHotspot key={zone.rank} zone={zone} />
            ))}
          </div>

          <LabRoomDialogue />
        </div>
      </div>
    </div>
  );
}
