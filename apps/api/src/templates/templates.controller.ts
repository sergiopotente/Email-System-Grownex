import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiSecurity, ApiTags } from '@nestjs/swagger';
import {
  ValidateTemplateRequest,
  ValidateTemplateResponse,
} from '@platform/contracts';

import { ApiKeyGuard } from '../auth/guards/api-key.guard';

import { TemplatesService } from './templates.service';

@ApiTags('Templates')
@ApiSecurity('ApiKeyAuth')
@UseGuards(ApiKeyGuard)
@Controller('templates')
export class TemplatesController {
  constructor(private readonly templatesService: TemplatesService) {}

  @Post('validate')
  @ApiOperation({
    summary: 'Validar template con Quality Gate',
    description: 'Valida template según reglas de calidad',
  })
  @ApiResponse({ status: 200, description: 'Validación completada' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async validate(
    @Body() request: ValidateTemplateRequest
  ): Promise<ValidateTemplateResponse> {
    return this.templatesService.validate(request);
  }
}

