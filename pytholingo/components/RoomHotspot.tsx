"use client";

import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";

export type HotspotStatus = "locked" | "available" | "completed";

export interface RoomHotspotConfig {
  lessonId: string;
  label: string;
  href: string;
  left: string;
  top: string;
  width: string;
  height: string;
  /** Номер урока для подписи в комнате */
  order?: number;
}

interface RoomHotspotProps {
  spot: RoomHotspotConfig;
  status: HotspotStatus;
}

export default function RoomHotspot({ spot, status }: RoomHotspotProps) {
  const isLocked = status === "locked";
  const isCompleted = status === "completed";
  const isAvailable = status === "available";
  const isClickable = !isLocked;

  const zone = (
    <div
      className={`group absolute transition-all ${
        isLocked
          ? "cursor-not-allowed"
          : "cursor-pointer hover:brightness-110"
      }`}
      style={{
        left: spot.left,
        top: spot.top,
        width: spot.width,
        height: spot.height,
      }}
      title={
        isLocked
          ? "Сначала почините предыдущую систему"
          : spot.label
      }
    >
      <div
        className={`relative flex h-full w-full flex-col overflow-hidden rounded-md border-2 transition-all ${
          isCompleted
            ? "border-lab-emerald/80 bg-lab-emerald/15 shadow-[0_0_12px_rgba(52,211,153,0.4)]"
            : isAvailable
              ? "animate-pulse-ring border-lab-sky/90 bg-lab-sky/10"
              : "border-zinc-500/40 bg-zinc-900/20"
        }`}
      >
        <div
          className={`flex shrink-0 items-center justify-center gap-1 px-1 py-0.5 text-center text-[10px] font-semibold leading-tight sm:text-xs ${
            isLocked
              ? "bg-zinc-900/80 text-zinc-400"
              : isCompleted
                ? "bg-lab-emerald/80 text-white"
                : "bg-lab-sky/80 text-white"
          }`}
        >
          {isCompleted && <CheckCircle2 className="h-3 w-3 shrink-0" />}
          {isLocked && <Lock className="h-3 w-3 shrink-0" />}
          {spot.order != null && (
            <span className="shrink-0 rounded bg-black/30 px-1 text-[9px]">
              {spot.order}
            </span>
          )}
          <span className="truncate leading-tight">{spot.label}</span>
        </div>
        <div className="flex-1" />
      </div>
    </div>
  );

  if (isClickable) {
    return <Link href={spot.href}>{zone}</Link>;
  }

  return zone;
}
