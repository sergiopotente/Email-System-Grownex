import type { QualityGateResult } from '@platform/contracts';

import type { AgentConfig, AgentResponse } from '../base/agent-config';
/**
 * Quality Gate Agent: valida templates según reglas
 *
 * Reglas:
 * - Word count: 60-120 palabras
 * - CTA: Exactamente 1 CTA claro
 * - Links: 0-1 links máximo
 * - Personalization: Variables {{}} usadas
 * - PII: No datos sensibles hardcoded
 * - Tone: Profesional, no agresivo
 *
 * Output:
 * - Overall score (0-1)
 * - Passed boolean
 * - Checks individuales con mensajes
 */
export interface QualityGateInput {
    subject: string;
    body: string;
}
export interface QualityGateOutput {
    result: QualityGateResult;
}
export interface IQualityGateAgent {
    validate(input: QualityGateInput, config?: AgentConfig): Promise<AgentResponse<QualityGateOutput>>;
}
//# sourceMappingURL=quality-gate-agent.d.ts.map