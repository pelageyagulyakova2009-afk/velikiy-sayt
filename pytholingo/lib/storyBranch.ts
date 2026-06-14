import type { StoryBranch } from "@/lib/storyProgress";
import type { GameLevel } from "@/lib/levels/types";
import { BRANCH_LEVEL_PATCHES } from "@/data/story/branchLevelPatches";

export function applyBranchToLevel(
  level: GameLevel,
  branch: StoryBranch
): GameLevel {
  if (!branch) return level;
  const patch = BRANCH_LEVEL_PATCHES[`${level.id}_${branch}`];
  if (!patch) return level;
  return { ...level, ...patch };
}
