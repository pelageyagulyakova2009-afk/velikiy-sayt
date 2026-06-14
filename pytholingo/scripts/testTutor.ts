import { readFileSync, existsSync } from "fs";
import { resolve } from "path";
import { runPelageyaTutor } from "../lib/ai/tutorService";
import { getTutorProvider } from "../lib/ai/providers";
import { answerOfflineQuestion } from "../lib/ai/offlineAnswers";

function loadEnv() {
  for (const file of [".env.local", ".env"]) {
    const path = resolve(process.cwd(), file);
    if (!existsSync(path)) continue;
    for (const line of readFileSync(path, "utf8").split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      const value = trimmed.slice(eq + 1).trim();
      if (!process.env[key]) process.env[key] = value;
    }
  }
}

async function main() {
  loadEnv();

  const provider = getTutorProvider();
  console.log("Provider:", provider?.name ?? "none (offline)");

  const offline = answerOfflineQuestion(
    "какая команда в питоне похожа на scanf"
  );
  console.log("\n[offline ask] scanf →", offline);

  const cases = [
    {
      label: "ask: array vs list",
      req: {
        mode: "ask" as const,
        levelId: 1,
        userCode: "",
        userQuestion: "чем отличается массив от списка",
        hintLevel: 1 as const,
        checkpointIndex: 0,
        sessionKey: "test-session-4",
      },
    },
    {
      label: "ask: casual insult",
      req: {
        mode: "ask" as const,
        levelId: 1,
        userCode: "",
        userQuestion: "ты душнила",
        hintLevel: 1 as const,
        checkpointIndex: 0,
        sessionKey: "test-session-3",
      },
    },
    {
      label: "ask: scanf",
      req: {
        mode: "ask" as const,
        levelId: 1,
        userCode: "",
        userQuestion: "какая команда в питоне похожа на scanf",
        hintLevel: 1 as const,
        checkpointIndex: 0,
        sessionKey: "test-session",
      },
    },
    {
      label: "hint: level 1",
      req: {
        mode: "hint" as const,
        levelId: 1,
        userCode: "print()",
        hintLevel: 1 as const,
        checkpointIndex: 0,
        sessionKey: "test-session-2",
      },
    },
  ];

  for (const { label, req } of cases) {
    const result = await runPelageyaTutor(req);
    console.log(`\n[${label}]`);
    console.log("offline:", result.offline ?? false);
    console.log("message:", result.message);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
