import { z } from 'zod';
/**
 * Intent: clasificación de la intención del lead en su respuesta
 */
export declare const IntentSchema: z.ZodEnum<["interested_no_time", "needs_info", "asks_link", "stakeholder_loop", "ooo", "low_intent", "disqualified"]>;
export type Intent = z.infer<typeof IntentSchema>;
/**
 * Intent classification con confidence
 */
export declare const IntentClassificationSchema: z.ZodObject<{
    intent: z.ZodEnum<["interested_no_time", "needs_info", "asks_link", "stakeholder_loop", "ooo", "low_intent", "disqualified"]>;
    confidence: z.ZodNumber;
    reasoning: z.ZodOptional<z.ZodString>;
    extracted_slots: z.ZodOptional<z.ZodObject<{
        preferred_date: z.ZodOptional<z.ZodString>;
        preferred_time: z.ZodOptional<z.ZodString>;
        timezone: z.ZodOptional<z.ZodString>;
        additional_context: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        timezone?: string | undefined;
        preferred_date?: string | undefined;
        preferred_time?: string | undefined;
        additional_context?: string | undefined;
    }, {
        timezone?: string | undefined;
        preferred_date?: string | undefined;
        preferred_time?: string | undefined;
        additional_context?: string | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    intent: "disqualified" | "interested_no_time" | "needs_info" | "asks_link" | "stakeholder_loop" | "ooo" | "low_intent";
    confidence: number;
    reasoning?: string | undefined;
    extracted_slots?: {
        timezone?: string | undefined;
        preferred_date?: string | undefined;
        preferred_time?: string | undefined;
        additional_context?: string | undefined;
    } | undefined;
}, {
    intent: "disqualified" | "interested_no_time" | "needs_info" | "asks_link" | "stakeholder_loop" | "ooo" | "low_intent";
    confidence: number;
    reasoning?: string | undefined;
    extracted_slots?: {
        timezone?: string | undefined;
        preferred_date?: string | undefined;
        preferred_time?: string | undefined;
        additional_context?: string | undefined;
    } | undefined;
}>;
export type IntentClassification = z.infer<typeof IntentClassificationSchema>;
/**
 * Request para clasificar intent
 */
export declare const ClassifyIntentRequestSchema: z.ZodObject<{
    email_body: z.ZodString;
    email_subject: z.ZodOptional<z.ZodString>;
    conversation_history: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    email_body: string;
    email_subject?: string | undefined;
    conversation_history?: string[] | undefined;
}, {
    email_body: string;
    email_subject?: string | undefined;
    conversation_history?: string[] | undefined;
}>;
export type ClassifyIntentRequest = z.infer<typeof ClassifyIntentRequestSchema>;
/**
 * Response del clasificador de intent
 */
export declare const ClassifyIntentResponseSchema: z.ZodObject<{
    classification: z.ZodObject<{
        intent: z.ZodEnum<["interested_no_time", "needs_info", "asks_link", "stakeholder_loop", "ooo", "low_intent", "disqualified"]>;
        confidence: z.ZodNumber;
        reasoning: z.ZodOptional<z.ZodString>;
        extracted_slots: z.ZodOptional<z.ZodObject<{
            preferred_date: z.ZodOptional<z.ZodString>;
            preferred_time: z.ZodOptional<z.ZodString>;
            timezone: z.ZodOptional<z.ZodString>;
            additional_context: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            timezone?: string | undefined;
            preferred_date?: string | undefined;
            preferred_time?: string | undefined;
            additional_context?: string | undefined;
        }, {
            timezone?: string | undefined;
            preferred_date?: string | undefined;
            preferred_time?: string | undefined;
            additional_context?: string | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        intent: "disqualified" | "interested_no_time" | "needs_info" | "asks_link" | "stakeholder_loop" | "ooo" | "low_intent";
        confidence: number;
        reasoning?: string | undefined;
        extracted_slots?: {
            timezone?: string | undefined;
            preferred_date?: string | undefined;
            preferred_time?: string | undefined;
            additional_context?: string | undefined;
        } | undefined;
    }, {
        intent: "disqualified" | "interested_no_time" | "needs_info" | "asks_link" | "stakeholder_loop" | "ooo" | "low_intent";
        confidence: number;
        reasoning?: string | undefined;
        extracted_slots?: {
            timezone?: string | undefined;
            preferred_date?: string | undefined;
            preferred_time?: string | undefined;
            additional_context?: string | undefined;
        } | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    classification: {
        intent: "disqualified" | "interested_no_time" | "needs_info" | "asks_link" | "stakeholder_loop" | "ooo" | "low_intent";
        confidence: number;
        reasoning?: string | undefined;
        extracted_slots?: {
            timezone?: string | undefined;
            preferred_date?: string | undefined;
            preferred_time?: string | undefined;
            additional_context?: string | undefined;
        } | undefined;
    };
}, {
    classification: {
        intent: "disqualified" | "interested_no_time" | "needs_info" | "asks_link" | "stakeholder_loop" | "ooo" | "low_intent";
        confidence: number;
        reasoning?: string | undefined;
        extracted_slots?: {
            timezone?: string | undefined;
            preferred_date?: string | undefined;
            preferred_time?: string | undefined;
            additional_context?: string | undefined;
        } | undefined;
    };
}>;
export type ClassifyIntentResponse = z.infer<typeof ClassifyIntentResponseSchema>;
//# sourceMappingURL=intent.d.ts.map