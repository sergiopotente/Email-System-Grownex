import type { IntentClassification } from '@platform/contracts';

import type { AgentConfig, AgentResponse } from '../base/agent-config';
/**
 * Classifier Agent: clasifica intent de respuestas inbound
 *
 * Intents:
 * - interested_no_time: Interesado pero sin tiempo
 * - needs_info: Necesita más información
 * - asks_link: Pide link/demo
 * - stakeholder_loop: Necesita involucrar otros
 * - ooo: Out of office
 * - low_intent: Bajo interés
 * - disqualified: No califica
 *
 * Extrae también:
 * - preferred_date
 * - preferred_time
 * - timezone
 * - additional_context
 */
export interface ClassifierInput {
    email_body: string;
    email_subject?: string;
    conversation_history?: string[];
}
export interface ClassifierOutput {
    classification: IntentClassification;
}
export interface IClassifierAgent {
    classify(input: ClassifierInput, config?: AgentConfig): Promise<AgentResponse<ClassifierOutput>>;
}
//# sourceMappingURL=classifier-agent.d.ts.map