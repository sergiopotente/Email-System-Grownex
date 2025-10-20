/**
 * Configuration base para agentes de IA
 */

export interface AgentConfig {
  provider: 'openai' | 'anthropic' | 'mock';
  model?: string;
  temperature?: number;
  maxTokens?: number;
  timeout?: number;
  apiKey?: string;
}

export const defaultConfig: AgentConfig = {
  provider: 'mock',
  temperature: 0.7,
  maxTokens: 1000,
  timeout: 30000,
};

export interface AgentResponse<T> {
  data: T;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
  latency_ms: number;
}

