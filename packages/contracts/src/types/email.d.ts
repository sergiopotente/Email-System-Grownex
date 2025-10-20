import { z } from 'zod';
/**
 * EmailOutbound: email enviado con tracking
 */
export declare const EmailOutboundStatusSchema: z.ZodEnum<["pending", "sent", "delivered", "opened", "clicked", "replied", "bounced", "complained"]>;
export type EmailOutboundStatus = z.infer<typeof EmailOutboundStatusSchema>;
export declare const BounceTypeSchema: z.ZodEnum<["hard", "soft", "complaint"]>;
export type BounceType = z.infer<typeof BounceTypeSchema>;
export declare const EmailOutboundSchema: z.ZodObject<{
    id: z.ZodString;
    account_id: z.ZodString;
    lead_id: z.ZodString;
    sequence_id: z.ZodString;
    template_id: z.ZodString;
    spear_id: z.ZodOptional<z.ZodString>;
    email_msg_id: z.ZodString;
    thread_id: z.ZodOptional<z.ZodString>;
    from_email: z.ZodString;
    to_email: z.ZodString;
    subject: z.ZodString;
    body_text: z.ZodString;
    body_html: z.ZodOptional<z.ZodString>;
    status: z.ZodDefault<z.ZodEnum<["pending", "sent", "delivered", "opened", "clicked", "replied", "bounced", "complained"]>>;
    sent_at: z.ZodOptional<z.ZodDate>;
    delivered_at: z.ZodOptional<z.ZodDate>;
    opened_at: z.ZodOptional<z.ZodDate>;
    clicked_at: z.ZodOptional<z.ZodDate>;
    replied_at: z.ZodOptional<z.ZodDate>;
    bounced_at: z.ZodOptional<z.ZodDate>;
    bounce_type: z.ZodOptional<z.ZodEnum<["hard", "soft", "complaint"]>>;
    campaign_id: z.ZodString;
    domain_id: z.ZodString;
    inbox_id: z.ZodString;
    created_at: z.ZodDate;
    updated_at: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    sequence_id: string;
    status: "pending" | "sent" | "delivered" | "opened" | "clicked" | "replied" | "bounced" | "complained";
    email_msg_id: string;
    from_email: string;
    to_email: string;
    subject: string;
    body_text: string;
    id: string;
    account_id: string;
    created_at: Date;
    updated_at: Date;
    lead_id: string;
    campaign_id: string;
    domain_id: string;
    inbox_id: string;
    template_id: string;
    thread_id?: string | undefined;
    body_html?: string | undefined;
    spear_id?: string | undefined;
    sent_at?: Date | undefined;
    delivered_at?: Date | undefined;
    opened_at?: Date | undefined;
    clicked_at?: Date | undefined;
    replied_at?: Date | undefined;
    bounced_at?: Date | undefined;
    bounce_type?: "hard" | "soft" | "complaint" | undefined;
}, {
    sequence_id: string;
    email_msg_id: string;
    from_email: string;
    to_email: string;
    subject: string;
    body_text: string;
    id: string;
    account_id: string;
    created_at: Date;
    updated_at: Date;
    lead_id: string;
    campaign_id: string;
    domain_id: string;
    inbox_id: string;
    template_id: string;
    status?: "pending" | "sent" | "delivered" | "opened" | "clicked" | "replied" | "bounced" | "complained" | undefined;
    thread_id?: string | undefined;
    body_html?: string | undefined;
    spear_id?: string | undefined;
    sent_at?: Date | undefined;
    delivered_at?: Date | undefined;
    opened_at?: Date | undefined;
    clicked_at?: Date | undefined;
    replied_at?: Date | undefined;
    bounced_at?: Date | undefined;
    bounce_type?: "hard" | "soft" | "complaint" | undefined;
}>;
export type EmailOutbound = z.infer<typeof EmailOutboundSchema>;
/**
 * EmailInbound: respuesta recibida con intent clasificado
 */
export declare const EmailInboundSchema: z.ZodObject<{
    id: z.ZodString;
    account_id: z.ZodString;
    lead_id: z.ZodString;
    outbound_email_id: z.ZodOptional<z.ZodString>;
    email_msg_id: z.ZodString;
    thread_id: z.ZodOptional<z.ZodString>;
    from_email: z.ZodString;
    to_email: z.ZodString;
    subject: z.ZodString;
    body_text: z.ZodString;
    body_html: z.ZodOptional<z.ZodString>;
    intent: z.ZodOptional<z.ZodEnum<["interested_no_time", "needs_info", "asks_link", "stakeholder_loop", "ooo", "low_intent", "disqualified"]>>;
    intent_confidence: z.ZodOptional<z.ZodNumber>;
    classification_metadata: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    campaign_id: z.ZodOptional<z.ZodString>;
    domain_id: z.ZodOptional<z.ZodString>;
    inbox_id: z.ZodOptional<z.ZodString>;
    sequence_id: z.ZodOptional<z.ZodString>;
    template_id: z.ZodOptional<z.ZodString>;
    spear_id: z.ZodOptional<z.ZodString>;
    received_at: z.ZodDate;
    processed_at: z.ZodOptional<z.ZodDate>;
    created_at: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    email_msg_id: string;
    from_email: string;
    to_email: string;
    subject: string;
    body_text: string;
    received_at: Date;
    id: string;
    account_id: string;
    created_at: Date;
    lead_id: string;
    classification_metadata: Record<string, unknown>;
    sequence_id?: string | undefined;
    thread_id?: string | undefined;
    body_html?: string | undefined;
    campaign_id?: string | undefined;
    domain_id?: string | undefined;
    inbox_id?: string | undefined;
    template_id?: string | undefined;
    spear_id?: string | undefined;
    outbound_email_id?: string | undefined;
    intent?: "disqualified" | "interested_no_time" | "needs_info" | "asks_link" | "stakeholder_loop" | "ooo" | "low_intent" | undefined;
    intent_confidence?: number | undefined;
    processed_at?: Date | undefined;
}, {
    email_msg_id: string;
    from_email: string;
    to_email: string;
    subject: string;
    body_text: string;
    received_at: Date;
    id: string;
    account_id: string;
    created_at: Date;
    lead_id: string;
    sequence_id?: string | undefined;
    thread_id?: string | undefined;
    body_html?: string | undefined;
    campaign_id?: string | undefined;
    domain_id?: string | undefined;
    inbox_id?: string | undefined;
    template_id?: string | undefined;
    spear_id?: string | undefined;
    outbound_email_id?: string | undefined;
    intent?: "disqualified" | "interested_no_time" | "needs_info" | "asks_link" | "stakeholder_loop" | "ooo" | "low_intent" | undefined;
    intent_confidence?: number | undefined;
    classification_metadata?: Record<string, unknown> | undefined;
    processed_at?: Date | undefined;
}>;
export type EmailInbound = z.infer<typeof EmailInboundSchema>;
/**
 * Send sequence request
 */
export declare const SendSequenceRequestSchema: z.ZodObject<{
    sequence_id: z.ZodString;
    lead_ids: z.ZodArray<z.ZodString, "many">;
    start_immediately: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    sequence_id: string;
    lead_ids: string[];
    start_immediately: boolean;
}, {
    sequence_id: string;
    lead_ids: string[];
    start_immediately?: boolean | undefined;
}>;
export type SendSequenceRequest = z.infer<typeof SendSequenceRequestSchema>;
export declare const SendSequenceResponseSchema: z.ZodObject<{
    queued_count: z.ZodNumber;
    job_ids: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    queued_count: number;
    job_ids: string[];
}, {
    queued_count: number;
    job_ids: string[];
}>;
export type SendSequenceResponse = z.infer<typeof SendSequenceResponseSchema>;
/**
 * Ingest inbound email (webhook/IMAP)
 */
export declare const IngestInboundRequestSchema: z.ZodObject<{
    email_msg_id: z.ZodString;
    thread_id: z.ZodOptional<z.ZodString>;
    from_email: z.ZodString;
    to_email: z.ZodString;
    subject: z.ZodString;
    body_text: z.ZodString;
    body_html: z.ZodOptional<z.ZodString>;
    received_at: z.ZodOptional<z.ZodDate>;
}, "strip", z.ZodTypeAny, {
    email_msg_id: string;
    from_email: string;
    to_email: string;
    subject: string;
    body_text: string;
    thread_id?: string | undefined;
    body_html?: string | undefined;
    received_at?: Date | undefined;
}, {
    email_msg_id: string;
    from_email: string;
    to_email: string;
    subject: string;
    body_text: string;
    thread_id?: string | undefined;
    body_html?: string | undefined;
    received_at?: Date | undefined;
}>;
export type IngestInboundRequest = z.infer<typeof IngestInboundRequestSchema>;
export declare const IngestInboundResponseSchema: z.ZodObject<{
    email_inbound_id: z.ZodString;
    job_id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email_inbound_id: string;
    job_id: string;
}, {
    email_inbound_id: string;
    job_id: string;
}>;
export type IngestInboundResponse = z.infer<typeof IngestInboundResponseSchema>;
//# sourceMappingURL=email.d.ts.map