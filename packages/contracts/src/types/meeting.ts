import { z } from 'zod';

import { TimestampSchema, UUIDSchema } from './common';
import { TrackingSpineSchema } from './tracking';

export const MeetingStatusSchema = z.enum([
  'scheduled',
  'completed',
  'no_show',
  'cancelled',
  'rescheduled',
]);

export type MeetingStatus = z.infer<typeof MeetingStatusSchema>;

export const MeetingSchema = z.object({
  id: UUIDSchema,
  account_id: UUIDSchema,
  lead_id: UUIDSchema,
  inbound_email_id: UUIDSchema.optional(),

  // Meeting details
  title: z.string().min(1).max(500),
  description: z.string().optional(),
  start_at: TimestampSchema,
  end_at: TimestampSchema,
  timezone: z.string(),
  location: z.string().max(500).optional(),
  calendar_event_id: z.string().max(255).optional(),
  ics_data: z.string().optional(),

  // Status
  status: MeetingStatusSchema.default('scheduled'),
  completed_at: TimestampSchema.optional(),

  // Tracking Spine (JSONB)
  tracking: TrackingSpineSchema,

  created_at: TimestampSchema,
  updated_at: TimestampSchema,
});

export type Meeting = z.infer<typeof MeetingSchema>;

/**
 * Create meeting request
 */
export const CreateMeetingRequestSchema = z.object({
  lead_id: UUIDSchema,
  inbound_email_id: UUIDSchema.optional(),
  title: z.string().min(1).max(500),
  description: z.string().optional(),
  start_at: TimestampSchema,
  timezone: z.string(),
  duration_minutes: z.number().int().min(12).max(15).default(15),
  tracking: TrackingSpineSchema,
});

export type CreateMeetingRequest = z.infer<typeof CreateMeetingRequestSchema>;

export const CreateMeetingResponseSchema = z.object({
  meeting: MeetingSchema,
  calendar_link: z.string().url().optional(),
});

export type CreateMeetingResponse = z.infer<typeof CreateMeetingResponseSchema>;

/**
 * Setter reply request (draft respuesta con slots)
 */
export const SetterReplyRequestSchema = z.object({
  inbound_email_id: UUIDSchema,
  preferred_dates: z.array(z.string()).optional(), // ISO date strings
  calendar_link: z.string().url().optional(),
  setter_mode: z.enum(['human', 'ai_assisted', 'full_ai']).default('full_ai'),
});

export type SetterReplyRequest = z.infer<typeof SetterReplyRequestSchema>;

export const SetterReplyResponseSchema = z.object({
  draft_subject: z.string(),
  draft_body: z.string(),
  slots: z
    .object({
      date_options: z.array(z.string()).optional(),
      time_options: z.array(z.string()).optional(),
      calendar_link: z.string().url().optional(),
    })
    .optional(),
});

export type SetterReplyResponse = z.infer<typeof SetterReplyResponseSchema>;

