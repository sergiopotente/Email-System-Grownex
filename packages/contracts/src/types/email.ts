import { z } from 'zod';

import { TimestampSchema, UUIDSchema } from './common';
import { IntentSchema } from './intent';

/**
 * EmailOutbound: email enviado con tracking
 */
export const EmailOutboundStatusSchema = z.enum([
  'pending',
  'sent',
  'delivered',
  'opened',
  'clicked',
  'replied',
  'bounced',
  'complained',
]);

export type EmailOutboundStatus = z.infer<typeof EmailOutboundStatusSchema>;

export const BounceTypeSchema = z.enum(['hard', 'soft', 'complaint']);

export type BounceType = z.infer<typeof BounceTypeSchema>;

export const EmailOutboundSchema = z.object({
  id: UUIDSchema,
  account_id: UUIDSchema,
  lead_id: UUIDSchema,
  sequence_id: UUIDSchema,
  template_id: UUIDSchema,
  spear_id: UUIDSchema.optional(),

  // Email data
  email_msg_id: z.string(),
  thread_id: z.string().optional(),
  from_email: z.string().email(),
  to_email: z.string().email(),
  subject: z.string().max(500),
  body_text: z.string(),
  body_html: z.string().optional(),

  // Status tracking
  status: EmailOutboundStatusSchema.default('pending'),
  sent_at: TimestampSchema.optional(),
  delivered_at: TimestampSchema.optional(),
  opened_at: TimestampSchema.optional(),
  clicked_at: TimestampSchema.optional(),
  replied_at: TimestampSchema.optional(),
  bounced_at: TimestampSchema.optional(),
  bounce_type: BounceTypeSchema.optional(),

  // Tracking Spine
  campaign_id: UUIDSchema,
  domain_id: UUIDSchema,
  inbox_id: UUIDSchema,

  created_at: TimestampSchema,
  updated_at: TimestampSchema,
});

export type EmailOutbound = z.infer<typeof EmailOutboundSchema>;

/**
 * EmailInbound: respuesta recibida con intent clasificado
 */
export const EmailInboundSchema = z.object({
  id: UUIDSchema,
  account_id: UUIDSchema,
  lead_id: UUIDSchema,
  outbound_email_id: UUIDSchema.optional(),

  // Email data
  email_msg_id: z.string(),
  thread_id: z.string().optional(),
  from_email: z.string().email(),
  to_email: z.string().email(),
  subject: z.string().max(500),
  body_text: z.string(),
  body_html: z.string().optional(),

  // Intent classification
  intent: IntentSchema.optional(),
  intent_confidence: z.number().min(0).max(1).optional(),
  classification_metadata: z.record(z.unknown()).default({}),

  // Tracking Spine (heredado)
  campaign_id: UUIDSchema.optional(),
  domain_id: UUIDSchema.optional(),
  inbox_id: UUIDSchema.optional(),
  sequence_id: UUIDSchema.optional(),
  template_id: UUIDSchema.optional(),
  spear_id: UUIDSchema.optional(),

  received_at: TimestampSchema,
  processed_at: TimestampSchema.optional(),
  created_at: TimestampSchema,
});

export type EmailInbound = z.infer<typeof EmailInboundSchema>;

/**
 * Send sequence request
 */
export const SendSequenceRequestSchema = z.object({
  sequence_id: UUIDSchema,
  lead_ids: z.array(UUIDSchema).min(1),
  start_immediately: z.boolean().default(false),
});

export type SendSequenceRequest = z.infer<typeof SendSequenceRequestSchema>;

export const SendSequenceResponseSchema = z.object({
  queued_count: z.number().int().nonnegative(),
  job_ids: z.array(z.string()),
});

export type SendSequenceResponse = z.infer<typeof SendSequenceResponseSchema>;

/**
 * Ingest inbound email (webhook/IMAP)
 */
export const IngestInboundRequestSchema = z.object({
  email_msg_id: z.string(),
  thread_id: z.string().optional(),
  from_email: z.string().email(),
  to_email: z.string().email(),
  subject: z.string(),
  body_text: z.string(),
  body_html: z.string().optional(),
  received_at: TimestampSchema.optional(),
});

export type IngestInboundRequest = z.infer<typeof IngestInboundRequestSchema>;

export const IngestInboundResponseSchema = z.object({
  email_inbound_id: UUIDSchema,
  job_id: z.string(),
});

export type IngestInboundResponse = z.infer<typeof IngestInboundResponseSchema>;

