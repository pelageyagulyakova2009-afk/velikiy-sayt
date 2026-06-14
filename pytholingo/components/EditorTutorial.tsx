"use client";

import { useEffect } from "react";
import { useProgress } from "@/components/ProgressProvider";
import { markEditorTutorialSeen } from "@/lib/progress";

interface EditorTutorialProps {
  onDismiss: () => void;
}

/** Оверлей-туториал для первого запуска редактора */
export default function EditorTutorial({ onDismiss }: EditorTutorialProps) {
  const { refreshProgress } = useProgress();

  useEffect(() => {
    markEditorTutorialSeen();
    refreshProgress();
  }, [refreshProgress]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="max-w-md rounded-2xl border border-lab-sky bg-zinc-900 p-6 text-white shadow-2xl">
        <h2 className="mb-4 text-xl font-bold text-lab-sky">
          Как пользоваться редактором
        </h2>
        <ol className="mb-6 space-y-3 text-sm text-zinc-300">
          <li>
            <span className="text-lab-emerald">①</span> Пиши код в белом поле
            слева (редактор Monaco)
          </li>
          <li>
            <span className="text-lab-emerald">②</span> Нажми кнопку{" "}
            <strong>«Запустить»</strong> — код выполнится
          </li>
          <li>
            <span className="text-lab-emerald">③</span> Если результат верный —
            уровень пройден!
          </li>
          <li>
            <span className="text-lab-emerald">④</span> Застрял? Нажми{" "}
            <strong>«📘 Справка»</strong> или подсказку от помощника
          </li>
        </ol>
        <button
          type="button"
          onClick={onDismiss}
          className="w-full rounded-xl bg-lab-sky py-3 font-semibold hover:bg-sky-400"
        >
          Понятно, начинаем!
        </button>
      </div>
    </div>
  );
}
