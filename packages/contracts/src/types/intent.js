"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClassifyIntentResponseSchema = exports.ClassifyIntentRequestSchema = exports.IntentClassificationSchema = exports.IntentSchema = void 0;
const zod_1 = require("zod");
/**
 * Intent: clasificación de la intención del lead en su respuesta
 */
exports.IntentSchema = zod_1.z.enum([
    'interested_no_time', // Interesado pero sin tiempo ahora
    'needs_info', // Necesita más información
    'asks_link', // Pide link/demo/material
    'stakeholder_loop', // Necesita involucrar a otro stakeholder
    'ooo', // Out of office / no disponible
    'low_intent', // Bajo interés
    'disqualified', // No califica (wrong fit, no budget, etc.)
]);
/**
 * Intent classification con confidence
 */
exports.IntentClassificationSchema = zod_1.z.object({
    intent: exports.IntentSchema,
    confidence: zod_1.z.number().min(0).max(1),
    reasoning: zod_1.z.string().optional(),
    extracted_slots: zod_1.z
        .object({
        preferred_date: zod_1.z.string().optional(),
        preferred_time: zod_1.z.string().optional(),
        timezone: zod_1.z.string().optional(),
        additional_context: zod_1.z.string().optional(),
    })
        .optional(),
});
/**
 * Request para clasificar intent
 */
exports.ClassifyIntentRequestSchema = zod_1.z.object({
    email_body: zod_1.z.string(),
    email_subject: zod_1.z.string().optional(),
    conversation_history: zod_1.z.array(zod_1.z.string()).optional(),
});
/**
 * Response del clasificador de intent
 */
exports.ClassifyIntentResponseSchema = zod_1.z.object({
    classification: exports.IntentClassificationSchema,
});
//# sourceMappingURL=intent.js.map