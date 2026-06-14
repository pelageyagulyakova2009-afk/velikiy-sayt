"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import CodeEditorSection from "@/components/CodeEditorSection";
import HintsAccordion from "@/components/HintsAccordian";
import Terminal from "@/components/Terminal";
import { isLessonUnlocked } from "@/lib/progress";
import { useProgress } from "@/components/ProgressProvider";
import type { Lesson } from "@/lib/lessons";
import { executePython, formatExecuteOutput } from "@/lib/runPython";

export default function ChallengePage() {
  const params = useParams();
  const router = useRouter();
  const lessonId = params.id as string;
  const { completeLessonAndRefresh } = useProgress();

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [code, setCode] = useState("");
  const [output, setOutput] = useState<Record<string, unknown>>({});
  const [terminalOutput, setTerminalOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    fetch("/api/lessons")
      .then((res) => res.json())
      .then((data: { lessons: Lesson[] }) => {
        setLessons(data.lessons);
        const found = data.lessons.find((l) => l.id === lessonId);
        if (found?.challenge) {
          setLesson(found);
          setCode(found.challenge.code_template);
        }
      });
  }, [lessonId]);

  useEffect(() => {
    if (lesson && lessons.length > 0 && !isLessonUnlocked(lesson, lessons)) {
      router.replace("/lessons");
    }
  }, [lesson, lessons, router]);

  const runCode = async () => {
    if (!lesson?.challenge) return;
    setIsRunning(true);
    try {
      const result = await executePython(code);
      setOutput(result);
      const resProcessed = formatExecuteOutput(result).trim();
      const expected = lesson.challenge.expected_output.trim();

      if (resProcessed === expected) {
        setTerminalOutput(resProcessed);
        setPassed(true);
        completeLessonAndRefresh(lesson.id, lesson.xp_reward, lesson.title);
      } else {
        setTerminalOutput(
          `Ожидалось:\n${expected}\n\nПолучено:\n${resProcessed}\n\nПопробуйте ещё раз!`
        );
      }
    } catch {
      setTerminalOutput("Ошибка при выполнении кода.");
    } finally {
      setIsRunning(false);
    }
  };

  if (!lesson?.challenge) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-lab-zinc text-white">
        Загрузка урока...
      </div>
    );
  }

  const currentStep = {
    text: lesson.challenge.instruction,
    expectedOutput: { output: lesson.challenge.expected_output },
    hints: lesson.challenge.hints,
  };

  return (
    <main className="flex min-h-screen flex-col bg-lab-zinc lg:flex-row">
      <div className="flex flex-1 flex-col justify-center p-8">
        <div className="mb-4">
          <Link
            href="/lessons"
            className="text-sm text-lab-sky hover:underline"
          >
            ← Карта уроков
          </Link>
        </div>
        <div className="mb-6 max-w-xl rounded-xl border border-zinc-700 bg-zinc-800/80 p-6 text-white">
          <p className="mb-2 text-sm text-lab-sky">+{lesson.xp_reward} XP</p>
          <h1 className="mb-2 text-2xl font-bold">{lesson.title}</h1>
          <p>{lesson.challenge.instruction}</p>
        </div>
        <div className="max-w-xl overflow-hidden rounded-md">
          <Terminal input={terminalOutput} />
        </div>
      </div>

      <ScrollArea className="game-panel w-full border-t border-zinc-700 lg:w-2/5 lg:border-l lg:border-t-0">
        <aside className="flex flex-col space-y-6 p-6">
          <div className="rounded-xl border border-zinc-700 bg-zinc-800/50 p-4">
            <p className="text-sm text-lab-sky">Челлендж · +{lesson.xp_reward} XP</p>
            <h2 className="text-xl font-bold text-zinc-100">Редактор</h2>
          </div>
          <CodeEditorSection
            code={code}
            onCodeChange={setCode}
            onRunCode={runCode}
            codeOutput={output}
            isEditorLoading={false}
            isDisabled={passed}
            failureMessage=""
            currentStep={currentStep}
            isRunning={isRunning}
          />
          <HintsAccordion hints={lesson.challenge.hints || []} />
        </aside>
      </ScrollArea>
    </main>
  );
}
