import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiSecurity, ApiTags } from '@nestjs/swagger';
import {
  CreateMeetingRequest,
  CreateMeetingResponse,
} from '@platform/contracts';

import { ApiKeyGuard } from '../auth/guards/api-key.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RbacGuard } from '../auth/guards/rbac.guard';

import { MeetingsService } from './meetings.service';

@ApiTags('Meetings')
@ApiSecurity('ApiKeyAuth')
@UseGuards(ApiKeyGuard, RbacGuard)
@Controller('meetings')
export class MeetingsController {
  constructor(private readonly meetingsService: MeetingsService) {}

  @Post()
  @Roles('owner', 'ops')
  @ApiOperation({
    summary: 'Crear meeting con tracking',
    description: 'Crea meeting de 12-15 minutos con tracking heredado',
  })
  @ApiResponse({ status: 201, description: 'Meeting creado' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 404, description: 'Lead not found' })
  async create(
    @Body() request: CreateMeetingRequest
  ): Promise<CreateMeetingResponse> {
    return this.meetingsService.create(request);
  }

  @Get()
  @ApiOperation({ summary: 'Listar meetings' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, type: String })
  @ApiQuery({ name: 'lead_id', required: false, type: String })
  @ApiResponse({ status: 200, description: 'Lista de meetings' })
  async list(
    @Query('page') page = 1,
    @Query('limit') limit = 20,
    @Query('status') status?: string,
    @Query('lead_id') leadId?: string
  ) {
    return this.meetingsService.list({ page, limit, status, leadId });
  }
}

