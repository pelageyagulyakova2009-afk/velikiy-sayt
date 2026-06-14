import type { Exercise, LevelSpec, Tier } from "./types";
import { getRank } from "./topics";
import { getBeginnerExercise } from "./exercises/beginner";
import { getIntermediateExercise } from "./exercises/intermediate";
import { getAdvancedExercise } from "./exercises/advanced";
import { getHardModeExercise } from "./exercises/hardModes";
import { ex } from "./exercises/helpers";
import { frameTaskWithStory } from "./storyTasks";
import { tryStoryLongExercise } from "./storyExerciseTemplates";
import { getEffectiveTier, padSolutionToTarget } from "./codeProgression";

export function getExercise(
  spec: LevelSpec,
  levelId: number
): Exercise {
  const { topic, variant, exerciseMode = "write" } = spec;
  const tier = getEffectiveTier(levelId);
  const rank = getRank(levelId);

  const longStory = tryStoryLongExercise(levelId, topic);
  if (longStory) return longStory;

  if (topic === "checkpoint") {
    return ex(
      "Мини-проверка: выполни три задания по очереди.",
      "# checkpoint\n",
      "\n",
      "pass",
      "Читай задания в панели checkpoint."
    );
  }

  if (rank === "beginner") {
    const hard = getHardModeExercise(
      "beginner",
      exerciseMode,
      topic,
      tier,
      levelId
    );
    if (hard) return hard;
    return getBeginnerExercise(topic, tier, variant, levelId);
  }
  if (rank === "intermediate") {
    return getIntermediateExercise(topic, tier, variant, levelId, exerciseMode);
  }
  return getAdvancedExercise(topic, tier, variant, levelId, exerciseMode);
}

function wrapUnique(levelId: number, exercise: Exercise): Exercise {
  const padded = padSolutionToTarget(
    exercise.solution,
    exercise.starterCode,
    levelId
  );
  return {
    ...exercise,
    ...padded,
    task: frameTaskWithStory(levelId, exercise.task),
  };
}

export function getExerciseForLevel(
  levelId: number,
  spec: LevelSpec
): Exercise {
  return wrapUnique(levelId, getExercise(spec, levelId));
}
