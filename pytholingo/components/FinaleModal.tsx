"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Send } from "lucide-react";
import Link from "next/link";

interface FinaleModalProps {
  onSendInterpol: () => void;
  onClose: () => void;
}

/** Финальная модалка уровня 10 — «Матричный» дождь из кода */
export default function FinaleModal({
  onSendInterpol,
  onClose,
}: FinaleModalProps) {
  const codeChars = "01Pythondefifforwhileprint()[]{}";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/90 p-4">
      {/* Зелёный «дождь» */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute font-mono text-xs text-lab-emerald"
            style={{ left: `${(i * 4.2) % 100}%` }}
            initial={{ top: "-10%" }}
            animate={{ top: "110%" }}
            transition={{
              duration: 3 + (i % 5),
              repeat: Infinity,
              delay: i * 0.15,
              ease: "linear",
            }}
          >
            {codeChars.repeat(8)}
          </motion.span>
        ))}
      </div>

      <motion.div
        className="relative z-10 w-full max-w-md rounded-2xl border border-lab-emerald/50 bg-zinc-900/95 p-6 text-white shadow-2xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <ShieldCheck className="mx-auto mb-3 h-14 w-14 text-lab-emerald" />
        <h2 className="mb-2 text-center text-2xl font-bold text-lab-emerald">
          Данные восстановлены!
        </h2>
        <p className="mb-2 text-center text-zinc-300">
          Хакеры из{" "}
          <strong className="text-white">Арстотцкой Республики</strong>!
        </p>
        <p className="mb-6 text-center text-sm text-zinc-500">
          IP: 192.168.0.42 · Все файлы на месте
        </p>

        <button
          type="button"
          onClick={onSendInterpol}
          className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-lab-emerald py-3 font-semibold text-white hover:bg-emerald-400"
        >
          <Send className="h-5 w-5" />
          Отправить отчёт в Интерпол
        </button>
        <Link
          href="/lessons"
          onClick={onClose}
          className="block w-full rounded-xl border border-zinc-600 py-3 text-center text-sm text-zinc-400 hover:bg-zinc-800"
        >
          На карту уроков
        </Link>
      </motion.div>
    </div>
  );
}
