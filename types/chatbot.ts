export type Platform = "Copilot" | "ChatGPT" | "Gemini";

export interface Chatbot {
  id: string;
  name: string;
  platform: Platform;
  description: string;
  instruction: string;
  documents: string[];
  settings: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
  };
  url: string;
}
