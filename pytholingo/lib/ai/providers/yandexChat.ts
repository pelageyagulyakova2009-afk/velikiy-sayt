import type { CompletionRequest, TutorProvider } from "./types";
import { getYandexCredentials, resolveYandexModelUri } from "./yandexModel";
import { extractYandexText, isTruncatedFinishReason } from "./yandexResponse";

/**
 * OpenAI-compatible Yandex AI Studio chat API.
 * @see https://ai.api.cloud.yandex.net/v1
 */
export function createYandexChatProvider(): TutorProvider | null {
  const creds = getYandexCredentials();
  if (!creds) return null;

  const modelUri = resolveYandexModelUri(creds.folderId);

  return {
    name: "yandex_chat",
    async complete(request: CompletionRequest): Promise<string> {
      let lastPayload: unknown;

      const maxTokens = request.maxTokens ?? 700;

      for (let attempt = 0; attempt < 2; attempt++) {
        const tokens = attempt === 0 ? maxTokens : Math.min(1200, maxTokens + 400);
        const res = await fetch(
          "https://ai.api.cloud.yandex.net/v1/chat/completions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Api-Key ${creds.apiKey}`,
              "x-folder-id": creds.folderId,
            },
            body: JSON.stringify({
              model: modelUri,
              messages: request.messages.map((m) => ({
                role: m.role,
                content: m.content,
              })),
              max_tokens: tokens,
              temperature: request.temperature ?? 0.5,
            }),
          }
        );

        if (!res.ok) {
          const err = await res.text();
          throw new Error(`YandexChat: ${res.status} ${err}`);
        }

        const data = await res.json();
        lastPayload = data;
        const text = extractYandexText(data);
        const truncated = isTruncatedFinishReason(data);
        if (text && !truncated) return text;
        if (text && attempt === 1) return text;
      }

      console.error(
        "[tutor] YandexChat empty response payload:",
        JSON.stringify(lastPayload).slice(0, 500)
      );
      throw new Error("YandexChat: empty response");
    },
  };
}
