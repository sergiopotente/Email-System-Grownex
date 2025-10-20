"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockClassifierAgent = void 0;
/**
 * Mock Classifier Agent para testing y desarrollo
 */
class MockClassifierAgent {
    async classify(input, _config) {
        const startTime = Date.now();
        const bodyLower = input.email_body.toLowerCase();
        // Clasificación simple basada en keywords
        let intent;
        let confidence;
        let reasoning;
        if (bodyLower.includes('interested') &&
            (bodyLower.includes('but') || bodyLower.includes('however'))) {
            intent = 'interested_no_time';
            confidence = 0.85;
            reasoning = 'Lead shows interest but mentions timing constraints';
        }
        else if (bodyLower.includes('more information') ||
            bodyLower.includes('tell me more') ||
            bodyLower.includes('can you explain')) {
            intent = 'needs_info';
            confidence = 0.8;
            reasoning = 'Lead requests additional information';
        }
        else if (bodyLower.includes('link') ||
            bodyLower.includes('demo') ||
            bodyLower.includes('calendar')) {
            intent = 'asks_link';
            confidence = 0.9;
            reasoning = 'Lead explicitly asks for link/demo/calendar';
        }
        else if (bodyLower.includes('team') ||
            bodyLower.includes('colleague') ||
            bodyLower.includes('forward')) {
            intent = 'stakeholder_loop';
            confidence = 0.75;
            reasoning = 'Lead mentions involving other stakeholders';
        }
        else if (bodyLower.includes('out of office') ||
            bodyLower.includes('vacation') ||
            bodyLower.includes('unavailable')) {
            intent = 'ooo';
            confidence = 0.95;
            reasoning = 'Out of office detected';
        }
        else if (bodyLower.includes('not interested') ||
            bodyLower.includes('no thanks') ||
            bodyLower.includes('not relevant')) {
            intent = 'disqualified';
            confidence = 0.85;
            reasoning = 'Lead explicitly declines interest';
        }
        else {
            intent = 'low_intent';
            confidence = 0.6;
            reasoning = 'Unable to determine clear intent';
        }
        // Extraer slots (fechas/horarios)
        const dateMatch = bodyLower.match(/(monday|tuesday|wednesday|thursday|friday|next week)/);
        const timeMatch = bodyLower.match(/(\d{1,2}:\d{2}|morning|afternoon)/);
        const extracted_slots = {
            preferred_date: dateMatch ? dateMatch[0] : undefined,
            preferred_time: timeMatch ? timeMatch[0] : undefined,
            timezone: bodyLower.includes('est')
                ? 'EST'
                : bodyLower.includes('pst')
                    ? 'PST'
                    : undefined,
            additional_context: intent === 'stakeholder_loop'
                ? 'Needs to involve team'
                : undefined,
        };
        const classification = {
            intent,
            confidence,
            reasoning,
            extracted_slots,
        };
        const latency_ms = Date.now() - startTime;
        return {
            data: { classification },
            usage: {
                prompt_tokens: 300,
                completion_tokens: 150,
                total_tokens: 450,
            },
            latency_ms,
        };
    }
}
exports.MockClassifierAgent = MockClassifierAgent;
//# sourceMappingURL=mock-classifier-agent.js.map