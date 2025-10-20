import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiSecurity, ApiTags } from '@nestjs/swagger';

import { ApiKeyGuard } from '../auth/guards/api-key.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RbacGuard } from '../auth/guards/rbac.guard';

import { CrmService } from './crm.service';

@ApiTags('CRM')
@ApiSecurity('ApiKeyAuth')
@UseGuards(ApiKeyGuard, RbacGuard)
@Controller('crm')
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @Post('hubspot/sync-meeting')
  @Roles('owner', 'ops')
  @ApiOperation({
    summary: 'Sincronizar meeting a HubSpot',
    description: 'Stub - crea Meeting en HubSpot con tracking heredado',
  })
  @ApiResponse({ status: 200, description: 'Sync iniciado' })
  async syncHubspotMeeting(@Body() body: { meeting_id: string }) {
    return this.crmService.syncHubspotMeeting(body.meeting_id);
  }

  @Post('ghl/sync-opportunity')
  @Roles('owner', 'ops')
  @ApiOperation({
    summary: 'Sincronizar oportunidad a GoHighLevel',
    description: 'Stub - crea/actualiza Contact y Opportunity en GHL',
  })
  @ApiResponse({ status: 200, description: 'Sync iniciado' })
  async syncGhlOpportunity(@Body() body: { deal_id: string }) {
    return this.crmService.syncGhlOpportunity(body.deal_id);
  }
}

