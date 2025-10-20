import { z } from 'zod';
export declare const MeetingStatusSchema: z.ZodEnum<["scheduled", "completed", "no_show", "cancelled", "rescheduled"]>;
export type MeetingStatus = z.infer<typeof MeetingStatusSchema>;
export declare const MeetingSchema: z.ZodObject<{
    id: z.ZodString;
    account_id: z.ZodString;
    lead_id: z.ZodString;
    inbound_email_id: z.ZodOptional<z.ZodString>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    start_at: z.ZodDate;
    end_at: z.ZodDate;
    timezone: z.ZodString;
    location: z.ZodOptional<z.ZodString>;
    calendar_event_id: z.ZodOptional<z.ZodString>;
    ics_data: z.ZodOptional<z.ZodString>;
    status: z.ZodDefault<z.ZodEnum<["scheduled", "completed", "no_show", "cancelled", "rescheduled"]>>;
    completed_at: z.ZodOptional<z.ZodDate>;
    tracking: z.ZodObject<{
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
    created_at: z.ZodDate;
    updated_at: z.ZodDate;
}, "strip", z.ZodTypeAny, {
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
}, {
    timezone: string;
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
    status?: "scheduled" | "completed" | "no_show" | "cancelled" | "rescheduled" | undefined;
    inbound_email_id?: string | undefined;
    calendar_event_id?: string | undefined;
    ics_data?: string | undefined;
    completed_at?: Date | undefined;
}>;
export type Meeting = z.infer<typeof MeetingSchema>;
/**
 * Create meeting request
 */
export declare const CreateMeetingRequestSchema: z.ZodObject<{
    lead_id: z.ZodString;
    inbound_email_id: z.ZodOptional<z.ZodString>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    start_at: z.ZodDate;
    timezone: z.ZodString;
    duration_minutes: z.ZodDefault<z.ZodNumber>;
    tracking: z.ZodObject<{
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
}, "strip", z.ZodTypeAny, {
    timezone: string;
    title: string;
    lead_id: string;
    start_at: Date;
    duration_minutes: number;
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
    description?: string | undefined;
    inbound_email_id?: string | undefined;
}, {
    timezone: string;
    title: string;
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
    description?: string | undefined;
    inbound_email_id?: string | undefined;
    duration_minutes?: number | undefined;
}>;
export type CreateMeetingRequest = z.infer<typeof CreateMeetingRequestSchema>;
export declare const CreateMeetingResponseSchema: z.ZodObject<{
    meeting: z.ZodObject<{
        id: z.ZodString;
        account_id: z.ZodString;
        lead_id: z.ZodString;
        inbound_email_id: z.ZodOptional<z.ZodString>;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        start_at: z.ZodDate;
        end_at: z.ZodDate;
        timezone: z.ZodString;
        location: z.ZodOptional<z.ZodString>;
        calendar_event_id: z.ZodOptional<z.ZodString>;
        ics_data: z.ZodOptional<z.ZodString>;
        status: z.ZodDefault<z.ZodEnum<["scheduled", "completed", "no_show", "cancelled", "rescheduled"]>>;
        completed_at: z.ZodOptional<z.ZodDate>;
        tracking: z.ZodObject<{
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
        created_at: z.ZodDate;
        updated_at: z.ZodDate;
    }, "strip", z.ZodTypeAny, {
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
    }, {
        timezone: string;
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
        status?: "scheduled" | "completed" | "no_show" | "cancelled" | "rescheduled" | undefined;
        inbound_email_id?: string | undefined;
        calendar_event_id?: string | undefined;
        ics_data?: string | undefined;
        completed_at?: Date | undefined;
    }>;
    calendar_link: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    meeting: {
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
    };
    calendar_link?: string | undefined;
}, {
    meeting: {
        timezone: string;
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
        status?: "scheduled" | "completed" | "no_show" | "cancelled" | "rescheduled" | undefined;
        inbound_email_id?: string | undefined;
        calendar_event_id?: string | undefined;
        ics_data?: string | undefined;
        completed_at?: Date | undefined;
    };
    calendar_link?: string | undefined;
}>;
export type CreateMeetingResponse = z.infer<typeof CreateMeetingResponseSchema>;
/**
 * Setter reply request (draft respuesta con slots)
 */
export declare const SetterReplyRequestSchema: z.ZodObject<{
    inbound_email_id: z.ZodString;
    preferred_dates: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    calendar_link: z.ZodOptional<z.ZodString>;
    setter_mode: z.ZodDefault<z.ZodEnum<["human", "ai_assisted", "full_ai"]>>;
}, "strip", z.ZodTypeAny, {
    inbound_email_id: string;
    setter_mode: "human" | "ai_assisted" | "full_ai";
    calendar_link?: string | undefined;
    preferred_dates?: string[] | undefined;
}, {
    inbound_email_id: string;
    setter_mode?: "human" | "ai_assisted" | "full_ai" | undefined;
    calendar_link?: string | undefined;
    preferred_dates?: string[] | undefined;
}>;
export type SetterReplyRequest = z.infer<typeof SetterReplyRequestSchema>;
export declare const SetterReplyResponseSchema: z.ZodObject<{
    draft_subject: z.ZodString;
    draft_body: z.ZodString;
    slots: z.ZodOptional<z.ZodObject<{
        date_options: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        time_options: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        calendar_link: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        calendar_link?: string | undefined;
        date_options?: string[] | undefined;
        time_options?: string[] | undefined;
    }, {
        calendar_link?: string | undefined;
        date_options?: string[] | undefined;
        time_options?: string[] | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    draft_subject: string;
    draft_body: string;
    slots?: {
        calendar_link?: string | undefined;
        date_options?: string[] | undefined;
        time_options?: string[] | undefined;
    } | undefined;
}, {
    draft_subject: string;
    draft_body: string;
    slots?: {
        calendar_link?: string | undefined;
        date_options?: string[] | undefined;
        time_options?: string[] | undefined;
    } | undefined;
}>;
export type SetterReplyResponse = z.infer<typeof SetterReplyResponseSchema>;
//# sourceMappingURL=meeting.d.ts.map