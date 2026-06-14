export function extractYandexText(data: unknown): string | null {
  if (!data || typeof data !== "object") return null;
  const root = data as Record<string, unknown>;

  const choices = root.choices as Array<Record<string, unknown>> | undefined;
  const firstChoice = choices?.[0];
  if (firstChoice) {
    const message = firstChoice.message as Record<string, unknown> | undefined;
    const fromMessage =
      extractContent(message?.content) ??
      pickString(message?.text) ??
      extractContent(message?.reasoning_content);
    if (fromMessage) return fromMessage;

    const delta = firstChoice.delta as Record<string, unknown> | undefined;
    const fromDelta =
      extractContent(delta?.content) ?? pickString(delta?.text);
    if (fromDelta) return fromDelta;

    const fromChoice = pickString(firstChoice.text);
    if (fromChoice) return fromChoice;
  }

  const result = root.result as Record<string, unknown> | undefined;
  const alternative = (
    result?.alternatives as Array<Record<string, unknown>> | undefined
  )?.[0];
  const fromAlt = pickString(
    (alternative?.message as Record<string, unknown> | undefined)?.text
  );
  if (fromAlt) return fromAlt;

  const output = root.output as Record<string, unknown> | undefined;
  const fromOutput =
    pickString(output?.text) ?? extractContent(output?.content);
  if (fromOutput) return fromOutput;

  return pickString(root.text);
}

export function isTruncatedFinishReason(data: unknown): boolean {
  if (!data || typeof data !== "object") return false;
  const root = data as Record<string, unknown>;
  const choice = (root.choices as Array<Record<string, unknown>> | undefined)?.[0];
  const reason = choice?.finish_reason ?? choice?.finishReason;
  return reason === "length";
}

function extractContent(value: unknown): string | null {
  if (typeof value === "string") return pickString(value);

  if (Array.isArray(value)) {
    const parts = value
      .map((part) => {
        if (typeof part === "string") return part;
        if (!part || typeof part !== "object") return "";
        const record = part as Record<string, unknown>;
        if (typeof record.text === "string") return record.text;
        if (typeof record.content === "string") return record.content;
        return "";
      })
      .join("");
    return pickString(parts);
  }

  return null;
}

function pickString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}
