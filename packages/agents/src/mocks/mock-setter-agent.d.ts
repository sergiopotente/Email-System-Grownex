import type { AgentConfig, AgentResponse } from '../base/agent-config';
import type { ISetterAgent, SetterInput, SetterOutput } from '../interfaces/setter-agent';
/**
 * Mock Setter Agent para testing y desarrollo
 */
export declare class MockSetterAgent implements ISetterAgent {
    generateReply(input: SetterInput, _config?: AgentConfig): Promise<AgentResponse<SetterOutput>>;
}
//# sourceMappingURL=mock-setter-agent.d.ts.map