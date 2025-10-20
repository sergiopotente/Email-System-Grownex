"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockSpearAgent = void 0;
/**
 * Mock SPEAR Agent para testing y desarrollo
 */
class MockSpearAgent {
    async generate(input, _config) {
        const startTime = Date.now();
        // Generar evidence mock basado en sources habilitadas
        const evidence = [];
        if (input.use_linkedin !== false && input.lead.linkedin_url) {
            evidence.push({
                source: 'linkedin',
                url: input.lead.linkedin_url,
                snippet: `${input.lead.first_name} has experience in ${input.lead.title || 'their role'} with focus on operational efficiency and team scaling.`,
            });
        }
        if (input.use_company_website !== false && input.lead.website) {
            evidence.push({
                source: 'company_website',
                url: input.lead.website,
                snippet: `${input.lead.company || 'The company'} is focused on growth and appears to be investing in technology solutions to improve their ${input.lead.industry || 'operations'}.`,
            });
        }
        if (input.use_news) {
            evidence.push({
                source: 'news',
                url: 'https://example.com/news',
                snippet: `Recent industry trends show companies in ${input.lead.industry || 'this sector'} are prioritizing automation and efficiency gains.`,
            });
        }
        // Generar pain hypothesis
        const pain = `As ${input.lead.title || 'a leader'} at ${input.lead.company || 'their company'}, likely facing challenges with manual processes and scaling operations efficiently.`;
        const hypothesis = `Could benefit from automation solutions that reduce operational overhead and free up team capacity for strategic work.`;
        // Micro case
        const micro_case = {
            kpi: 'Time saved on manual tasks',
            current_state: 'Estimated 15-20 hours/week on repetitive work',
            potential_impact: 'Could save 50-60% through automation',
        };
        const confidence = 0.75;
        const spear = {
            lead_id: input.lead.id,
            evidence,
            pain,
            hypothesis,
            micro_case,
            confidence,
        };
        const latency_ms = Date.now() - startTime;
        return {
            data: { spear },
            usage: {
                prompt_tokens: 500,
                completion_tokens: 250,
                total_tokens: 750,
            },
            latency_ms,
        };
    }
}
exports.MockSpearAgent = MockSpearAgent;
//# sourceMappingURL=mock-spear-agent.js.map