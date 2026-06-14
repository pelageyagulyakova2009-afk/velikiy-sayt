"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

type RunStatus = "idle" | "success" | "error";

/**
 * Пиксельный монитор из py-lab-game (HudsonGri).
 * Рамка: /game/level1/terminal.png, экран — чёрная область под «дыркой».
 */
const Terminal = ({
  input,
  status = "idle",
}: {
  input: string;
  status?: RunStatus;
}) => {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showLoadingBar, setShowLoadingBar] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    if (!input) {
      setShowLoadingBar(false);
      setDisplayText("");
      setCurrentIndex(0);
      setLoadingProgress(0);
      return;
    }

    setShowLoadingBar(true);
    setDisplayText("");
    setCurrentIndex(0);
    setLoadingProgress(0);

    const loadingInterval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(loadingInterval);
          setShowLoadingBar(false);
          return 100;
        }
        return prev + 5;
      });
    }, 50);

    return () => clearInterval(loadingInterval);
  }, [input]);

  useEffect(() => {
    if (!showLoadingBar && input && currentIndex < input.length) {
      const typingTimer = setTimeout(() => {
        setDisplayText((prev) => prev + input[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 50);

      return () => clearTimeout(typingTimer);
    }
  }, [currentIndex, input, showLoadingBar]);

  return (
    <div className="relative h-[500px] w-[500px]">
      {/* Экран — под рамкой монитора */}
      <div
        className={`absolute left-1/2 top-1/2 h-[360px] w-[400px] -translate-x-1/2 -translate-y-48 bg-black/90 transition-all duration-300 ${
          status === "success"
            ? "shadow-[0_0_20px_rgba(52,211,153,0.5)] ring-2 ring-lab-emerald"
            : status === "error"
              ? "animate-pulse ring-2 ring-red-500"
              : ""
        }`}
      >
        <div className="absolute left-1/2 top-1/4 w-3/4 -translate-x-1/2">
          {showLoadingBar && (
            <div className="h-2 w-full rounded bg-gray-700">
              <div
                className="h-full rounded bg-green-500 transition-all duration-200"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>
          )}

          {status === "error" && !displayText && (
            <div className="mt-4 font-mono text-xs text-red-400">
              ▓░▒ ОШИБКА ▒░▓
            </div>
          )}
          {status === "success" && displayText && (
            <div className="mt-2 text-xs text-lab-emerald">Связь установлена</div>
          )}

          <div
            className={`mt-4 whitespace-pre-wrap font-mono ${
              status === "error" ? "text-red-400" : "text-green-500"
            }`}
          >
            {displayText}
          </div>
        </div>
      </div>

      {/* Рамка CRT-монитора (оригинал с GitHub) */}
      <Image
        src="/game/level1/terminal.png"
        alt="Пиксельный компьютер"
        width={500}
        height={400}
        className="pixelated absolute left-0 top-0"
        style={{ imageRendering: "pixelated", maxWidth: "100%", height: "auto" }}
        priority
      />
    </div>
  );
};

export default Terminal;
