/**
 * CRM Service - Stubs para integraciones
 * HubSpot y GoHighLevel
 */
export declare class CrmService {
    syncHubspotMeeting(meetingId: string): Promise<{
        success: boolean;
        hubspot_meeting_id: string;
        synced_at: string;
    }>;
    syncGhlOpportunity(dealId: string): Promise<{
        success: boolean;
        ghl_contact_id: string;
        ghl_opportunity_id: string;
        synced_at: string;
    }>;
}
//# sourceMappingURL=crm.service.d.ts.map