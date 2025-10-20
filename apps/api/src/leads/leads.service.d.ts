import { ImportLeads } from '@platform/contracts';
export declare class LeadsService {
    import(data: ImportLeads): Promise<{
        imported_count: number;
        lead_ids: `${string}-${string}-${string}-${string}-${string}`[];
    }>;
    list(params: {
        page: number;
        limit: number;
        status?: string;
    }): Promise<{
        data: {
            status: "new" | "contacted" | "responded" | "booked" | "qualified" | "disqualified";
            id: string;
            account_id: string;
            email: string;
            enrichment_data: Record<string, unknown>;
            created_at: Date;
            updated_at: Date;
            location?: string | undefined;
            first_name?: string | undefined;
            last_name?: string | undefined;
            company?: string | undefined;
            title?: string | undefined;
            linkedin_url?: string | undefined;
            website?: string | undefined;
            company_size?: string | undefined;
            industry?: string | undefined;
        }[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
}
//# sourceMappingURL=leads.service.d.ts.map