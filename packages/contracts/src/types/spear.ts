import { z } from 'zod';

import { TimestampSchema, UUIDSchema } from './common';

/**
 * Evidence: fuente de información para personalización
 */
export const EvidenceSchema = z.object({
  source: z.string(), // linkedin, company_website, news, etc.
  url: z.string().url().optional(),
  snippet: z.string(),
});

export type Evidence = z.infer<typeof EvidenceSchema>;

/**
 * MicroCase: caso de uso específico con KPI
 */
export const MicroCaseSchema = z.object({
  kpi: z.string(),
  current_state: z.string().optional(),
  potential_impact: z.string().optional(),
});

export type MicroCase = z.infer<typeof MicroCaseSchema>;

/**
 * Spear: research específico para personalización
 */
export const SpearSchema = z.object({
  id: UUIDSchema,
  lead_id: UUIDSchema,
  evidence: z.array(EvidenceSchema),
  pain: z.string(),
  hypothesis: z.string(),
  micro_case: MicroCaseSchema.optional(),
  confidence: z.number().min(0).max(1).default(0),
  created_at: TimestampSchema,
});

export type Spear = z.infer<typeof SpearSchema>;

export const CreateSpearSchema = SpearSchema.omit({
  id: true,
  created_at: true,
});

export type CreateSpear = z.infer<typeof CreateSpearSchema>;

/**
 * Request para generar SPEAR usando IA
 */
export const GenerateSpearRequestSchema = z.object({
  lead_id: UUIDSchema,
  use_linkedin: z.boolean().default(true),
  use_company_website: z.boolean().default(true),
  use_news: z.boolean().default(false),
});

export type GenerateSpearRequest = z.infer<typeof GenerateSpearRequestSchema>;

/**
 * Response del endpoint de generación SPEAR
 */
export const GenerateSpearResponseSchema = z.object({
  spear: SpearSchema,
});

export type GenerateSpearResponse = z.infer<typeof GenerateSpearResponseSchema>;

