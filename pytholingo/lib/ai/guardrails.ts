const MAX_LENGTH = 900;
const CODE_BLOCK_RE = /```[\s\S]*?```/g;
const MULTI_LINE_DEF_RE = /def\s+\w+\s*\([^)]*\)\s*:/g;

export function sanitizeTutorResponse(raw: string): string {
  let text = raw.trim();

  text = text.replace(CODE_BLOCK_RE, (block) => {
    const lines = block.replace(/```\w*\n?/, "").replace(/```$/, "").split("\n");
    if (lines.length > 2) {
      return "[код скрыт — попробуй сам!]";
    }
    return block;
  });

  const defMatches = text.match(MULTI_LINE_DEF_RE);
  if (defMatches && defMatches.length > 1) {
    text = text.split("\n").slice(0, 6).join("\n");
    text += "\n…(попробуй дописать сам!)";
  }

  if (text.length > MAX_LENGTH) {
    text = text.slice(0, MAX_LENGTH - 1) + "…";
  }

  return ensureCompleteSentence(text);
}

/** Trim dangling fragments like «…массивы, но» */
export function ensureCompleteSentence(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return trimmed;

  if (/[.!?…»")\]]$/.test(trimmed)) return trimmed;

  const lastStop = Math.max(
    trimmed.lastIndexOf("."),
    trimmed.lastIndexOf("!"),
    trimmed.lastIndexOf("?")
  );
  if (lastStop >= 40) {
    return trimmed.slice(0, lastStop + 1);
  }

  return `${trimmed}…`;
}

export function isResponseSafe(text: string): boolean {
  const lower = text.toLowerCase();
  const banned = ["вот полное решение", "скопируй этот код", "готовый ответ:"];
  return !banned.some((b) => lower.includes(b));
}

/** In-memory rate limit: sessionKey -> { count, resetAt } */
const buckets = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  sessionKey: string,
  maxPerSession: number
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  let bucket = buckets.get(sessionKey);

  if (!bucket || now > bucket.resetAt) {
    bucket = { count: 0, resetAt: now + windowMs };
    buckets.set(sessionKey, bucket);
  }

  if (bucket.count >= maxPerSession) {
    return { allowed: false, remaining: 0 };
  }

  bucket.count += 1;
  return { allowed: true, remaining: maxPerSession - bucket.count };
}

export function getMaxTutorRequests(characterId?: string | null): number {
  const base = Number(process.env.AI_TUTOR_MAX_PER_SESSION ?? "15");
  if (characterId === "zoya") return base + 3;
  return base;
}
