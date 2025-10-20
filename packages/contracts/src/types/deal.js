"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateDealSchema = exports.CreateDealSchema = exports.DealSchema = exports.CRMSyncStatusSchema = exports.CRMTypeSchema = exports.DealStageSchema = void 0;
const zod_1 = require("zod");

const common_1 = require("./common");
const tracking_1 = require("./tracking");
exports.DealStageSchema = zod_1.z.enum([
    'discovery',
    'proposal',
    'negotiation',
    'closed_won',
    'closed_lost',
]);
exports.CRMTypeSchema = zod_1.z.enum(['hubspot', 'gohighlevel', 'custom']);
exports.CRMSyncStatusSchema = zod_1.z.enum(['pending', 'synced', 'failed']);
exports.DealSchema = zod_1.z.object({
    id: common_1.UUIDSchema,
    account_id: common_1.UUIDSchema,
    lead_id: common_1.UUIDSchema,
    meeting_id: common_1.UUIDSchema.optional(),
    // Deal details
    name: zod_1.z.string().min(1).max(500),
    amount: zod_1.z.number().nonnegative().optional(),
    currency: zod_1.z.string().length(3).default('EUR'),
    stage: exports.DealStageSchema,
    probability: zod_1.z.number().min(0).max(100).optional(),
    expected_close_date: zod_1.z.coerce.date().optional(),
    closed_date: zod_1.z.coerce.date().optional(),
    // CRM sync
    crm_type: exports.CRMTypeSchema.optional(),
    crm_deal_id: zod_1.z.string().max(255).optional(),
    crm_sync_status: exports.CRMSyncStatusSchema.default('pending'),
    crm_synced_at: common_1.TimestampSchema.optional(),
    // Tracking Spine (JSONB)
    tracking: tracking_1.TrackingSpineSchema,
    created_at: common_1.TimestampSchema,
    updated_at: common_1.TimestampSchema,
});
exports.CreateDealSchema = exports.DealSchema.omit({
    id: true,
    crm_sync_status: true,
    crm_synced_at: true,
    created_at: true,
    updated_at: true,
});
exports.UpdateDealSchema = exports.DealSchema.omit({
    id: true,
    account_id: true,
    created_at: true,
    updated_at: true,
}).partial();
//# sourceMappingURL=deal.js.map