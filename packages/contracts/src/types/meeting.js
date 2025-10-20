"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SetterReplyResponseSchema = exports.SetterReplyRequestSchema = exports.CreateMeetingResponseSchema = exports.CreateMeetingRequestSchema = exports.MeetingSchema = exports.MeetingStatusSchema = void 0;
const zod_1 = require("zod");
const common_1 = require("./common");
const tracking_1 = require("./tracking");
exports.MeetingStatusSchema = zod_1.z.enum([
    'scheduled',
    'completed',
    'no_show',
    'cancelled',
    'rescheduled',
]);
exports.MeetingSchema = zod_1.z.object({
    id: common_1.UUIDSchema,
    account_id: common_1.UUIDSchema,
    lead_id: common_1.UUIDSchema,
    inbound_email_id: common_1.UUIDSchema.optional(),
    // Meeting details
    title: zod_1.z.string().min(1).max(500),
    description: zod_1.z.string().optional(),
    start_at: common_1.TimestampSchema,
    end_at: common_1.TimestampSchema,
    timezone: zod_1.z.string(),
    location: zod_1.z.string().max(500).optional(),
    calendar_event_id: zod_1.z.string().max(255).optional(),
    ics_data: zod_1.z.string().optional(),
    // Status
    status: exports.MeetingStatusSchema.default('scheduled'),
    completed_at: common_1.TimestampSchema.optional(),
    // Tracking Spine (JSONB)
    tracking: tracking_1.TrackingSpineSchema,
    created_at: common_1.TimestampSchema,
    updated_at: common_1.TimestampSchema,
});
/**
 * Create meeting request
 */
exports.CreateMeetingRequestSchema = zod_1.z.object({
    lead_id: common_1.UUIDSchema,
    inbound_email_id: common_1.UUIDSchema.optional(),
    title: zod_1.z.string().min(1).max(500),
    description: zod_1.z.string().optional(),
    start_at: common_1.TimestampSchema,
    timezone: zod_1.z.string(),
    duration_minutes: zod_1.z.number().int().min(12).max(15).default(15),
    tracking: tracking_1.TrackingSpineSchema,
});
exports.CreateMeetingResponseSchema = zod_1.z.object({
    meeting: exports.MeetingSchema,
    calendar_link: zod_1.z.string().url().optional(),
});
/**
 * Setter reply request (draft respuesta con slots)
 */
exports.SetterReplyRequestSchema = zod_1.z.object({
    inbound_email_id: common_1.UUIDSchema,
    preferred_dates: zod_1.z.array(zod_1.z.string()).optional(), // ISO date strings
    calendar_link: zod_1.z.string().url().optional(),
    setter_mode: zod_1.z.enum(['human', 'ai_assisted', 'full_ai']).default('full_ai'),
});
exports.SetterReplyResponseSchema = zod_1.z.object({
    draft_subject: zod_1.z.string(),
    draft_body: zod_1.z.string(),
    slots: zod_1.z
        .object({
        date_options: zod_1.z.array(zod_1.z.string()).optional(),
        time_options: zod_1.z.array(zod_1.z.string()).optional(),
        calendar_link: zod_1.z.string().url().optional(),
    })
        .optional(),
});
//# sourceMappingURL=meeting.js.map