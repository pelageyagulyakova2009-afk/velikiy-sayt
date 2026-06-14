import Link from "next/link";
import { getLessons, getCourse } from "@/lib/lessons";
import LessonMap from "@/components/LessonMap";
import StatsBar from "@/components/StatsBar";
import { Button } from "@/components/ui/button";

export default function LessonsPage() {
  const course = getCourse();
  const lessons = getLessons();

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-900 via-emerald-800 to-green-900">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-sky-900/80 px-6 py-4 backdrop-blur-md">
        <Link href="/">
          <span className="text-2xl font-bold text-white">Pytholingo</span>
        </Link>
        <div className="flex items-center gap-4">
          <StatsBar />
          <Link href="/overworld">
            <Button variant="outline" className="border-white/30 text-white">
              Сюжетная игра
            </Button>
          </Link>
        </div>
      </header>

      <main className="px-4 pb-12">
        <div className="mx-auto mb-4 max-w-lg pt-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-white">{course.title}</h1>
          <p className="text-sky-100">
            Учите Python короткими уроками — как в Duolingo
          </p>
        </div>

        <LessonMap lessons={lessons} />
      </main>
    </div>
  );
}
