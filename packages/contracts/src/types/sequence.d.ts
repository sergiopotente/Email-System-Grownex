import { z } from 'zod';
export declare const SequenceStatusSchema: z.ZodEnum<["draft", "active", "paused", "completed"]>;
export type SequenceStatus = z.infer<typeof SequenceStatusSchema>;
export declare const SequenceSchema: z.ZodObject<{
    id: z.ZodString;
    account_id: z.ZodString;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    status: z.ZodDefault<z.ZodEnum<["draft", "active", "paused", "completed"]>>;
    campaign_id: z.ZodString;
    domain_id: z.ZodString;
    inbox_id: z.ZodString;
    created_at: z.ZodDate;
    updated_at: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    name: string;
    status: "completed" | "draft" | "active" | "paused";
    id: string;
    account_id: string;
    created_at: Date;
    updated_at: Date;
    campaign_id: string;
    domain_id: string;
    inbox_id: string;
    description?: string | undefined;
}, {
    name: string;
    id: string;
    account_id: string;
    created_at: Date;
    updated_at: Date;
    campaign_id: string;
    domain_id: string;
    inbox_id: string;
    description?: string | undefined;
    status?: "completed" | "draft" | "active" | "paused" | undefined;
}>;
export type Sequence = z.infer<typeof SequenceSchema>;
export declare const CreateSequenceSchema: z.ZodObject<Omit<{
    id: z.ZodString;
    account_id: z.ZodString;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    status: z.ZodDefault<z.ZodEnum<["draft", "active", "paused", "completed"]>>;
    campaign_id: z.ZodString;
    domain_id: z.ZodString;
    inbox_id: z.ZodString;
    created_at: z.ZodDate;
    updated_at: z.ZodDate;
}, "id" | "created_at" | "updated_at">, "strip", z.ZodTypeAny, {
    name: string;
    status: "completed" | "draft" | "active" | "paused";
    account_id: string;
    campaign_id: string;
    domain_id: string;
    inbox_id: string;
    description?: string | undefined;
}, {
    name: string;
    account_id: string;
    campaign_id: string;
    domain_id: string;
    inbox_id: string;
    description?: string | undefined;
    status?: "completed" | "draft" | "active" | "paused" | undefined;
}>;
export type CreateSequence = z.infer<typeof CreateSequenceSchema>;
export declare const UpdateSequenceSchema: z.ZodObject<{
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    name: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodDefault<z.ZodEnum<["draft", "active", "paused", "completed"]>>>;
    campaign_id: z.ZodOptional<z.ZodString>;
    domain_id: z.ZodOptional<z.ZodString>;
    inbox_id: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    description?: string | undefined;
    name?: string | undefined;
    status?: "completed" | "draft" | "active" | "paused" | undefined;
    campaign_id?: string | undefined;
    domain_id?: string | undefined;
    inbox_id?: string | undefined;
}, {
    description?: string | undefined;
    name?: string | undefined;
    status?: "completed" | "draft" | "active" | "paused" | undefined;
    campaign_id?: string | undefined;
    domain_id?: string | undefined;
    inbox_id?: string | undefined;
}>;
export type UpdateSequence = z.infer<typeof UpdateSequenceSchema>;
//# sourceMappingURL=sequence.d.ts.map