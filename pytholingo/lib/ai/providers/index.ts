import type { CompletionRequest, TutorProvider } from "./types";
import { createYandexAgentProvider } from "./yandexAgent";
import { createYandexChatProvider } from "./yandexChat";
import { createYandexGptProvider } from "./yandexGpt";
import { createDeepSeekProvider } from "./deepseek";

const providerCache: { current: TutorProvider | null } = { current: null };

const factories: Record<string, () => TutorProvider | null> = {
  yandex_agent: createYandexAgentProvider,
  yandex_chat: createYandexChatProvider,
  yandex_gpt: createYandexGptProvider,
  deepseek: createDeepSeekProvider,
};

function getProviderOrder(preferred: string): string[] {
  if (preferred === "deepseek") {
    return ["deepseek", "yandex_chat", "yandex_gpt", "yandex_agent"];
  }
  if (preferred === "yandex_gpt") {
    return ["yandex_gpt", "yandex_chat", "yandex_agent", "deepseek"];
  }
  if (preferred === "yandex_chat") {
    return ["yandex_chat", "yandex_gpt", "yandex_agent", "deepseek"];
  }
  return ["yandex_chat", "yandex_gpt", "yandex_agent", "deepseek"];
}

function buildProvider(preferred: string): TutorProvider | null {
  for (const key of getProviderOrder(preferred)) {
    const p = factories[key]?.();
    if (p) return p;
  }
  return null;
}

export function getTutorProviderChain(): TutorProvider[] {
  const preferred = process.env.AI_TUTOR_PROVIDER ?? "yandex_agent";
  const seen = new Set<string>();
  const chain: TutorProvider[] = [];

  for (const key of getProviderOrder(preferred)) {
    const provider = factories[key]?.();
    if (!provider || seen.has(provider.name)) continue;
    if (
      provider.name === "yandex_agent" &&
      getProviderOrder(preferred).includes("yandex_chat") &&
      factories.yandex_chat()
    ) {
      continue;
    }
    seen.add(provider.name);
    chain.push(provider);
  }

  return chain;
}

export async function completeWithFallback(
  request: CompletionRequest
): Promise<{ text: string; provider: string }> {
  const chain = getTutorProviderChain();
  if (!chain.length) {
    throw new Error("No tutor provider configured");
  }

  let lastError: unknown;
  for (const provider of chain) {
    try {
      const text = await provider.complete(request);
      if (text.trim()) {
        return { text, provider: provider.name };
      }
    } catch (err) {
      lastError = err;
      console.error(`[tutor] ${provider.name}`, err);
    }
  }

  throw lastError ?? new Error("All tutor providers failed");
}

export function getTutorProvider(): TutorProvider | null {
  if (providerCache.current) return providerCache.current;
  const preferred = process.env.AI_TUTOR_PROVIDER ?? "yandex_agent";
  providerCache.current = buildProvider(preferred);
  return providerCache.current;
}

export function isTutorConfigured(): boolean {
  return !!getTutorProvider();
}
