import { z } from 'zod';
export declare const AccountSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    domain: z.ZodString;
    api_key_hash: z.ZodString;
    settings: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    created_at: z.ZodDate;
    updated_at: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    name: string;
    domain: string;
    id: string;
    created_at: Date;
    updated_at: Date;
    api_key_hash: string;
    settings: Record<string, unknown>;
}, {
    name: string;
    domain: string;
    id: string;
    created_at: Date;
    updated_at: Date;
    api_key_hash: string;
    settings?: Record<string, unknown> | undefined;
}>;
export type Account = z.infer<typeof AccountSchema>;
export declare const CreateAccountSchema: z.ZodObject<Omit<{
    id: z.ZodString;
    name: z.ZodString;
    domain: z.ZodString;
    api_key_hash: z.ZodString;
    settings: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    created_at: z.ZodDate;
    updated_at: z.ZodDate;
}, "id" | "created_at" | "updated_at">, "strip", z.ZodTypeAny, {
    name: string;
    domain: string;
    api_key_hash: string;
    settings: Record<string, unknown>;
}, {
    name: string;
    domain: string;
    api_key_hash: string;
    settings?: Record<string, unknown> | undefined;
}>;
export type CreateAccount = z.infer<typeof CreateAccountSchema>;
export declare const AccountSettingsSchema: z.ZodObject<{
    rate_limit_cold_emails_per_day: z.ZodDefault<z.ZodNumber>;
    rate_limit_email_per_lead_hours: z.ZodDefault<z.ZodNumber>;
    throttle_hard_bounce_percent: z.ZodDefault<z.ZodNumber>;
    throttle_complaint_percent: z.ZodDefault<z.ZodNumber>;
    timezone: z.ZodDefault<z.ZodString>;
    language: z.ZodDefault<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    timezone: string;
    rate_limit_cold_emails_per_day: number;
    rate_limit_email_per_lead_hours: number;
    throttle_hard_bounce_percent: number;
    throttle_complaint_percent: number;
    language: string;
}, {
    timezone?: string | undefined;
    rate_limit_cold_emails_per_day?: number | undefined;
    rate_limit_email_per_lead_hours?: number | undefined;
    throttle_hard_bounce_percent?: number | undefined;
    throttle_complaint_percent?: number | undefined;
    language?: string | undefined;
}>;
export type AccountSettings = z.infer<typeof AccountSettingsSchema>;
//# sourceMappingURL=account.d.ts.map