"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IngestInboundResponseSchema = exports.IngestInboundRequestSchema = exports.SendSequenceResponseSchema = exports.SendSequenceRequestSchema = exports.EmailInboundSchema = exports.EmailOutboundSchema = exports.BounceTypeSchema = exports.EmailOutboundStatusSchema = void 0;
const zod_1 = require("zod");

const common_1 = require("./common");
const intent_1 = require("./intent");
/**
 * EmailOutbound: email enviado con tracking
 */
exports.EmailOutboundStatusSchema = zod_1.z.enum([
    'pending',
    'sent',
    'delivered',
    'opened',
    'clicked',
    'replied',
    'bounced',
    'complained',
]);
exports.BounceTypeSchema = zod_1.z.enum(['hard', 'soft', 'complaint']);
exports.EmailOutboundSchema = zod_1.z.object({
    id: common_1.UUIDSchema,
    account_id: common_1.UUIDSchema,
    lead_id: common_1.UUIDSchema,
    sequence_id: common_1.UUIDSchema,
    template_id: common_1.UUIDSchema,
    spear_id: common_1.UUIDSchema.optional(),
    // Email data
    email_msg_id: zod_1.z.string(),
    thread_id: zod_1.z.string().optional(),
    from_email: zod_1.z.string().email(),
    to_email: zod_1.z.string().email(),
    subject: zod_1.z.string().max(500),
    body_text: zod_1.z.string(),
    body_html: zod_1.z.string().optional(),
    // Status tracking
    status: exports.EmailOutboundStatusSchema.default('pending'),
    sent_at: common_1.TimestampSchema.optional(),
    delivered_at: common_1.TimestampSchema.optional(),
    opened_at: common_1.TimestampSchema.optional(),
    clicked_at: common_1.TimestampSchema.optional(),
    replied_at: common_1.TimestampSchema.optional(),
    bounced_at: common_1.TimestampSchema.optional(),
    bounce_type: exports.BounceTypeSchema.optional(),
    // Tracking Spine
    campaign_id: common_1.UUIDSchema,
    domain_id: common_1.UUIDSchema,
    inbox_id: common_1.UUIDSchema,
    created_at: common_1.TimestampSchema,
    updated_at: common_1.TimestampSchema,
});
/**
 * EmailInbound: respuesta recibida con intent clasificado
 */
exports.EmailInboundSchema = zod_1.z.object({
    id: common_1.UUIDSchema,
    account_id: common_1.UUIDSchema,
    lead_id: common_1.UUIDSchema,
    outbound_email_id: common_1.UUIDSchema.optional(),
    // Email data
    email_msg_id: zod_1.z.string(),
    thread_id: zod_1.z.string().optional(),
    from_email: zod_1.z.string().email(),
    to_email: zod_1.z.string().email(),
    subject: zod_1.z.string().max(500),
    body_text: zod_1.z.string(),
    body_html: zod_1.z.string().optional(),
    // Intent classification
    intent: intent_1.IntentSchema.optional(),
    intent_confidence: zod_1.z.number().min(0).max(1).optional(),
    classification_metadata: zod_1.z.record(zod_1.z.unknown()).default({}),
    // Tracking Spine (heredado)
    campaign_id: common_1.UUIDSchema.optional(),
    domain_id: common_1.UUIDSchema.optional(),
    inbox_id: common_1.UUIDSchema.optional(),
    sequence_id: common_1.UUIDSchema.optional(),
    template_id: common_1.UUIDSchema.optional(),
    spear_id: common_1.UUIDSchema.optional(),
    received_at: common_1.TimestampSchema,
    processed_at: common_1.TimestampSchema.optional(),
    created_at: common_1.TimestampSchema,
});
/**
 * Send sequence request
 */
exports.SendSequenceRequestSchema = zod_1.z.object({
    sequence_id: common_1.UUIDSchema,
    lead_ids: zod_1.z.array(common_1.UUIDSchema).min(1),
    start_immediately: zod_1.z.boolean().default(false),
});
exports.SendSequenceResponseSchema = zod_1.z.object({
    queued_count: zod_1.z.number().int().nonnegative(),
    job_ids: zod_1.z.array(zod_1.z.string()),
});
/**
 * Ingest inbound email (webhook/IMAP)
 */
exports.IngestInboundRequestSchema = zod_1.z.object({
    email_msg_id: zod_1.z.string(),
    thread_id: zod_1.z.string().optional(),
    from_email: zod_1.z.string().email(),
    to_email: zod_1.z.string().email(),
    subject: zod_1.z.string(),
    body_text: zod_1.z.string(),
    body_html: zod_1.z.string().optional(),
    received_at: common_1.TimestampSchema.optional(),
});
exports.IngestInboundResponseSchema = zod_1.z.object({
    email_inbound_id: common_1.UUIDSchema,
    job_id: zod_1.z.string(),
});
//# sourceMappingURL=email.js.map