import {
  buildTutorContextBlock,
  getFallbackHint,
  getOfflinePelageyaMessage,
  type TutorMode,
} from "./buildTutorContext";
import {
  checkRateLimit,
  getMaxTutorRequests,
  isResponseSafe,
  sanitizeTutorResponse,
} from "./guardrails";
import { buildUserPrompt, getPelageyaSystemPrompt } from "./prompts/pelageya";
import { completeWithFallback, getTutorProvider } from "./providers";

export interface TutorRequest {
  mode: TutorMode;
  levelId: number;
  userCode: string;
  lastOutput?: string;
  userQuestion?: string;
  hintLevel?: 1 | 2 | 3;
  checkpointIndex?: number;
  sessionKey: string;
  characterId?: string | null;
}

export interface TutorResponse {
  message: string;
  hintLevel: number;
  offline?: boolean;
  remaining?: number;
}

export async function runPelageyaTutor(
  req: TutorRequest
): Promise<TutorResponse> {
  const hintLevel = Math.min(3, Math.max(1, req.hintLevel ?? 1));
  const maxRequests = getMaxTutorRequests(req.characterId);
  const rate = checkRateLimit(req.sessionKey, maxRequests);

  if (!rate.allowed) {
    return {
      message:
        "Я немного устала от вопросов на этот час. Загляни в справку или попробуй статичную подсказку!",
      hintLevel,
      offline: true,
      remaining: 0,
    };
  }

  const provider = getTutorProvider();
  if (!provider) {
    return {
      message: getOfflinePelageyaMessage(
        req.levelId,
        req.mode,
        req.checkpointIndex ?? 0,
        hintLevel,
        req.userQuestion
      ),
      hintLevel,
      offline: true,
      remaining: rate.remaining,
    };
  }

  const contextBlock = buildTutorContextBlock({
    levelId: req.levelId,
    userCode: req.userCode,
    lastOutput: req.lastOutput,
    hintLevel,
    checkpointIndex: req.checkpointIndex,
  });

  const systemPrompt = getPelageyaSystemPrompt(req.mode, hintLevel);
  const userPrompt = buildUserPrompt(contextBlock, req.mode, req.userQuestion);

  const maxTokens =
    req.mode === "ask" ? 800 : req.mode === "explain_theory" ? 900 : 500;

  const completionRequest = {
    messages: [
      { role: "system" as const, content: systemPrompt },
      { role: "user" as const, content: userPrompt },
    ],
    maxTokens,
    temperature: 0.55,
  };

  try {
    const { text: raw } = await completeWithFallback(completionRequest);

    let message = sanitizeTutorResponse(raw);
    if (!isResponseSafe(message)) {
      message = getFallbackHint(req.levelId, req.checkpointIndex ?? 0);
    }

    return {
      message,
      hintLevel,
      remaining: rate.remaining,
    };
  } catch (err) {
    console.error("[tutor] all providers failed", err);
    return {
      message: getOfflinePelageyaMessage(
        req.levelId,
        req.mode,
        req.checkpointIndex ?? 0,
        hintLevel,
        req.userQuestion,
        true
      ),
      hintLevel,
      offline: true,
      remaining: rate.remaining,
    };
  }
}
