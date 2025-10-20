import { z } from 'zod';
/**
 * Evidence: fuente de información para personalización
 */
export declare const EvidenceSchema: z.ZodObject<{
    source: z.ZodString;
    url: z.ZodOptional<z.ZodString>;
    snippet: z.ZodString;
}, "strip", z.ZodTypeAny, {
    source: string;
    snippet: string;
    url?: string | undefined;
}, {
    source: string;
    snippet: string;
    url?: string | undefined;
}>;
export type Evidence = z.infer<typeof EvidenceSchema>;
/**
 * MicroCase: caso de uso específico con KPI
 */
export declare const MicroCaseSchema: z.ZodObject<{
    kpi: z.ZodString;
    current_state: z.ZodOptional<z.ZodString>;
    potential_impact: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    kpi: string;
    current_state?: string | undefined;
    potential_impact?: string | undefined;
}, {
    kpi: string;
    current_state?: string | undefined;
    potential_impact?: string | undefined;
}>;
export type MicroCase = z.infer<typeof MicroCaseSchema>;
/**
 * Spear: research específico para personalización
 */
export declare const SpearSchema: z.ZodObject<{
    id: z.ZodString;
    lead_id: z.ZodString;
    evidence: z.ZodArray<z.ZodObject<{
        source: z.ZodString;
        url: z.ZodOptional<z.ZodString>;
        snippet: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        source: string;
        snippet: string;
        url?: string | undefined;
    }, {
        source: string;
        snippet: string;
        url?: string | undefined;
    }>, "many">;
    pain: z.ZodString;
    hypothesis: z.ZodString;
    micro_case: z.ZodOptional<z.ZodObject<{
        kpi: z.ZodString;
        current_state: z.ZodOptional<z.ZodString>;
        potential_impact: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        kpi: string;
        current_state?: string | undefined;
        potential_impact?: string | undefined;
    }, {
        kpi: string;
        current_state?: string | undefined;
        potential_impact?: string | undefined;
    }>>;
    confidence: z.ZodDefault<z.ZodNumber>;
    created_at: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    id: string;
    created_at: Date;
    lead_id: string;
    evidence: {
        source: string;
        snippet: string;
        url?: string | undefined;
    }[];
    pain: string;
    hypothesis: string;
    confidence: number;
    micro_case?: {
        kpi: string;
        current_state?: string | undefined;
        potential_impact?: string | undefined;
    } | undefined;
}, {
    id: string;
    created_at: Date;
    lead_id: string;
    evidence: {
        source: string;
        snippet: string;
        url?: string | undefined;
    }[];
    pain: string;
    hypothesis: string;
    micro_case?: {
        kpi: string;
        current_state?: string | undefined;
        potential_impact?: string | undefined;
    } | undefined;
    confidence?: number | undefined;
}>;
export type Spear = z.infer<typeof SpearSchema>;
export declare const CreateSpearSchema: z.ZodObject<Omit<{
    id: z.ZodString;
    lead_id: z.ZodString;
    evidence: z.ZodArray<z.ZodObject<{
        source: z.ZodString;
        url: z.ZodOptional<z.ZodString>;
        snippet: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        source: string;
        snippet: string;
        url?: string | undefined;
    }, {
        source: string;
        snippet: string;
        url?: string | undefined;
    }>, "many">;
    pain: z.ZodString;
    hypothesis: z.ZodString;
    micro_case: z.ZodOptional<z.ZodObject<{
        kpi: z.ZodString;
        current_state: z.ZodOptional<z.ZodString>;
        potential_impact: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        kpi: string;
        current_state?: string | undefined;
        potential_impact?: string | undefined;
    }, {
        kpi: string;
        current_state?: string | undefined;
        potential_impact?: string | undefined;
    }>>;
    confidence: z.ZodDefault<z.ZodNumber>;
    created_at: z.ZodDate;
}, "id" | "created_at">, "strip", z.ZodTypeAny, {
    lead_id: string;
    evidence: {
        source: string;
        snippet: string;
        url?: string | undefined;
    }[];
    pain: string;
    hypothesis: string;
    confidence: number;
    micro_case?: {
        kpi: string;
        current_state?: string | undefined;
        potential_impact?: string | undefined;
    } | undefined;
}, {
    lead_id: string;
    evidence: {
        source: string;
        snippet: string;
        url?: string | undefined;
    }[];
    pain: string;
    hypothesis: string;
    micro_case?: {
        kpi: string;
        current_state?: string | undefined;
        potential_impact?: string | undefined;
    } | undefined;
    confidence?: number | undefined;
}>;
export type CreateSpear = z.infer<typeof CreateSpearSchema>;
/**
 * Request para generar SPEAR usando IA
 */
export declare const GenerateSpearRequestSchema: z.ZodObject<{
    lead_id: z.ZodString;
    use_linkedin: z.ZodDefault<z.ZodBoolean>;
    use_company_website: z.ZodDefault<z.ZodBoolean>;
    use_news: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    lead_id: string;
    use_linkedin: boolean;
    use_company_website: boolean;
    use_news: boolean;
}, {
    lead_id: string;
    use_linkedin?: boolean | undefined;
    use_company_website?: boolean | undefined;
    use_news?: boolean | undefined;
}>;
export type GenerateSpearRequest = z.infer<typeof GenerateSpearRequestSchema>;
/**
 * Response del endpoint de generación SPEAR
 */
export declare const GenerateSpearResponseSchema: z.ZodObject<{
    spear: z.ZodObject<{
        id: z.ZodString;
        lead_id: z.ZodString;
        evidence: z.ZodArray<z.ZodObject<{
            source: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            snippet: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            source: string;
            snippet: string;
            url?: string | undefined;
        }, {
            source: string;
            snippet: string;
            url?: string | undefined;
        }>, "many">;
        pain: z.ZodString;
        hypothesis: z.ZodString;
        micro_case: z.ZodOptional<z.ZodObject<{
            kpi: z.ZodString;
            current_state: z.ZodOptional<z.ZodString>;
            potential_impact: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            kpi: string;
            current_state?: string | undefined;
            potential_impact?: string | undefined;
        }, {
            kpi: string;
            current_state?: string | undefined;
            potential_impact?: string | undefined;
        }>>;
        confidence: z.ZodDefault<z.ZodNumber>;
        created_at: z.ZodDate;
    }, "strip", z.ZodTypeAny, {
        id: string;
        created_at: Date;
        lead_id: string;
        evidence: {
            source: string;
            snippet: string;
            url?: string | undefined;
        }[];
        pain: string;
        hypothesis: string;
        confidence: number;
        micro_case?: {
            kpi: string;
            current_state?: string | undefined;
            potential_impact?: string | undefined;
        } | undefined;
    }, {
        id: string;
        created_at: Date;
        lead_id: string;
        evidence: {
            source: string;
            snippet: string;
            url?: string | undefined;
        }[];
        pain: string;
        hypothesis: string;
        micro_case?: {
            kpi: string;
            current_state?: string | undefined;
            potential_impact?: string | undefined;
        } | undefined;
        confidence?: number | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    spear: {
        id: string;
        created_at: Date;
        lead_id: string;
        evidence: {
            source: string;
            snippet: string;
            url?: string | undefined;
        }[];
        pain: string;
        hypothesis: string;
        confidence: number;
        micro_case?: {
            kpi: string;
            current_state?: string | undefined;
            potential_impact?: string | undefined;
        } | undefined;
    };
}, {
    spear: {
        id: string;
        created_at: Date;
        lead_id: string;
        evidence: {
            source: string;
            snippet: string;
            url?: string | undefined;
        }[];
        pain: string;
        hypothesis: string;
        micro_case?: {
            kpi: string;
            current_state?: string | undefined;
            potential_impact?: string | undefined;
        } | undefined;
        confidence?: number | undefined;
    };
}>;
export type GenerateSpearResponse = z.infer<typeof GenerateSpearResponseSchema>;
//# sourceMappingURL=spear.d.ts.map