"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Markdown from "react-markdown";
import { useProgress } from "@/components/ProgressProvider";
import { getTheoryForCompletedLevels, getRankLabel } from "@/lib/levels";

export default function TheoryPage() {
  const { progress } = useProgress();
  const [search, setSearch] = useState("");

  const entries = useMemo(
    () => getTheoryForCompletedLevels(progress.completedLevels),
    [progress.completedLevels]
  );

  const filtered = useMemo(() => {
    if (!search.trim()) return entries;
    const q = search.toLowerCase();
    return entries.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.theory.toLowerCase().includes(q) ||
        (e.topic?.toLowerCase().includes(q) ?? false)
    );
  }, [entries, search]);

  const byRank = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const e of filtered) {
      const key = e.rank;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(e);
    }
    return map;
  }, [filtered]);

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-8 text-white">
      <div className="mx-auto max-w-2xl">
        <Link href="/rank" className="text-sm text-zinc-400 hover:text-white">
          ← К рангам
        </Link>

        <h1 className="mb-2 mt-4 text-3xl font-bold">📘 Глоссарий теории</h1>
        <p className="mb-6 text-zinc-400">
          Всё, что ты уже изучил ({entries.length} тем)
        </p>

        <input
          type="search"
          placeholder="Поиск по темам…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-6 w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white placeholder:text-zinc-500"
        />

        {filtered.length === 0 ? (
          <p className="text-zinc-500">
            Пока пусто — пройди хотя бы один уровень!
          </p>
        ) : (
          Array.from(byRank.entries()).map(([rank, items]) => (
            <section key={rank} className="mb-8">
              <h2 className="mb-3 text-lg font-semibold text-lab-sky">
                {getRankLabel(rank as "beginner" | "intermediate" | "advanced")}{" "}
                ранг
              </h2>
              <div className="space-y-4">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-4"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <h3 className="font-semibold">{item.title}</h3>
                      <span className="text-xs text-zinc-500">
                        Ур. {item.id}
                      </span>
                    </div>
                    <div className="prose prose-invert prose-sm max-w-none prose-pre:bg-zinc-800">
                      <Markdown>{item.theory}</Markdown>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
