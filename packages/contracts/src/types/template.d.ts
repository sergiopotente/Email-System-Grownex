import { z } from 'zod';
export declare const TemplateSchema: z.ZodObject<{
    id: z.ZodString;
    sequence_id: z.ZodString;
    step_number: z.ZodNumber;
    subject: z.ZodString;
    body: z.ZodString;
    delay_hours: z.ZodDefault<z.ZodNumber>;
    quality_score: z.ZodDefault<z.ZodNumber>;
    quality_checks: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    created_at: z.ZodDate;
    updated_at: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    sequence_id: string;
    subject: string;
    id: string;
    created_at: Date;
    updated_at: Date;
    body: string;
    step_number: number;
    delay_hours: number;
    quality_score: number;
    quality_checks: Record<string, unknown>;
}, {
    sequence_id: string;
    subject: string;
    id: string;
    created_at: Date;
    updated_at: Date;
    body: string;
    step_number: number;
    delay_hours?: number | undefined;
    quality_score?: number | undefined;
    quality_checks?: Record<string, unknown> | undefined;
}>;
export type Template = z.infer<typeof TemplateSchema>;
export declare const CreateTemplateSchema: z.ZodObject<Omit<{
    id: z.ZodString;
    sequence_id: z.ZodString;
    step_number: z.ZodNumber;
    subject: z.ZodString;
    body: z.ZodString;
    delay_hours: z.ZodDefault<z.ZodNumber>;
    quality_score: z.ZodDefault<z.ZodNumber>;
    quality_checks: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    created_at: z.ZodDate;
    updated_at: z.ZodDate;
}, "id" | "created_at" | "updated_at" | "quality_score" | "quality_checks">, "strip", z.ZodTypeAny, {
    sequence_id: string;
    subject: string;
    body: string;
    step_number: number;
    delay_hours: number;
}, {
    sequence_id: string;
    subject: string;
    body: string;
    step_number: number;
    delay_hours?: number | undefined;
}>;
export type CreateTemplate = z.infer<typeof CreateTemplateSchema>;
/**
 * Quality Gate validation request
 */
export declare const ValidateTemplateRequestSchema: z.ZodObject<{
    subject: z.ZodString;
    body: z.ZodString;
}, "strip", z.ZodTypeAny, {
    subject: string;
    body: string;
}, {
    subject: string;
    body: string;
}>;
export type ValidateTemplateRequest = z.infer<typeof ValidateTemplateRequestSchema>;
/**
 * Quality Gate checks
 */
export declare const QualityGateCheckSchema: z.ZodObject<{
    passed: z.ZodBoolean;
    message: z.ZodString;
}, "strip", z.ZodTypeAny, {
    message: string;
    passed: boolean;
}, {
    message: string;
    passed: boolean;
}>;
export type QualityGateCheck = z.infer<typeof QualityGateCheckSchema>;
export declare const QualityGateResultSchema: z.ZodObject<{
    overall_score: z.ZodNumber;
    passed: z.ZodBoolean;
    checks: z.ZodObject<{
        word_count: z.ZodObject<{
            passed: z.ZodBoolean;
            message: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            message: string;
            passed: boolean;
        }, {
            message: string;
            passed: boolean;
        }>;
        has_cta: z.ZodObject<{
            passed: z.ZodBoolean;
            message: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            message: string;
            passed: boolean;
        }, {
            message: string;
            passed: boolean;
        }>;
        link_count: z.ZodObject<{
            passed: z.ZodBoolean;
            message: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            message: string;
            passed: boolean;
        }, {
            message: string;
            passed: boolean;
        }>;
        personalization: z.ZodObject<{
            passed: z.ZodBoolean;
            message: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            message: string;
            passed: boolean;
        }, {
            message: string;
            passed: boolean;
        }>;
        pii_scan: z.ZodObject<{
            passed: z.ZodBoolean;
            message: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            message: string;
            passed: boolean;
        }, {
            message: string;
            passed: boolean;
        }>;
        tone: z.ZodObject<{
            passed: z.ZodBoolean;
            message: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            message: string;
            passed: boolean;
        }, {
            message: string;
            passed: boolean;
        }>;
    }, "strip", z.ZodTypeAny, {
        word_count: {
            message: string;
            passed: boolean;
        };
        has_cta: {
            message: string;
            passed: boolean;
        };
        link_count: {
            message: string;
            passed: boolean;
        };
        personalization: {
            message: string;
            passed: boolean;
        };
        pii_scan: {
            message: string;
            passed: boolean;
        };
        tone: {
            message: string;
            passed: boolean;
        };
    }, {
        word_count: {
            message: string;
            passed: boolean;
        };
        has_cta: {
            message: string;
            passed: boolean;
        };
        link_count: {
            message: string;
            passed: boolean;
        };
        personalization: {
            message: string;
            passed: boolean;
        };
        pii_scan: {
            message: string;
            passed: boolean;
        };
        tone: {
            message: string;
            passed: boolean;
        };
    }>;
}, "strip", z.ZodTypeAny, {
    overall_score: number;
    passed: boolean;
    checks: {
        word_count: {
            message: string;
            passed: boolean;
        };
        has_cta: {
            message: string;
            passed: boolean;
        };
        link_count: {
            message: string;
            passed: boolean;
        };
        personalization: {
            message: string;
            passed: boolean;
        };
        pii_scan: {
            message: string;
            passed: boolean;
        };
        tone: {
            message: string;
            passed: boolean;
        };
    };
}, {
    overall_score: number;
    passed: boolean;
    checks: {
        word_count: {
            message: string;
            passed: boolean;
        };
        has_cta: {
            message: string;
            passed: boolean;
        };
        link_count: {
            message: string;
            passed: boolean;
        };
        personalization: {
            message: string;
            passed: boolean;
        };
        pii_scan: {
            message: string;
            passed: boolean;
        };
        tone: {
            message: string;
            passed: boolean;
        };
    };
}>;
export type QualityGateResult = z.infer<typeof QualityGateResultSchema>;
export declare const ValidateTemplateResponseSchema: z.ZodObject<{
    result: z.ZodObject<{
        overall_score: z.ZodNumber;
        passed: z.ZodBoolean;
        checks: z.ZodObject<{
            word_count: z.ZodObject<{
                passed: z.ZodBoolean;
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
                passed: boolean;
            }, {
                message: string;
                passed: boolean;
            }>;
            has_cta: z.ZodObject<{
                passed: z.ZodBoolean;
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
                passed: boolean;
            }, {
                message: string;
                passed: boolean;
            }>;
            link_count: z.ZodObject<{
                passed: z.ZodBoolean;
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
                passed: boolean;
            }, {
                message: string;
                passed: boolean;
            }>;
            personalization: z.ZodObject<{
                passed: z.ZodBoolean;
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
                passed: boolean;
            }, {
                message: string;
                passed: boolean;
            }>;
            pii_scan: z.ZodObject<{
                passed: z.ZodBoolean;
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
                passed: boolean;
            }, {
                message: string;
                passed: boolean;
            }>;
            tone: z.ZodObject<{
                passed: z.ZodBoolean;
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
                passed: boolean;
            }, {
                message: string;
                passed: boolean;
            }>;
        }, "strip", z.ZodTypeAny, {
            word_count: {
                message: string;
                passed: boolean;
            };
            has_cta: {
                message: string;
                passed: boolean;
            };
            link_count: {
                message: string;
                passed: boolean;
            };
            personalization: {
                message: string;
                passed: boolean;
            };
            pii_scan: {
                message: string;
                passed: boolean;
            };
            tone: {
                message: string;
                passed: boolean;
            };
        }, {
            word_count: {
                message: string;
                passed: boolean;
            };
            has_cta: {
                message: string;
                passed: boolean;
            };
            link_count: {
                message: string;
                passed: boolean;
            };
            personalization: {
                message: string;
                passed: boolean;
            };
            pii_scan: {
                message: string;
                passed: boolean;
            };
            tone: {
                message: string;
                passed: boolean;
            };
        }>;
    }, "strip", z.ZodTypeAny, {
        overall_score: number;
        passed: boolean;
        checks: {
            word_count: {
                message: string;
                passed: boolean;
            };
            has_cta: {
                message: string;
                passed: boolean;
            };
            link_count: {
                message: string;
                passed: boolean;
            };
            personalization: {
                message: string;
                passed: boolean;
            };
            pii_scan: {
                message: string;
                passed: boolean;
            };
            tone: {
                message: string;
                passed: boolean;
            };
        };
    }, {
        overall_score: number;
        passed: boolean;
        checks: {
            word_count: {
                message: string;
                passed: boolean;
            };
            has_cta: {
                message: string;
                passed: boolean;
            };
            link_count: {
                message: string;
                passed: boolean;
            };
            personalization: {
                message: string;
                passed: boolean;
            };
            pii_scan: {
                message: string;
                passed: boolean;
            };
            tone: {
                message: string;
                passed: boolean;
            };
        };
    }>;
}, "strip", z.ZodTypeAny, {
    result: {
        overall_score: number;
        passed: boolean;
        checks: {
            word_count: {
                message: string;
                passed: boolean;
            };
            has_cta: {
                message: string;
                passed: boolean;
            };
            link_count: {
                message: string;
                passed: boolean;
            };
            personalization: {
                message: string;
                passed: boolean;
            };
            pii_scan: {
                message: string;
                passed: boolean;
            };
            tone: {
                message: string;
                passed: boolean;
            };
        };
    };
}, {
    result: {
        overall_score: number;
        passed: boolean;
        checks: {
            word_count: {
                message: string;
                passed: boolean;
            };
            has_cta: {
                message: string;
                passed: boolean;
            };
            link_count: {
                message: string;
                passed: boolean;
            };
            personalization: {
                message: string;
                passed: boolean;
            };
            pii_scan: {
                message: string;
                passed: boolean;
            };
            tone: {
                message: string;
                passed: boolean;
            };
        };
    };
}>;
export type ValidateTemplateResponse = z.infer<typeof ValidateTemplateResponseSchema>;
//# sourceMappingURL=template.d.ts.map