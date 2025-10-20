import { z } from 'zod';

/**
 * Intent: clasificación de la intención del lead en su respuesta
 */
export const IntentSchema = z.enum([
  'interested_no_time', // Interesado pero sin tiempo ahora
  'needs_info', // Necesita más información
  'asks_link', // Pide link/demo/material
  'stakeholder_loop', // Necesita involucrar a otro stakeholder
  'ooo', // Out of office / no disponible
  'low_intent', // Bajo interés
  'disqualified', // No califica (wrong fit, no budget, etc.)
]);

export type Intent = z.infer<typeof IntentSchema>;

/**
 * Intent classification con confidence
 */
export const IntentClassificationSchema = z.object({
  intent: IntentSchema,
  confidence: z.number().min(0).max(1),
  reasoning: z.string().optional(),
  extracted_slots: z
    .object({
      preferred_date: z.string().optional(),
      preferred_time: z.string().optional(),
      timezone: z.string().optional(),
      additional_context: z.string().optional(),
    })
    .optional(),
});

export type IntentClassification = z.infer<typeof IntentClassificationSchema>;

/**
 * Request para clasificar intent
 */
export const ClassifyIntentRequestSchema = z.object({
  email_body: z.string(),
  email_subject: z.string().optional(),
  conversation_history: z.array(z.string()).optional(),
});

export type ClassifyIntentRequest = z.infer<typeof ClassifyIntentRequestSchema>;

/**
 * Response del clasificador de intent
 */
export const ClassifyIntentResponseSchema = z.object({
  classification: IntentClassificationSchema,
});

export type ClassifyIntentResponse = z.infer<
  typeof ClassifyIntentResponseSchema
>;

