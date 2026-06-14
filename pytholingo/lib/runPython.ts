export interface ExecuteResult {
  output?: string;
  variables?: Record<string, unknown>;
  error?: boolean;
  detail?: string;
  message?: string;
}

export async function executePython(code: string): Promise<ExecuteResult> {
  const response = await fetch("/api/execute", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code }),
  });

  const result: ExecuteResult = await response.json();

  if (!response.ok) {
    return {
      output: result.detail || result.output || "Ошибка сервера",
      error: true,
      variables: {},
    };
  }

  return result;
}

export function formatExecuteOutput(result: ExecuteResult): string {
  if (result.error) {
    return result.output || result.detail || "Ошибка выполнения";
  }
  return result.output ?? result.detail ?? result.message ?? "";
}
