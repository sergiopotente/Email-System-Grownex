import type { Lead, Spear } from '@platform/contracts';

import type { AgentConfig, AgentResponse } from '../base/agent-config';
/**
 * SPEAR Agent: genera research personalizado
 *
 * Inputs:
 * - Lead data (company, title, linkedin, website)
 * - Sources habilitadas (linkedin, website, news)
 *
 * Outputs:
 * - Evidence (source, url, snippet)
 * - Pain identificado
 * - Hypothesis de valor
 * - Micro-case con KPI
 * - Confidence score (0-1)
 */
export interface SpearAgentInput {
    lead: Lead;
    use_linkedin?: boolean;
    use_company_website?: boolean;
    use_news?: boolean;
}
export interface SpearAgentOutput {
    spear: Omit<Spear, 'id' | 'created_at'>;
}
export interface ISpearAgent {
    generate(input: SpearAgentInput, config?: AgentConfig): Promise<AgentResponse<SpearAgentOutput>>;
}
//# sourceMappingURL=spear-agent.d.ts.map