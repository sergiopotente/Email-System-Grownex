"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountSettingsSchema = exports.CreateAccountSchema = exports.AccountSchema = void 0;
const zod_1 = require("zod");

const common_1 = require("./common");
exports.AccountSchema = zod_1.z.object({
    id: common_1.UUIDSchema,
    name: zod_1.z.string().min(1).max(255),
    domain: zod_1.z.string().min(1).max(255),
    api_key_hash: zod_1.z.string(),
    settings: zod_1.z.record(zod_1.z.unknown()).default({}),
    created_at: common_1.TimestampSchema,
    updated_at: common_1.TimestampSchema,
});
exports.CreateAccountSchema = exports.AccountSchema.omit({
    id: true,
    created_at: true,
    updated_at: true,
});
exports.AccountSettingsSchema = zod_1.z.object({
    rate_limit_cold_emails_per_day: zod_1.z.number().int().positive().default(30),
    rate_limit_email_per_lead_hours: zod_1.z.number().int().positive().default(72),
    throttle_hard_bounce_percent: zod_1.z.number().min(0).max(100).default(1.0),
    throttle_complaint_percent: zod_1.z.number().min(0).max(100).default(0.08),
    timezone: zod_1.z.string().default('UTC'),
    language: zod_1.z.string().default('en'),
});
//# sourceMappingURL=account.js.map