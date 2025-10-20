"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidateTemplateResponseSchema = exports.QualityGateResultSchema = exports.QualityGateCheckSchema = exports.ValidateTemplateRequestSchema = exports.CreateTemplateSchema = exports.TemplateSchema = void 0;
const zod_1 = require("zod");
const common_1 = require("./common");
exports.TemplateSchema = zod_1.z.object({
    id: common_1.UUIDSchema,
    sequence_id: common_1.UUIDSchema,
    step_number: zod_1.z.number().int().min(1).max(5),
    subject: zod_1.z.string().min(1).max(500),
    body: zod_1.z.string().min(1), // Markdown/Handlebars
    delay_hours: zod_1.z.number().int().nonnegative().default(72),
    quality_score: zod_1.z.number().min(0).max(1).default(0),
    quality_checks: zod_1.z.record(zod_1.z.unknown()).default({}),
    created_at: common_1.TimestampSchema,
    updated_at: common_1.TimestampSchema,
});
exports.CreateTemplateSchema = exports.TemplateSchema.omit({
    id: true,
    quality_score: true,
    quality_checks: true,
    created_at: true,
    updated_at: true,
});
/**
 * Quality Gate validation request
 */
exports.ValidateTemplateRequestSchema = zod_1.z.object({
    subject: zod_1.z.string(),
    body: zod_1.z.string(),
});
/**
 * Quality Gate checks
 */
exports.QualityGateCheckSchema = zod_1.z.object({
    passed: zod_1.z.boolean(),
    message: zod_1.z.string(),
});
exports.QualityGateResultSchema = zod_1.z.object({
    overall_score: zod_1.z.number().min(0).max(1),
    passed: zod_1.z.boolean(),
    checks: zod_1.z.object({
        word_count: exports.QualityGateCheckSchema, // 60-120 palabras
        has_cta: exports.QualityGateCheckSchema, // 1 CTA claro
        link_count: exports.QualityGateCheckSchema, // 0-1 links
        personalization: exports.QualityGateCheckSchema, // Variables personalizadas
        pii_scan: exports.QualityGateCheckSchema, // No PII hardcoded
        tone: exports.QualityGateCheckSchema, // Tono profesional
    }),
});
exports.ValidateTemplateResponseSchema = zod_1.z.object({
    result: exports.QualityGateResultSchema,
});
//# sourceMappingURL=template.js.map