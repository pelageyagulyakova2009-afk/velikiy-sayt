import type { CompletionRequest, TutorProvider } from "./types";

export function createDeepSeekProvider(): TutorProvider | null {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) return null;

  return {
    name: "deepseek",
    async complete(request: CompletionRequest): Promise<string> {
      const res = await fetch("https://api.deepseek.com/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages: request.messages,
          max_tokens: request.maxTokens ?? 400,
          temperature: request.temperature ?? 0.6,
        }),
      });

      if (!res.ok) {
        const err = await res.text();
        throw new Error(`DeepSeek: ${res.status} ${err}`);
      }

      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const content = data.choices?.[0]?.message?.content;
      if (!content) throw new Error("DeepSeek: empty response");
      return content;
    },
  };
}
