import { z } from 'zod';
/**
 * TrackingSpine: columnas de trazabilidad que se heredan a través del flujo
 * Sequence → EmailOutbound → EmailInbound → Meeting → Deal
 */
export declare const TrackingSpineSchema: z.ZodObject<{
    campaign_id: z.ZodString;
    domain_id: z.ZodString;
    inbox_id: z.ZodString;
    sequence_id: z.ZodOptional<z.ZodString>;
    template_id: z.ZodOptional<z.ZodString>;
    email_msg_id: z.ZodOptional<z.ZodString>;
    lead_id: z.ZodString;
    spear_id: z.ZodOptional<z.ZodString>;
    setter_mode: z.ZodOptional<z.ZodEnum<["human", "ai_assisted", "full_ai"]>>;
}, "strip", z.ZodTypeAny, {
    lead_id: string;
    campaign_id: string;
    domain_id: string;
    inbox_id: string;
    sequence_id?: string | undefined;
    email_msg_id?: string | undefined;
    template_id?: string | undefined;
    spear_id?: string | undefined;
    setter_mode?: "human" | "ai_assisted" | "full_ai" | undefined;
}, {
    lead_id: string;
    campaign_id: string;
    domain_id: string;
    inbox_id: string;
    sequence_id?: string | undefined;
    email_msg_id?: string | undefined;
    template_id?: string | undefined;
    spear_id?: string | undefined;
    setter_mode?: "human" | "ai_assisted" | "full_ai" | undefined;
}>;
export type TrackingSpine = z.infer<typeof TrackingSpineSchema>;
/**
 * Correlation ID para trazas end-to-end
 */
export declare const CorrelationIdSchema: z.ZodString;
export type CorrelationId = z.infer<typeof CorrelationIdSchema>;
//# sourceMappingURL=tracking.d.ts.map