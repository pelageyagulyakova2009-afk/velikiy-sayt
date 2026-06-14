import type { GameLevel } from "@/lib/levels/types";
import type { HackerId } from "@/data/story/hackers";

export interface InfiltrationLevel {
  step: number;
  title: string;
  locationKey: string;
  task: string;
  starterCode: string;
  expectedOutput: string;
  hint: string;
  xpReward: number;
}

export const INFILTRATION_LEVELS: InfiltrationLevel[] = [
  {
    step: 1,
    title: "Проникновение I · Сломай барьер",
    locationKey: "tunnel",
    task: "Хакерская логика: выведи строку «BREACH_OK», чтобы открыть туннель NullReference.",
    starterCode: '# сломай барьер\nprint("???")',
    expectedOutput: "BREACH_OK",
    hint: 'Используй print("BREACH_OK")',
    xpReward: 10,
  },
  {
    step: 2,
    title: "Проникновение II · Подмени лог",
    locationKey: "mainframe",
    task: "Подмени лог: выведи «LOG_SPOOFED», чтобы скрыть следы проникновения.",
    starterCode: '# подмени лог\nmsg = "LOG_SPOOFED"\n# допиши код\n',
    expectedOutput: "LOG_SPOOFED",
    hint: "Добавь print(msg)",
    xpReward: 10,
  },
];

export const INFILTRATION_STEPS = INFILTRATION_LEVELS.length;

export function getInfiltrationLevel(step: number): InfiltrationLevel | undefined {
  return INFILTRATION_LEVELS.find((l) => l.step === step);
}

export function buildInfiltrationGameLevel(
  step: number,
  hackerId: HackerId | null
): GameLevel | null {
  const def = getInfiltrationLevel(step);
  if (!def) return null;

  const hackerLabel = hackerId ?? "veil";

  return {
    id: 10000 + step,
    title: def.title,
    rank: "intermediate",
    xpReward: def.xpReward,
    task: def.task,
    starterCode: def.starterCode,
    expectedOutput: def.expectedOutput,
    hint: def.hint,
    theory: `Режим проникновения · хакер ${hackerLabel}. Задачи с обратной логикой — без штрафа целостности героя.`,
    solution:
      def.expectedOutput === "BREACH_OK"
        ? 'print("BREACH_OK")'
        : 'msg = "LOG_SPOOFED"\nprint(msg)',
    storyDialogue: "NullReference не подозревает. Действуй быстро — cover blown растёт при ошибках.",
    helper: "none",
    tensionFactor: "danger",
  };
}

export function getInfiltrationRoute(step: number): string {
  return `/game/infiltration/${step}`;
}
