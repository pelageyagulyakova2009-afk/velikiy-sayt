export function getYandexCredentials(): {
  apiKey: string;
  folderId: string;
} | null {
  const apiKey = process.env.YANDEX_API_KEY?.trim();
  const folderId = process.env.YANDEX_FOLDER_ID?.trim();
  if (!apiKey || !folderId) return null;
  return { apiKey, folderId };
}

/** modelUri must use the same folder_id as x-folder-id header */
export function resolveYandexModelUri(folderId: string): string {
  const raw = process.env.YANDEX_GPT_MODEL?.trim();
  if (raw && raw.includes(folderId)) {
    return raw;
  }

  const modelName =
    raw?.match(/gpt:\/\/[^/]+\/([^/]+)/)?.[1] ?? "yandexgpt-lite";

  return `gpt://${folderId}/${modelName}/latest`;
}
