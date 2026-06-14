import { NextRequest, NextResponse } from "next/server";
import { runPelageyaTutor } from "@/lib/ai/tutorService";
import type { TutorMode } from "@/lib/ai/providers/types";

export const runtime = "nodejs";

function getSessionKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() ?? "local";
  const cookie = request.cookies.get("pytholingo_tutor_sid")?.value;
  return cookie ?? ip;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const levelId = Number(body.levelId);
    const mode = body.mode as TutorMode;
    const userCode = typeof body.userCode === "string" ? body.userCode : "";
    const lastOutput =
      typeof body.lastOutput === "string" ? body.lastOutput : undefined;
    const userQuestion =
      typeof body.userQuestion === "string" ? body.userQuestion : undefined;
    const hintLevel = [1, 2, 3].includes(body.hintLevel)
      ? (body.hintLevel as 1 | 2 | 3)
      : 1;
    const checkpointIndex = Number.isFinite(body.checkpointIndex)
      ? Number(body.checkpointIndex)
      : 0;
    const characterId =
      typeof body.characterId === "string" ? body.characterId : null;

    if (!Number.isFinite(levelId) || levelId < 1 || levelId > 150) {
      return NextResponse.json({ error: "Неверный уровень" }, { status: 400 });
    }

    if (!["hint", "explain_theory", "ask"].includes(mode)) {
      return NextResponse.json({ error: "Неверный режим" }, { status: 400 });
    }

    if (mode === "ask" && !userQuestion?.trim()) {
      return NextResponse.json({ error: "Нет вопроса" }, { status: 400 });
    }

    const result = await runPelageyaTutor({
      mode,
      levelId,
      userCode,
      lastOutput,
      userQuestion,
      hintLevel,
      checkpointIndex,
      sessionKey: getSessionKey(request),
      characterId,
    });

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Ошибка помощника", message: "Попробуй статичную подсказку." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const configured =
    !!process.env.YANDEX_API_KEY ||
    !!process.env.DEEPSEEK_API_KEY;
  return NextResponse.json({ available: configured });
}
