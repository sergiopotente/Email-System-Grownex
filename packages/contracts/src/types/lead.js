"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportLeadsSchema = exports.UpdateLeadSchema = exports.CreateLeadSchema = exports.LeadSchema = exports.LeadStatusSchema = void 0;
const zod_1 = require("zod");

const common_1 = require("./common");
exports.LeadStatusSchema = zod_1.z.enum([
    'new',
    'contacted',
    'responded',
    'booked',
    'qualified',
    'disqualified',
]);
exports.LeadSchema = zod_1.z.object({
    id: common_1.UUIDSchema,
    account_id: common_1.UUIDSchema,
    email: zod_1.z.string().email(),
    first_name: zod_1.z.string().max(100).optional(),
    last_name: zod_1.z.string().max(100).optional(),
    company: zod_1.z.string().max(255).optional(),
    title: zod_1.z.string().max(255).optional(),
    linkedin_url: zod_1.z.string().url().max(500).optional(),
    website: zod_1.z.string().url().max(500).optional(),
    company_size: zod_1.z.string().max(50).optional(),
    industry: zod_1.z.string().max(100).optional(),
    location: zod_1.z.string().max(255).optional(),
    enrichment_data: zod_1.z.record(zod_1.z.unknown()).default({}),
    status: exports.LeadStatusSchema.default('new'),
    created_at: common_1.TimestampSchema,
    updated_at: common_1.TimestampSchema,
});
exports.CreateLeadSchema = exports.LeadSchema.omit({
    id: true,
    created_at: true,
    updated_at: true,
});
exports.UpdateLeadSchema = exports.LeadSchema.omit({
    id: true,
    account_id: true,
    created_at: true,
    updated_at: true,
}).partial();
exports.ImportLeadsSchema = zod_1.z.object({
    leads: zod_1.z.array(exports.CreateLeadSchema),
});
//# sourceMappingURL=lead.js.map