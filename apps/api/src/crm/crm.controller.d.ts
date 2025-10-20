import { CrmService } from './crm.service';
export declare class CrmController {
    private readonly crmService;
    constructor(crmService: CrmService);
    syncHubspotMeeting(body: {
        meeting_id: string;
    }): Promise<{
        success: boolean;
        hubspot_meeting_id: string;
        synced_at: string;
    }>;
    syncGhlOpportunity(body: {
        deal_id: string;
    }): Promise<{
        success: boolean;
        ghl_contact_id: string;
        ghl_opportunity_id: string;
        synced_at: string;
    }>;
}
//# sourceMappingURL=crm.controller.d.ts.map