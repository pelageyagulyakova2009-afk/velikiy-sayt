import fs from "fs";
import path from "path";
import { parse } from "yaml";

export interface LessonChallenge {
  instruction: string;
  code_template: string;
  expected_output: string;
  hints?: string[];
}

export interface Lesson {
  id: string;
  order: number;
  title: string;
  topic: string;
  description: string;
  xp_reward: number;
  route: string;
  unlock_after: string | null;
  pylings_ref?: string;
  challenge?: LessonChallenge;
}

export interface CourseMeta {
  id: string;
  title: string;
  language: string;
}

interface LessonsFile {
  course: CourseMeta;
  lessons: Lesson[];
}

let cached: LessonsFile | null = null;

function resolveLessonsPath(): string {
  const generated = path.join(process.cwd(), "data", "lessons.generated.yaml");
  if (fs.existsSync(generated)) return generated;
  return path.join(process.cwd(), "data", "lessons.yaml");
}

function loadLessonsFile(): LessonsFile {
  if (cached) return cached;
  const filePath = resolveLessonsPath();
  const content = fs.readFileSync(filePath, "utf8");
  const data = parse(content) as LessonsFile;
  data.lessons.sort((a, b) => a.order - b.order);
  cached = data;
  return data;
}

export function getCourse(): CourseMeta {
  return loadLessonsFile().course;
}

export function getLessons(): Lesson[] {
  return loadLessonsFile().lessons;
}

export function getLessonById(id: string): Lesson | undefined {
  return getLessons().find((lesson) => lesson.id === id);
}
