"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockQualityGateAgent = void 0;
/**
 * Mock Quality Gate Agent para testing y desarrollo
 */
class MockQualityGateAgent {
    async validate(input, _config) {
        const startTime = Date.now();
        // Word count check (60-120 palabras)
        const wordCount = input.body.split(/\s+/).length;
        const wordCountCheck = {
            passed: wordCount >= 60 && wordCount <= 120,
            message: wordCount >= 60 && wordCount <= 120
                ? `Word count OK: ${wordCount} palabras`
                : `Word count fuera de rango: ${wordCount} palabras (recomendado: 60-120)`,
        };
        // CTA check (debe tener exactamente 1 CTA)
        const ctaPatterns = [
            /would you be open to/i,
            /are you available/i,
            /can we schedule/i,
            /let me know/i,
            /reply with/i,
        ];
        const ctaCount = ctaPatterns.filter((pattern) => pattern.test(input.body)).length;
        const hasCtaCheck = {
            passed: ctaCount === 1,
            message: ctaCount === 1
                ? 'CTA claro presente'
                : `CTAs encontrados: ${ctaCount} (recomendado: 1)`,
        };
        // Link count (0-1 links)
        const linkCount = (input.body.match(/https?:\/\//g) || []).length;
        const linkCountCheck = {
            passed: linkCount <= 1,
            message: linkCount <= 1
                ? `Links OK: ${linkCount}`
                : `Demasiados links: ${linkCount} (máximo: 1)`,
        };
        // Personalization check (variables {{}})
        const hasVariables = /\{\{[^}]+\}\}/.test(input.body);
        const personalizationCheck = {
            passed: hasVariables,
            message: hasVariables
                ? 'Variables de personalización detectadas'
                : 'No se detectaron variables de personalización (ej: {{first_name}})',
        };
        // PII scan (no emails, phones hardcoded)
        const hasPII = /\b[\w.-]+@[\w.-]+\.\w{2,4}\b/.test(input.body) ||
            /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/.test(input.body);
        const piiScanCheck = {
            passed: !hasPII,
            message: hasPII
                ? 'PII detectado (email/teléfono hardcoded)'
                : 'No se detectó PII hardcoded',
        };
        // Tone check (básico: no palabras agresivas)
        const aggressiveWords = ['urgent', 'act now', 'limited time', 'must'];
        const hasAggressiveTone = aggressiveWords.some((word) => input.body.toLowerCase().includes(word));
        const toneCheck = {
            passed: !hasAggressiveTone,
            message: hasAggressiveTone
                ? 'Tono agresivo detectado'
                : 'Tono profesional',
        };
        const checks = {
            word_count: wordCountCheck,
            has_cta: hasCtaCheck,
            link_count: linkCountCheck,
            personalization: personalizationCheck,
            pii_scan: piiScanCheck,
            tone: toneCheck,
        };
        const passedCount = Object.values(checks).filter((c) => c.passed).length;
        const totalCount = Object.values(checks).length;
        const overall_score = passedCount / totalCount;
        const passed = overall_score >= 0.8; // 80% de checks pasados
        const result = {
            overall_score,
            passed,
            checks,
        };
        const latency_ms = Date.now() - startTime;
        return {
            data: { result },
            usage: {
                prompt_tokens: 200,
                completion_tokens: 100,
                total_tokens: 300,
            },
            latency_ms,
        };
    }
}
exports.MockQualityGateAgent = MockQualityGateAgent;
//# sourceMappingURL=mock-quality-gate-agent.js.map