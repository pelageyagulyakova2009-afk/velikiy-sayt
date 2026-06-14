"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import TypewriterText from "@/components/TypewriterText";
import type { Cutscene, CutsceneSpeaker } from "@/data/cutscenes";
import { resolveLocationBackground } from "@/data/story/locationBackgrounds";
import { buildSpeakerMeta } from "@/lib/cutsceneSpeaker";

interface CutscenePlayerProps {
  cutscene: Cutscene;
  onComplete: () => void;
  onExplosion?: () => void;
  playerCharacterId?: string | null;
  selectedSkinId?: string | null;
  darkMode?: boolean;
  sagaMode?: boolean;
  showLocationBackground?: boolean;
}

function isHackerSpeaker(speaker: CutsceneSpeaker): boolean {
  return (
    speaker === "hacker" ||
    speaker === "hacker_veil" ||
    speaker === "hacker_cipher" ||
    speaker === "hacker_glitch" ||
    speaker === "hacker_spectrum" ||
    speaker === "hacker_null"
  );
}

export default function CutscenePlayer({
  cutscene,
  onComplete,
  onExplosion,
  playerCharacterId = null,
  selectedSkinId = null,
  darkMode = false,
  sagaMode = false,
  showLocationBackground = false,
}: CutscenePlayerProps) {
  const [lineIndex, setLineIndex] = useState(0);
  const [typingDone, setTypingDone] = useState(false);
  const [skipTyping, setSkipTyping] = useState(false);
  const [parallaxX, setParallaxX] = useState(0);

  const line = cutscene.lines[lineIndex];

  const meta = useMemo(() => {
    if (!line) {
      return buildSpeakerMeta("narrator", playerCharacterId);
    }
    return buildSpeakerMeta(line.speaker, playerCharacterId, selectedSkinId);
  }, [line, playerCharacterId]);

  const isLast = lineIndex >= cutscene.lines.length - 1;

  useEffect(() => {
    if (!line) {
      onComplete();
    }
  }, [line, onComplete]);

  const locationBg = useMemo(
    () =>
      resolveLocationBackground(cutscene.locationKey, cutscene.location),
    [cutscene.locationKey, cutscene.location]
  );

  const useBackground = showLocationBackground || Boolean(cutscene.locationKey);

  const advance = useCallback(() => {
    if (!isLast) {
      if (isHackerSpeaker(line.speaker) && locationBg.parallax) {
        setParallaxX((x) => (x === 0 ? 8 : 0));
      }
      setLineIndex((i) => i + 1);
      setTypingDone(false);
      setSkipTyping(false);
      return;
    }
    if (cutscene.triggerExplosion) {
      onExplosion?.();
    }
    onComplete();
  }, [
    isLast,
    cutscene.triggerExplosion,
    onComplete,
    onExplosion,
    line.speaker,
    locationBg.parallax,
  ]);

  const handleScreenClick = useCallback(() => {
    if (!line) return;
    if (!typingDone) {
      setSkipTyping(true);
      return;
    }
    advance();
  }, [line, typingDone, advance]);

  if (!line) {
    return null;
  }

  const overlayStyle = {
    backgroundColor: `rgba(0,0,0,${locationBg.overlayOpacity})`,
  };

  return (
    <motion.div
      role="button"
      tabIndex={0}
      onClick={handleScreenClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleScreenClick();
        }
      }}
      className="fixed inset-0 z-50 flex cursor-pointer items-end justify-center overflow-hidden p-4 sm:items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={`${cutscene.id}-bg`}
          className="pointer-events-none absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {useBackground && locationBg.imageSrc ? (
            <motion.div
              className="absolute inset-0"
              animate={{
                scale: [1, 1.05],
                x: parallaxX,
              }}
              transition={{
                scale: { duration: 12, ease: "linear", repeat: Infinity },
                x: { duration: 0.35 },
              }}
            >
              <Image
                src={locationBg.imageSrc}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
            </motion.div>
          ) : null}
          <div
            className={`absolute inset-0 bg-gradient-to-b ${locationBg.gradientClass}`}
            style={useBackground ? overlayStyle : undefined}
          />
          {!useBackground && (
            <div
              className={`absolute inset-0 ${
                sagaMode
                  ? "bg-gradient-to-b from-red-950/95 via-black/90 to-zinc-950/95"
                  : darkMode
                    ? "bg-black/92"
                    : "bg-black/85"
              }`}
            />
          )}
          {useBackground && (
            <div
              className={`absolute inset-0 backdrop-blur-[2px] ${
                sagaMode ? "bg-red-950/20" : ""
              }`}
            />
          )}
        </motion.div>
      </AnimatePresence>

      <motion.div
        className="relative z-10 w-full max-w-2xl rounded-2xl border border-zinc-700 bg-zinc-900/95 p-6 shadow-2xl"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
      >
        <div className="mb-4 text-center">
          {cutscene.location && (
            <p className="mb-1 text-xs font-medium uppercase tracking-widest text-amber-400/90">
              {cutscene.location}
            </p>
          )}
          <p
            className={`text-sm font-medium uppercase tracking-wider ${
              sagaMode ? "text-red-300" : "text-lab-sky"
            }`}
          >
            {cutscene.title}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={lineIndex}
            initial={{ opacity: 0, x: meta.enterFrom }}
            animate={{
              opacity: 1,
              x: 0,
              scale: meta.pulse ? [1, 1.03, 1] : 1,
            }}
            exit={{ opacity: 0, x: -meta.enterFrom }}
            transition={{
              duration: 0.35,
              scale: meta.pulse
                ? { repeat: 1, duration: 0.4 }
                : undefined,
            }}
            className={`flex gap-4 ${meta.shake ? "animate-pulse" : ""}`}
          >
            <motion.div
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 ${meta.border} ${
                meta.grayscale ? "grayscale" : ""
              }`}
              animate={meta.shake ? { x: [0, -3, 3, -2, 2, 0] } : {}}
              transition={{ duration: 0.4 }}
            >
              <Image
                src={meta.avatar}
                alt={meta.name}
                fill
                sizes="64px"
                className="pixel-avatar object-cover"
              />
            </motion.div>
            <div className="min-w-0 flex-1">
              <p
                className={`mb-1 text-sm font-semibold ${
                  line.speaker === "guardian_ai"
                    ? "text-amber-300"
                    : "text-lab-sky"
                }`}
              >
                {meta.name}
              </p>
              <div
                className={`text-lg leading-relaxed text-zinc-100 ${
                  isHackerSpeaker(line.speaker) ? "font-mono text-red-400" : ""
                } ${line.speaker === "player" ? "text-emerald-100" : ""} ${
                  line.speaker === "narrator" ? "italic text-zinc-300" : ""
                } ${line.speaker === "guardian_ai" ? "font-mono text-amber-200" : ""}`}
              >
                <TypewriterText
                  key={`${cutscene.id}-${lineIndex}`}
                  text={line.text}
                  skip={skipTyping}
                  onComplete={() => setTypingDone(true)}
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-between">
          <span className="text-xs text-zinc-500">
            {lineIndex + 1} / {cutscene.lines.length}
          </span>
          <span className="text-xs text-zinc-400">
            {!typingDone
              ? "Нажми на экран — показать текст"
              : isLast
                ? "Нажми на экран — далее"
                : "Нажми на экран — следующая реплика"}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleScreenClick();
            }}
            className="rounded-lg bg-lab-sky px-4 py-2 text-sm font-semibold text-white hover:bg-sky-400"
          >
            Далее
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
