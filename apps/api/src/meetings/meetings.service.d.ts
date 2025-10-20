import { CreateMeetingRequest, CreateMeetingResponse } from '@platform/contracts';
import { QueueService } from '../queue/queue.service';
export declare class MeetingsService {
    private readonly queueService?;
    constructor(queueService?: QueueService | undefined);
    create(request: CreateMeetingRequest): Promise<CreateMeetingResponse>;
    list(params: {
        page: number;
        limit: number;
        status?: string;
        leadId?: string;
    }): Promise<{
        data: {
            timezone: string;
            status: "scheduled" | "completed" | "no_show" | "cancelled" | "rescheduled";
            id: string;
            account_id: string;
            title: string;
            created_at: Date;
            updated_at: Date;
            lead_id: string;
            start_at: Date;
            tracking: {
                lead_id: string;
                campaign_id: string;
                domain_id: string;
                inbox_id: string;
                sequence_id?: string | undefined;
                email_msg_id?: string | undefined;
                template_id?: string | undefined;
                spear_id?: string | undefined;
                setter_mode?: "human" | "ai_assisted" | "full_ai" | undefined;
            };
            end_at: Date;
            description?: string | undefined;
            location?: string | undefined;
            inbound_email_id?: string | undefined;
            calendar_event_id?: string | undefined;
            ics_data?: string | undefined;
            completed_at?: Date | undefined;
        }[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
}
//# sourceMappingURL=meetings.service.d.ts.map