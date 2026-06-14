"use client";

import { useEffect, useRef } from "react";
import { useProgress } from "@/components/ProgressProvider";

const TICK_SECONDS = 15;

export default function PlayTimeTracker() {
  const { addPlayTime } = useProgress();
  const lastTickRef = useRef<number>(Date.now());
  const visibleRef = useRef(true);

  useEffect(() => {
    const flushElapsed = () => {
      if (!visibleRef.current) return;
      const now = Date.now();
      const elapsed = Math.floor((now - lastTickRef.current) / 1000);
      if (elapsed > 0) {
        addPlayTime(elapsed);
        lastTickRef.current = now;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        flushElapsed();
        visibleRef.current = false;
      } else {
        visibleRef.current = true;
        lastTickRef.current = Date.now();
      }
    };

    const interval = setInterval(flushElapsed, TICK_SECONDS * 1000);
    const onBeforeUnload = () => flushElapsed();

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("beforeunload", onBeforeUnload);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("beforeunload", onBeforeUnload);
      flushElapsed();
    };
  }, [addPlayTime]);

  return null;
}
