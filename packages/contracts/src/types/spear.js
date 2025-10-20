"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GenerateSpearResponseSchema = exports.GenerateSpearRequestSchema = exports.CreateSpearSchema = exports.SpearSchema = exports.MicroCaseSchema = exports.EvidenceSchema = void 0;
const zod_1 = require("zod");
const common_1 = require("./common");
/**
 * Evidence: fuente de información para personalización
 */
exports.EvidenceSchema = zod_1.z.object({
    source: zod_1.z.string(), // linkedin, company_website, news, etc.
    url: zod_1.z.string().url().optional(),
    snippet: zod_1.z.string(),
});
/**
 * MicroCase: caso de uso específico con KPI
 */
exports.MicroCaseSchema = zod_1.z.object({
    kpi: zod_1.z.string(),
    current_state: zod_1.z.string().optional(),
    potential_impact: zod_1.z.string().optional(),
});
/**
 * Spear: research específico para personalización
 */
exports.SpearSchema = zod_1.z.object({
    id: common_1.UUIDSchema,
    lead_id: common_1.UUIDSchema,
    evidence: zod_1.z.array(exports.EvidenceSchema),
    pain: zod_1.z.string(),
    hypothesis: zod_1.z.string(),
    micro_case: exports.MicroCaseSchema.optional(),
    confidence: zod_1.z.number().min(0).max(1).default(0),
    created_at: common_1.TimestampSchema,
});
exports.CreateSpearSchema = exports.SpearSchema.omit({
    id: true,
    created_at: true,
});
/**
 * Request para generar SPEAR usando IA
 */
exports.GenerateSpearRequestSchema = zod_1.z.object({
    lead_id: common_1.UUIDSchema,
    use_linkedin: zod_1.z.boolean().default(true),
    use_company_website: zod_1.z.boolean().default(true),
    use_news: zod_1.z.boolean().default(false),
});
/**
 * Response del endpoint de generación SPEAR
 */
exports.GenerateSpearResponseSchema = zod_1.z.object({
    spear: exports.SpearSchema,
});
//# sourceMappingURL=spear.js.map