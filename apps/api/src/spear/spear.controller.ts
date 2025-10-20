import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiSecurity, ApiTags } from '@nestjs/swagger';
import {
  GenerateSpearRequest,
  GenerateSpearResponse,
} from '@platform/contracts';

import { ApiKeyGuard } from '../auth/guards/api-key.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RbacGuard } from '../auth/guards/rbac.guard';

import { SpearService } from './spear.service';

@ApiTags('SPEAR')
@ApiSecurity('ApiKeyAuth')
@UseGuards(ApiKeyGuard, RbacGuard)
@Controller('spear')
export class SpearController {
  constructor(private readonly spearService: SpearService) {}

  @Post()
  @Roles('owner', 'ops')
  @ApiOperation({
    summary: 'Generar SPEAR para lead',
    description:
      'Usa IA para generar research personalizado (evidence + pain + hypothesis)',
  })
  @ApiResponse({ status: 200, description: 'SPEAR generado exitosamente' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Lead not found' })
  async generate(
    @Body() request: GenerateSpearRequest
  ): Promise<GenerateSpearResponse> {
    return this.spearService.generate(request);
  }
}

