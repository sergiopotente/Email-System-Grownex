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
export declare const defaultConfig: AgentConfig;
export interface AgentResponse<T> {
    data: T;
    usage?: {
        prompt_tokens: number;
        completion_tokens: number;
        total_tokens: number;
    };
    latency_ms: number;
}
//# sourceMappingURL=agent-config.d.ts.map