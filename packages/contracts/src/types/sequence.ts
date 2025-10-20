import { z } from 'zod';

import { TimestampSchema, UUIDSchema } from './common';

export const SequenceStatusSchema = z.enum([
  'draft',
  'active',
  'paused',
  'completed',
]);

export type SequenceStatus = z.infer<typeof SequenceStatusSchema>;

export const SequenceSchema = z.object({
  id: UUIDSchema,
  account_id: UUIDSchema,
  name: z.string().min(1).max(255),
  description: z.string().optional(),
  status: SequenceStatusSchema.default('draft'),
  // Tracking Spine base
  campaign_id: UUIDSchema,
  domain_id: UUIDSchema,
  inbox_id: UUIDSchema,
  created_at: TimestampSchema,
  updated_at: TimestampSchema,
});

export type Sequence = z.infer<typeof SequenceSchema>;

export const CreateSequenceSchema = SequenceSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export type CreateSequence = z.infer<typeof CreateSequenceSchema>;

export const UpdateSequenceSchema = SequenceSchema.omit({
  id: true,
  account_id: true,
  created_at: true,
  updated_at: true,
}).partial();

export type UpdateSequence = z.infer<typeof UpdateSequenceSchema>;

