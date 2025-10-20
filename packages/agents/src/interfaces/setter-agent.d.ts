import type { EmailInbound, SetterReplyResponse } from '@platform/contracts';

import type { AgentConfig, AgentResponse } from '../base/agent-config';
/**
 * Setter Agent: genera respuestas para booking meetings
 *
 * Modos:
 * - human: Solo sugerencias
 * - ai_assisted: Draft + review humano
 * - full_ai: Envío automático
 *
 * Inputs:
 * - Email inbound con intent
 * - Preferred dates (opciones de calendario)
 * - Calendar link
 *
 * Outputs:
 * - Draft subject
 * - Draft body con slots
 * - Extracted slots (date_options, time_options, calendar_link)
 */
export interface SetterInput {
    inbound_email: EmailInbound;
    preferred_dates?: string[];
    calendar_link?: string;
    setter_mode: 'human' | 'ai_assisted' | 'full_ai';
}
export interface SetterOutput {
    reply: SetterReplyResponse;
}
export interface ISetterAgent {
    generateReply(input: SetterInput, config?: AgentConfig): Promise<AgentResponse<SetterOutput>>;
}
//# sourceMappingURL=setter-agent.d.ts.map