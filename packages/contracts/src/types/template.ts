import { z } from 'zod';

import { TimestampSchema, UUIDSchema } from './common';

export const TemplateSchema = z.object({
  id: UUIDSchema,
  sequence_id: UUIDSchema,
  step_number: z.number().int().min(1).max(5),
  subject: z.string().min(1).max(500),
  body: z.string().min(1), // Markdown/Handlebars
  delay_hours: z.number().int().nonnegative().default(72),
  quality_score: z.number().min(0).max(1).default(0),
  quality_checks: z.record(z.unknown()).default({}),
  created_at: TimestampSchema,
  updated_at: TimestampSchema,
});

export type Template = z.infer<typeof TemplateSchema>;

export const CreateTemplateSchema = TemplateSchema.omit({
  id: true,
  quality_score: true,
  quality_checks: true,
  created_at: true,
  updated_at: true,
});

export type CreateTemplate = z.infer<typeof CreateTemplateSchema>;

/**
 * Quality Gate validation request
 */
export const ValidateTemplateRequestSchema = z.object({
  subject: z.string(),
  body: z.string(),
});

export type ValidateTemplateRequest = z.infer<
  typeof ValidateTemplateRequestSchema
>;

/**
 * Quality Gate checks
 */
export const QualityGateCheckSchema = z.object({
  passed: z.boolean(),
  message: z.string(),
});

export type QualityGateCheck = z.infer<typeof QualityGateCheckSchema>;

export const QualityGateResultSchema = z.object({
  overall_score: z.number().min(0).max(1),
  passed: z.boolean(),
  checks: z.object({
    word_count: QualityGateCheckSchema, // 60-120 palabras
    has_cta: QualityGateCheckSchema, // 1 CTA claro
    link_count: QualityGateCheckSchema, // 0-1 links
    personalization: QualityGateCheckSchema, // Variables personalizadas
    pii_scan: QualityGateCheckSchema, // No PII hardcoded
    tone: QualityGateCheckSchema, // Tono profesional
  }),
});

export type QualityGateResult = z.infer<typeof QualityGateResultSchema>;

export const ValidateTemplateResponseSchema = z.object({
  result: QualityGateResultSchema,
});

export type ValidateTemplateResponse = z.infer<
  typeof ValidateTemplateResponseSchema
>;

