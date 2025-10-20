import type { AgentConfig, AgentResponse } from '../base/agent-config';
import type { ISpearAgent, SpearAgentInput, SpearAgentOutput } from '../interfaces/spear-agent';
/**
 * Mock SPEAR Agent para testing y desarrollo
 */
export declare class MockSpearAgent implements ISpearAgent {
    generate(input: SpearAgentInput, _config?: AgentConfig): Promise<AgentResponse<SpearAgentOutput>>;
}
//# sourceMappingURL=mock-spear-agent.d.ts.map