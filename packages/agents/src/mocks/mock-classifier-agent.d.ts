import type { AgentConfig, AgentResponse } from '../base/agent-config';
import type { IClassifierAgent, ClassifierInput, ClassifierOutput } from '../interfaces/classifier-agent';
/**
 * Mock Classifier Agent para testing y desarrollo
 */
export declare class MockClassifierAgent implements IClassifierAgent {
    classify(input: ClassifierInput, _config?: AgentConfig): Promise<AgentResponse<ClassifierOutput>>;
}
//# sourceMappingURL=mock-classifier-agent.d.ts.map