"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CrmService = void 0;
const common_1 = require("@nestjs/common");
/**
 * CRM Service - Stubs para integraciones
 * HubSpot y GoHighLevel
 */
let CrmService = class CrmService {
    async syncHubspotMeeting(meetingId) {
        // TODO: Fetch meeting from DB
        // TODO: Call HubSpot API to create/update meeting
        // Stub response
        return {
            success: true,
            hubspot_meeting_id: `hs_meeting_${meetingId}`,
            synced_at: new Date().toISOString(),
        };
    }
    async syncGhlOpportunity(dealId) {
        // TODO: Fetch deal from DB
        // TODO: Call GoHighLevel API to create/update Contact and Opportunity
        // Stub response
        return {
            success: true,
            ghl_contact_id: `ghl_contact_${dealId}`,
            ghl_opportunity_id: `ghl_opp_${dealId}`,
            synced_at: new Date().toISOString(),
        };
    }
};
exports.CrmService = CrmService;
exports.CrmService = CrmService = __decorate([
    (0, common_1.Injectable)()
], CrmService);
//# sourceMappingURL=crm.service.js.map