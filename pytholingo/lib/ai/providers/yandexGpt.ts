import type { CompletionRequest, TutorProvider } from "./types";
import { getYandexCredentials, resolveYandexModelUri } from "./yandexModel";
import { extractYandexText } from "./yandexResponse";

export function createYandexGptProvider(): TutorProvider | null {
  const creds = getYandexCredentials();
  if (!creds) return null;

  const model = resolveYandexModelUri(creds.folderId);

  return {
    name: "yandex_gpt",
    async complete(request: CompletionRequest): Promise<string> {
      const messages = request.messages.map((m) => ({
        role: m.role,
        text: m.content,
      }));

      const res = await fetch(
        "https://llm.api.cloud.yandex.net/foundationModels/v1/completion",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Api-Key ${creds.apiKey}`,
            "x-folder-id": creds.folderId,
          },
          body: JSON.stringify({
            modelUri: model,
            completionOptions: {
              stream: false,
              temperature: request.temperature ?? 0.5,
              maxTokens: String(request.maxTokens ?? 400),
            },
            messages,
          }),
        }
      );

      if (!res.ok) {
        const err = await res.text();
        throw new Error(`YandexGPT: ${res.status} ${err}`);
      }

      const data = await res.json();
      const text = extractYandexText(data);
      if (!text) throw new Error("YandexGPT: empty response");
      return text;
    },
  };
}
