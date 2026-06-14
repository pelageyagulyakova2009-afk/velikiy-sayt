/**
 * Проверка данных и сюжетной логики уровня 100.
 * Запуск: npx tsx scripts/verifyLevel100Flow.ts
 */
import { getLevelById } from "../lib/levels";
import {
  LEVEL_100_ENTRY_SAGA,
  LEVEL_100_EXIT_SAGA,
  LEVEL_100_SAGA_ENTER_ID,
  LEVEL_100_SAGA_EXIT_ID,
} from "../data/story/level100Saga";
import {
  SAGA_MILESTONES,
  shouldPlaySagaEnter,
  shouldPlaySagaExit,
} from "../data/story/sagaMilestones";
import { markCutscenesSeen, getStoryState } from "../lib/storyProgress";

let failed = 0;

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error("FAIL:", message);
    failed += 1;
  } else {
    console.log("OK:", message);
  }
}

const level = getLevelById(100);
assert(Boolean(level), "уровень 100 существует в данных");
assert(level?.isCheckpoint === true, "уровень 100 — checkpoint");
assert(
  (level?.checkpointTasks?.length ?? 0) === 5,
  "уровень 100 имеет 5 заданий мини-теста"
);

const allScenes = [...LEVEL_100_ENTRY_SAGA, ...LEVEL_100_EXIT_SAGA];
const ids = new Set<string>();
for (const scene of allScenes) {
  assert(scene.lines.length > 0, `сцена ${scene.id} имеет реплики`);
  assert(!ids.has(scene.id), `уникальный id сцены ${scene.id}`);
  ids.add(scene.id);
  if (scene.panels?.length) {
    assert(
      scene.panels.length >= 2,
      `сцена ${scene.id} имеет Marvel-панели`
    );
  }
  for (const line of scene.lines) {
    assert(line.text.trim().length > 0, `пустая реплика в ${scene.id}`);
  }
}

assert(
  SAGA_MILESTONES[100]?.enterId === LEVEL_100_SAGA_ENTER_ID,
  "saga milestone 100 enter id"
);
assert(
  SAGA_MILESTONES[100]?.exitId === LEVEL_100_SAGA_EXIT_ID,
  "saga milestone 100 exit id"
);

const fresh = getStoryState();
assert(
  shouldPlaySagaEnter(100, fresh.seenCutscenes),
  "сага входа должна играть при чистом прогрессе"
);

const seenAfterEnter = markCutscenesSeen([
  LEVEL_100_SAGA_ENTER_ID,
  "beat_100",
]).seenCutscenes;
assert(
  !shouldPlaySagaEnter(100, seenAfterEnter),
  "сага входа не повторяется после просмотра"
);
assert(
  shouldPlaySagaExit(100, seenAfterEnter),
  "сага выхода должна играть до просмотра exit"
);

const seenAfterExit = [
  ...seenAfterEnter,
  LEVEL_100_SAGA_EXIT_ID,
  "checkpoint_100",
];
assert(
  !shouldPlaySagaExit(100, seenAfterExit),
  "сага выхода не повторяется после просмотра"
);

if (failed > 0) {
  console.error(`\n${failed} проверок провалено`);
  process.exit(1);
}

console.log("\nВсе проверки уровня 100 пройдены.");
