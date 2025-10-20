import type { AgentConfig, AgentResponse } from '../base/agent-config';
import type { IQualityGateAgent, QualityGateInput, QualityGateOutput } from '../interfaces/quality-gate-agent';
/**
 * Mock Quality Gate Agent para testing y desarrollo
 */
export declare class MockQualityGateAgent implements IQualityGateAgent {
    validate(input: QualityGateInput, _config?: AgentConfig): Promise<AgentResponse<QualityGateOutput>>;
}
//# sourceMappingURL=mock-quality-gate-agent.d.ts.map