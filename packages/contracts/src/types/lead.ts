import { z } from 'zod';

import { TimestampSchema, UUIDSchema } from './common';

export const LeadStatusSchema = z.enum([
  'new',
  'contacted',
  'responded',
  'booked',
  'qualified',
  'disqualified',
]);

export type LeadStatus = z.infer<typeof LeadStatusSchema>;

export const LeadSchema = z.object({
  id: UUIDSchema,
  account_id: UUIDSchema,
  email: z.string().email(),
  first_name: z.string().max(100).optional(),
  last_name: z.string().max(100).optional(),
  company: z.string().max(255).optional(),
  title: z.string().max(255).optional(),
  linkedin_url: z.string().url().max(500).optional(),
  website: z.string().url().max(500).optional(),
  company_size: z.string().max(50).optional(),
  industry: z.string().max(100).optional(),
  location: z.string().max(255).optional(),
  enrichment_data: z.record(z.unknown()).default({}),
  status: LeadStatusSchema.default('new'),
  created_at: TimestampSchema,
  updated_at: TimestampSchema,
});

export type Lead = z.infer<typeof LeadSchema>;

export const CreateLeadSchema = LeadSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export type CreateLead = z.infer<typeof CreateLeadSchema>;

export const UpdateLeadSchema = LeadSchema.omit({
  id: true,
  account_id: true,
  created_at: true,
  updated_at: true,
}).partial();

export type UpdateLead = z.infer<typeof UpdateLeadSchema>;

export const ImportLeadsSchema = z.object({
  leads: z.array(CreateLeadSchema),
});

export type ImportLeads = z.infer<typeof ImportLeadsSchema>;

