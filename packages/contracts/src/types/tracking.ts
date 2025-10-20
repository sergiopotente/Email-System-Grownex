import { z } from 'zod';

import { UUIDSchema } from './common';

/**
 * TrackingSpine: columnas de trazabilidad que se heredan a través del flujo
 * Sequence → EmailOutbound → EmailInbound → Meeting → Deal
 */
export const TrackingSpineSchema = z.object({
  campaign_id: UUIDSchema,
  domain_id: UUIDSchema,
  inbox_id: UUIDSchema,
  sequence_id: UUIDSchema.optional(),
  template_id: UUIDSchema.optional(),
  email_msg_id: z.string().optional(),
  lead_id: UUIDSchema,
  spear_id: UUIDSchema.optional(),
  setter_mode: z.enum(['human', 'ai_assisted', 'full_ai']).optional(),
});

export type TrackingSpine = z.infer<typeof TrackingSpineSchema>;

/**
 * Correlation ID para trazas end-to-end
 */
export const CorrelationIdSchema = z.string().uuid();

export type CorrelationId = z.infer<typeof CorrelationIdSchema>;

