"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSequenceSchema = exports.CreateSequenceSchema = exports.SequenceSchema = exports.SequenceStatusSchema = void 0;
const zod_1 = require("zod");
const common_1 = require("./common");
exports.SequenceStatusSchema = zod_1.z.enum([
    'draft',
    'active',
    'paused',
    'completed',
]);
exports.SequenceSchema = zod_1.z.object({
    id: common_1.UUIDSchema,
    account_id: common_1.UUIDSchema,
    name: zod_1.z.string().min(1).max(255),
    description: zod_1.z.string().optional(),
    status: exports.SequenceStatusSchema.default('draft'),
    // Tracking Spine base
    campaign_id: common_1.UUIDSchema,
    domain_id: common_1.UUIDSchema,
    inbox_id: common_1.UUIDSchema,
    created_at: common_1.TimestampSchema,
    updated_at: common_1.TimestampSchema,
});
exports.CreateSequenceSchema = exports.SequenceSchema.omit({
    id: true,
    created_at: true,
    updated_at: true,
});
exports.UpdateSequenceSchema = exports.SequenceSchema.omit({
    id: true,
    account_id: true,
    created_at: true,
    updated_at: true,
}).partial();
//# sourceMappingURL=sequence.js.map