export type TutorMode = "hint" | "explain_theory" | "ask";

export interface CompletionMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface CompletionRequest {
  messages: CompletionMessage[];
  maxTokens?: number;
  temperature?: number;
}

export interface TutorProvider {
  name: string;
  complete(request: CompletionRequest): Promise<string>;
}
