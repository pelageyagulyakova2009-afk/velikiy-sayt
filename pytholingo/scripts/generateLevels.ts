/**
 * Генератор 150 уровней Pytholingo (спиральный курс).
 * Запуск: npm run generate-levels
 */
import fs from "fs";
import path from "path";
import { getLevelSpec, getReviewLevelIds, SPIRAL_MAP } from "./curriculum/spiralMap";
import { getExercise, getExerciseForLevel } from "./curriculum/exerciseBank";
import {
  getStepikLevelTitle,
  getStepikModule,
  STEPIK_BEGINNER_COURSE,
} from "./curriculum/stepikCourse";
import { LEVELS_PER_RANK, TOTAL_LEVELS } from "./curriculum/config";
import { getRank, TOPIC_THEORY_KEY, TOPIC_TITLES } from "./curriculum/topics";
import { getCheckpointIntro } from "../data/story/arcCheckpoints";
import { getStoryDialogue } from "./storyDialogues";
import { getTheoryForTopic, THEORY } from "./theoryContent";
import type { Exercise } from "./curriculum/types";

type TheoryKey = keyof typeof THEORY;

type Rank = "beginner" | "intermediate" | "advanced";

interface GameLevel {
  id: number;
  rank: Rank;
  title: string;
  theory: string;
  task: string;
  starterCode: string;
  expectedOutput: string;
  expectedVariables?: Record<string, unknown>;
  solution: string;
  hint: string;
  tensionFactor: "none" | "warning" | "danger" | "explosion";
  helper: "professor" | "pelageechka" | "none";
  timerSeconds?: number;
  xpReward: number;
  isCheckpoint?: boolean;
  checkpointTasks?: Array<{
    task: string;
    starterCode: string;
    expectedOutput: string;
    expectedVariables?: Record<string, unknown>;
    solution: string;
    hint: string;
  }>;
  storyDialogue: string;
  storyBeatId?: string;
  storyIntro?: string;
  topic?: string;
}

const ROOT = path.join(__dirname, "..");
const OVERRIDES_PATH = path.join(ROOT, "data", "levels", "overrides.json");

const BOSS_LEVELS = new Set([50, 100, 135, 150]);

function getHelper(id: number): GameLevel["helper"] {
  if (id <= LEVELS_PER_RANK * 2) return "professor";
  return "pelageechka";
}

function getTension(id: number): GameLevel["tensionFactor"] {
  if (id >= 125) return "explosion";
  if (id >= LEVELS_PER_RANK * 2 + 1) return "danger";
  if (id >= LEVELS_PER_RANK + 1) return id % 20 === 0 ? "warning" : "none";
  return "none";
}

function getXp(rank: Rank): number {
  if (rank === "beginner") return 10;
  if (rank === "intermediate") return 15;
  return 20;
}

function exerciseToCheckpointTask(ex: Exercise) {
  return {
    task: ex.task,
    starterCode: ex.starterCode,
    expectedOutput: ex.expectedOutput,
    expectedVariables: ex.expectedVariables,
    solution: ex.solution,
    hint: ex.hint,
  };
}

function makeCrisisCheckpointTasks(checkpointId: number): GameLevel["checkpointTasks"] {
  const reviewIds = getReviewLevelIds(checkpointId);
  const crisisIntro = getCheckpointIntro(checkpointId);
  return reviewIds.map((refId, step) => {
    const refSpec = getLevelSpec(refId);
    const ex = getExerciseForLevel(refId, refSpec);
    return exerciseToCheckpointTask({
      ...ex,
      task: `[Кризис ${step + 1}/5 · ${crisisIntro}] ${ex.task}`,
    });
  });
}

function makeFinaleCheckpointTasks(): GameLevel["checkpointTasks"] {
  const finaleIds = [141, 143, 145, 147, 142, 144, 146, 148];
  return finaleIds.map((refId, step) => {
    const refSpec = getLevelSpec(refId);
    const ex = getExerciseForLevel(refId, refSpec);
    return exerciseToCheckpointTask({
      ...ex,
      task: `[Финал ${step + 1}/8 · Страж и Интерпол] ${ex.task}`,
    });
  });
}

function applyExercise(level: GameLevel, ex: Exercise, topic: string, tier: number): void {
  level.task = ex.task;
  level.starterCode = ex.starterCode;
  level.expectedOutput = ex.expectedOutput;
  level.expectedVariables = ex.expectedVariables;
  level.solution = ex.solution;
  level.hint = ex.hint;
  level.topic = topic;

  const theoryKey = TOPIC_THEORY_KEY[topic] ?? topic;
  level.theory = getTheoryForTopic(theoryKey, tier);
  const stepikMod = getStepikModule(level.id);
  if (stepikMod) {
    level.theory += `\n\n---\n📚 **Stepik · ${stepikMod.title}** (${STEPIK_BEGINNER_COURSE.url})`;
  }

  if (ex.title) {
    level.title = ex.title;
  }
}

function buildLevel(id: number, overrides: Record<string, Partial<GameLevel>>): GameLevel {
  const rank = getRank(id);
  const spec = getLevelSpec(id);
  const inRank =
    rank === "beginner"
      ? id
      : rank === "intermediate"
        ? id - LEVELS_PER_RANK
        : id - LEVELS_PER_RANK * 2;
  const isCheckpoint = spec.isCheckpoint === true;

  const level: GameLevel = {
    id,
    rank,
    title: getStepikLevelTitle(
      id,
      TOPIC_TITLES[spec.topic] ?? spec.topic,
      inRank
    ),
    theory: "",
    task: "",
    starterCode: "",
    expectedOutput: "",
    solution: "",
    hint: "",
    tensionFactor: getTension(id),
    helper: getHelper(id),
    xpReward: getXp(rank),
    topic: spec.topic,
    storyDialogue: getStoryDialogue(id, rank, spec.topic),
    storyBeatId: id % 5 === 0 ? `beat_${id}` : undefined,
  };

  if (isCheckpoint) {
    level.isCheckpoint = true;
    level.title = id === 150 ? `Финал · Страж и Интерпол` : `Кризис · уровень ${id}`;
    level.checkpointTasks =
      id === 150 ? makeFinaleCheckpointTasks() : makeCrisisCheckpointTasks(id);
    level.storyDialogue = `Пелагея: «${getCheckpointIntro(id)} ${
      id === 150
        ? "Восемь мини-проектов — финал лаборатории!"
        : "Пять сюжетных шагов — закрой кризис!"
    }»`;
    const firstReview = getReviewLevelIds(id)[0];
    const refSpec = getLevelSpec(firstReview);
    const theoryKey = TOPIC_THEORY_KEY[refSpec.topic] ?? refSpec.topic;
    level.theory = getTheoryForTopic(theoryKey, refSpec.tier);
    level.topic = "checkpoint";
  } else {
    const ex = getExerciseForLevel(id, spec);
    applyExercise(level, ex, spec.topic, spec.tier);
  }

  if (BOSS_LEVELS.has(id)) {
    level.timerSeconds = 180;
    if (!isCheckpoint) {
      level.title = `Босс-уровень ${id}`;
    }
    if (spec.topic === "boss_combo" || BOSS_LEVELS.has(id)) {
      const bossEx = getExercise(
        { topic: "boss_combo", tier: spec.tier, variant: spec.variant },
        id
      );
      if (!isCheckpoint) {
        applyExercise(level, bossEx, "boss_combo", spec.tier);
      }
    }
  }

  const ov = overrides[String(id)] as Partial<GameLevel> & { theoryTopic?: TheoryKey };
  if (ov) {
    if (ov.theoryTopic && THEORY[ov.theoryTopic]) {
      level.theory = THEORY[ov.theoryTopic];
    }
    const { theoryTopic: _t, ...rest } = ov;
    Object.assign(level, rest);
    if (ov.storyIntro && !ov.storyDialogue) {
      level.storyDialogue = ov.storyIntro;
    }
  }

  return level;
}

function generateRange(start: number, end: number, overrides: Record<string, Partial<GameLevel>>): GameLevel[] {
  const levels: GameLevel[] = [];
  for (let id = start; id <= end; id++) {
    levels.push(buildLevel(id, overrides));
  }
  return levels;
}

function generateLessonsYaml(levels: GameLevel[]): string {
  const lines = [
    "course:",
    "  id: pytholingo-150",
    "  title: Pytholingo — 150 уровней",
    "  language: python",
    "lessons:",
  ];

  for (const l of levels) {
    const unlock = l.id === 1 ? null : `level-${l.id - 1}`;
    lines.push(`  - id: level-${l.id}`);
    lines.push(`    order: ${l.id}`);
    lines.push(`    title: "${l.title.replace(/"/g, '\\"')}"`);
    lines.push(`    topic: ${l.topic ?? "python"}`);
    lines.push(`    description: "${l.task.replace(/"/g, '\\"').slice(0, 80)}"`);
    lines.push(`    xp_reward: ${l.xpReward}`);
    lines.push(`    route: /game/${l.id}`);
    lines.push(`    unlock_after: ${unlock ? unlock : "null"}`);
  }

  return lines.join("\n") + "\n";
}

function main() {
  if (SPIRAL_MAP.length !== TOTAL_LEVELS) {
    throw new Error(`SPIRAL_MAP must have ${TOTAL_LEVELS} entries, got ${SPIRAL_MAP.length}`);
  }

  const overrides = JSON.parse(fs.readFileSync(OVERRIDES_PATH, "utf8")) as Record<
    string,
    Partial<GameLevel>
  >;

  const beginner = generateRange(1, LEVELS_PER_RANK, overrides);
  const intermediate = generateRange(LEVELS_PER_RANK + 1, LEVELS_PER_RANK * 2, overrides);
  const advanced = generateRange(LEVELS_PER_RANK * 2 + 1, TOTAL_LEVELS, overrides);
  const all = [...beginner, ...intermediate, ...advanced];

  const outDir = path.join(ROOT, "data", "levels");
  fs.mkdirSync(outDir, { recursive: true });

  fs.writeFileSync(path.join(outDir, "beginner.json"), JSON.stringify(beginner, null, 2), "utf8");
  fs.writeFileSync(
    path.join(outDir, "intermediate.json"),
    JSON.stringify(intermediate, null, 2),
    "utf8"
  );
  fs.writeFileSync(path.join(outDir, "advanced.json"), JSON.stringify(advanced, null, 2), "utf8");

  fs.writeFileSync(
    path.join(ROOT, "data", "lessons.generated.yaml"),
    generateLessonsYaml(all),
    "utf8"
  );

  console.log(`Сгенерировано ${all.length} уровней (спиральный курс).`);
  console.log(`  beginner: ${beginner.length}`);
  console.log(`  intermediate: ${intermediate.length}`);
  console.log(`  advanced: ${advanced.length}`);
}

main();
