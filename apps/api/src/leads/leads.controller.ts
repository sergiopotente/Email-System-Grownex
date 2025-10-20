import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { ImportLeads } from '@platform/contracts';

import { ApiKeyGuard } from '../auth/guards/api-key.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RbacGuard } from '../auth/guards/rbac.guard';

import { LeadsService } from './leads.service';

@ApiTags('Leads')
@ApiSecurity('ApiKeyAuth')
@UseGuards(ApiKeyGuard, RbacGuard)
@Controller('leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Post()
  @Roles('owner', 'ops')
  @ApiOperation({ summary: 'Importar leads' })
  @ApiResponse({ status: 201, description: 'Leads importados' })
  async import(@Body() data: ImportLeads) {
    return this.leadsService.import(data);
  }

  @Get()
  @ApiOperation({ summary: 'Listar leads' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, type: String })
  @ApiResponse({ status: 200, description: 'Lista de leads' })
  async list(
    @Query('page') page = 1,
    @Query('limit') limit = 20,
    @Query('status') status?: string
  ) {
    return this.leadsService.list({ page, limit, status });
  }
}

