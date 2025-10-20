"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CorrelationIdSchema = exports.TrackingSpineSchema = void 0;
const zod_1 = require("zod");
const common_1 = require("./common");
/**
 * TrackingSpine: columnas de trazabilidad que se heredan a través del flujo
 * Sequence → EmailOutbound → EmailInbound → Meeting → Deal
 */
exports.TrackingSpineSchema = zod_1.z.object({
    campaign_id: common_1.UUIDSchema,
    domain_id: common_1.UUIDSchema,
    inbox_id: common_1.UUIDSchema,
    sequence_id: common_1.UUIDSchema.optional(),
    template_id: common_1.UUIDSchema.optional(),
    email_msg_id: zod_1.z.string().optional(),
    lead_id: common_1.UUIDSchema,
    spear_id: common_1.UUIDSchema.optional(),
    setter_mode: zod_1.z.enum(['human', 'ai_assisted', 'full_ai']).optional(),
});
/**
 * Correlation ID para trazas end-to-end
 */
exports.CorrelationIdSchema = zod_1.z.string().uuid();
//# sourceMappingURL=tracking.js.map