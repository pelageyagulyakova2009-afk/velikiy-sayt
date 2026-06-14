"use client";

import { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { ComicPanel, Cutscene } from "@/data/cutscenes";
import {
  resolveLocationBackground,
  type LocationKey,
} from "@/data/story/locationBackgrounds";
import { buildSpeakerMeta } from "@/lib/cutsceneSpeaker";
import { Button } from "@/components/ui/button";

const SFX_LABELS: Record<string, string> = {
  bang: "BANG!",
  whoosh: "WHOOSH!",
  pow: "POW!",
  krack: "KRACK!",
};

const GRID_CLASS: Record<ComicPanel["layout"], string> = {
  splash: "marvel-grid-splash",
  dual: "marvel-grid-dual",
  triple: "marvel-grid-triple",
  wide: "marvel-grid-wide",
};

interface MarvelComicPageProps {
  cutscene: Cutscene;
  playerCharacterId?: string | null;
  selectedSkinId?: string | null;
  onComplete: () => void;
  onExplosion?: () => void;
}

function panelBorderClass(style?: ComicPanel["panelStyle"]): string {
  if (style === "glitch") return "marvel-panel-glitch";
  if (style === "alarm") return "marvel-panel-alarm";
  return "marvel-panel-calm";
}

export default function MarvelComicPage({
  cutscene,
  playerCharacterId = null,
  selectedSkinId = null,
  onComplete,
  onExplosion,
}: MarvelComicPageProps) {
  const panels = cutscene.panels ?? [];
  const [panelIndex, setPanelIndex] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);

  const panel = panels[panelIndex];
  const lines = panel?.lines ?? [];
  const line = lines[lineIndex];
  const speaker = line
    ? buildSpeakerMeta(line.speaker, playerCharacterId, selectedSkinId)
    : null;

  const bg = useMemo(() => {
    if (!panel) return resolveLocationBackground();
    return resolveLocationBackground(
      panel.locationKey as LocationKey | undefined,
      panel.caption
    );
  }, [panel]);

  const advance = useCallback(() => {
    if (!panel) {
      onComplete();
      return;
    }
    if (lineIndex < lines.length - 1) {
      setLineIndex((i) => i + 1);
      return;
    }
    if (panelIndex < panels.length - 1) {
      setPanelIndex((i) => i + 1);
      setLineIndex(0);
      return;
    }
    if (cutscene.triggerExplosion) onExplosion?.();
    onComplete();
  }, [
    panel,
    lineIndex,
    lines.length,
    panelIndex,
    panels.length,
    cutscene.triggerExplosion,
    onComplete,
    onExplosion,
  ]);

  if (!panel || !line || !speaker) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-3 md:p-6"
      onClick={advance}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && advance()}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={`${cutscene.id}-${panel.id}-${lineIndex}`}
          className="marvel-page relative flex h-full max-h-[92vh] w-full max-w-5xl flex-col"
          initial={cutscene.pageTurn ? { rotateY: 90, opacity: 0 } : { opacity: 0, y: 20 }}
          animate={cutscene.pageTurn ? { rotateY: 0, opacity: 1 } : { opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="marvel-page-header mb-3 flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                Pytholingo · NullReference
              </p>
              <h2 className="text-lg font-black uppercase text-white md:text-xl">
                {cutscene.title}
              </h2>
            </div>
            <span className="text-xs text-zinc-500">
              {panelIndex + 1}/{panels.length}
            </span>
          </div>

          <div className={`marvel-grid flex-1 ${GRID_CLASS[panel.layout]}`}>
            <motion.div
              className={`marvel-panel-cell relative overflow-hidden ${panelBorderClass(panel.panelStyle)}`}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              {bg.imageSrc && (
                <Image
                  src={bg.imageSrc}
                  alt=""
                  fill
                  className="object-cover opacity-40"
                  sizes="800px"
                />
              )}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${bg.gradientClass}`}
                style={{ opacity: bg.overlayOpacity }}
              />
              {panel.caption && (
                <div className="marvel-caption absolute left-2 top-2 z-10 rounded bg-black/70 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-yellow-300">
                  {panel.caption}
                </div>
              )}
              {panel.sfx && (
                <div className="marvel-panel-sfx">{SFX_LABELS[panel.sfx] ?? panel.sfx}</div>
              )}
            </motion.div>
          </div>

          <motion.div
            className="marvel-dialogue mt-4 flex gap-3 rounded-xl border-4 border-zinc-800 bg-zinc-900/95 p-4"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <div
              className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 ${speaker.border}`}
            >
              <Image
                src={speaker.avatar}
                alt={speaker.name}
                fill
                sizes="56px"
                className={`object-cover ${speaker.grayscale ? "grayscale" : ""}`}
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase text-lab-sky">{speaker.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-100 md:text-base">
                {line.text}
              </p>
            </div>
          </motion.div>

          <div className="mt-3 flex justify-end">
            <Button
              type="button"
              variant="outline"
              className="border-zinc-600 text-zinc-300"
              onClick={(e) => {
                e.stopPropagation();
                advance();
              }}
            >
              {panelIndex === panels.length - 1 && lineIndex === lines.length - 1
                ? "Закрыть"
                : "Дальше →"}
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
