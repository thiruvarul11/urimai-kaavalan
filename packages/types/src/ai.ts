export interface AIProviderResponse {
  content: string;
  confidenceScore: number;
  sources: string[];
  disclaimer: string;
  isMock: boolean;
  statusMessage: string;
}

export interface RAGQueryResult {
  query: string;
  matchedChunks: Array<{
    documentId: string;
    section: string;
    text: string;
    score: number;
  }>;
  summary: string;
  disclaimer: string;
  isMock: boolean;
}

export interface SpeechToTextResult {
  transcript: string;
  language: 'ta' | 'en';
  confidence: number;
  isMock: boolean;
}

export interface TextToSpeechResult {
  audioUrl: string;
  durationSeconds: number;
  isMock: boolean;
}

export interface AIProvider {
  generateDraft(prompt: string, context?: Record<string, unknown>): Promise<AIProviderResponse>;
}

export interface RAGProvider {
  searchCorpus(query: string, limit?: number): Promise<RAGQueryResult>;
}

export interface EmbeddingProvider {
  generateEmbeddings(text: string): Promise<number[]>;
}

export interface SpeechToTextProvider {
  transcribeAudio(audioBuffer: Buffer, language?: string): Promise<SpeechToTextResult>;
}

export interface TextToSpeechProvider {
  synthesizeSpeech(text: string, language?: string): Promise<TextToSpeechResult>;
}
