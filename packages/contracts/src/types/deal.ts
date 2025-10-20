import { z } from 'zod';

import { TimestampSchema, UUIDSchema } from './common';
import { TrackingSpineSchema } from './tracking';

export const DealStageSchema = z.enum([
  'discovery',
  'proposal',
  'negotiation',
  'closed_won',
  'closed_lost',
]);

export type DealStage = z.infer<typeof DealStageSchema>;

export const CRMTypeSchema = z.enum(['hubspot', 'gohighlevel', 'custom']);

export type CRMType = z.infer<typeof CRMTypeSchema>;

export const CRMSyncStatusSchema = z.enum(['pending', 'synced', 'failed']);

export type CRMSyncStatus = z.infer<typeof CRMSyncStatusSchema>;

export const DealSchema = z.object({
  id: UUIDSchema,
  account_id: UUIDSchema,
  lead_id: UUIDSchema,
  meeting_id: UUIDSchema.optional(),

  // Deal details
  name: z.string().min(1).max(500),
  amount: z.number().nonnegative().optional(),
  currency: z.string().length(3).default('EUR'),
  stage: DealStageSchema,
  probability: z.number().min(0).max(100).optional(),
  expected_close_date: z.coerce.date().optional(),
  closed_date: z.coerce.date().optional(),

  // CRM sync
  crm_type: CRMTypeSchema.optional(),
  crm_deal_id: z.string().max(255).optional(),
  crm_sync_status: CRMSyncStatusSchema.default('pending'),
  crm_synced_at: TimestampSchema.optional(),

  // Tracking Spine (JSONB)
  tracking: TrackingSpineSchema,

  created_at: TimestampSchema,
  updated_at: TimestampSchema,
});

export type Deal = z.infer<typeof DealSchema>;

export const CreateDealSchema = DealSchema.omit({
  id: true,
  crm_sync_status: true,
  crm_synced_at: true,
  created_at: true,
  updated_at: true,
});

export type CreateDeal = z.infer<typeof CreateDealSchema>;

export const UpdateDealSchema = DealSchema.omit({
  id: true,
  account_id: true,
  created_at: true,
  updated_at: true,
}).partial();

export type UpdateDeal = z.infer<typeof UpdateDealSchema>;

