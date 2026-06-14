import { NextRequest, NextResponse } from "next/server";
import { spawn } from "child_process";
import path from "path";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  let code: string;

  try {
    const body = await request.json();
    code = body.code;
  } catch {
    return NextResponse.json(
      { output: "Неверный запрос", error: true, variables: {} },
      { status: 400 }
    );
  }

  if (!code || typeof code !== "string") {
    return NextResponse.json(
      { output: "Код не передан", error: true, variables: {} },
      { status: 400 }
    );
  }

  const scriptPath = path.join(process.cwd(), "scripts", "execute_python.py");

  return new Promise<NextResponse>((resolve) => {
    const proc = spawn("python3", [scriptPath], {
      timeout: 15000,
    });

    let stdout = "";
    let stderr = "";

    proc.stdout.on("data", (chunk: Buffer) => {
      stdout += chunk.toString();
    });
    proc.stderr.on("data", (chunk: Buffer) => {
      stderr += chunk.toString();
    });

    proc.on("error", () => {
      resolve(
        NextResponse.json({
          output:
            "Python 3 не найден. Установите Python с https://python.org и перезапустите сервер.",
          error: true,
          variables: {},
        })
      );
    });

    proc.on("close", (exitCode) => {
      if (!stdout.trim()) {
        resolve(
          NextResponse.json({
            output:
              stderr.trim() ||
              `Ошибка выполнения (код ${exitCode ?? "unknown"})`,
            error: true,
            variables: {},
          })
        );
        return;
      }

      try {
        const result = JSON.parse(stdout);
        resolve(NextResponse.json(result));
      } catch {
        resolve(
          NextResponse.json({
            output: stderr || stdout || "Не удалось разобрать ответ",
            error: true,
            variables: {},
          })
        );
      }
    });

    proc.stdin.write(JSON.stringify({ code }));
    proc.stdin.end();
  });
}
