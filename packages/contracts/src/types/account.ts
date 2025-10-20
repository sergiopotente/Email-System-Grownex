import { z } from 'zod';

import { TimestampSchema, UUIDSchema } from './common';

export const AccountSchema = z.object({
  id: UUIDSchema,
  name: z.string().min(1).max(255),
  domain: z.string().min(1).max(255),
  api_key_hash: z.string(),
  settings: z.record(z.unknown()).default({}),
  created_at: TimestampSchema,
  updated_at: TimestampSchema,
});

export type Account = z.infer<typeof AccountSchema>;

export const CreateAccountSchema = AccountSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export type CreateAccount = z.infer<typeof CreateAccountSchema>;

export const AccountSettingsSchema = z.object({
  rate_limit_cold_emails_per_day: z.number().int().positive().default(30),
  rate_limit_email_per_lead_hours: z.number().int().positive().default(72),
  throttle_hard_bounce_percent: z.number().min(0).max(100).default(1.0),
  throttle_complaint_percent: z.number().min(0).max(100).default(0.08),
  timezone: z.string().default('UTC'),
  language: z.string().default('en'),
});

export type AccountSettings = z.infer<typeof AccountSettingsSchema>;

