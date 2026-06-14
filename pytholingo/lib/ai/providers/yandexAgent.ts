import type { TutorProvider } from "./types";
import { createYandexChatProvider } from "./yandexChat";
import { getYandexCredentials } from "./yandexModel";

/**
 * Text agent from Yandex AI Studio.
 * Agent instructions live in the studio; requests go through the chat API.
 */
export function createYandexAgentProvider(): TutorProvider | null {
  const creds = getYandexCredentials();
  const agentId = process.env.YANDEX_AGENT_ID?.trim();
  if (!creds || !agentId) return null;

  const chat = createYandexChatProvider();
  if (!chat) return null;

  return {
    name: "yandex_agent",
    complete: (request) => chat.complete(request),
  };
}
