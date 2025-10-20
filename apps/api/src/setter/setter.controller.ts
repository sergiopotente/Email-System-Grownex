import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiSecurity, ApiTags } from '@nestjs/swagger';
import {
  SetterReplyRequest,
  SetterReplyResponse,
} from '@platform/contracts';

import { ApiKeyGuard } from '../auth/guards/api-key.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RbacGuard } from '../auth/guards/rbac.guard';

import { SetterService } from './setter.service';

@ApiTags('Setter')
@ApiSecurity('ApiKeyAuth')
@UseGuards(ApiKeyGuard, RbacGuard)
@Controller('setter')
export class SetterController {
  constructor(private readonly setterService: SetterService) {}

  @Post('reply')
  @Roles('owner', 'ops')
  @ApiOperation({
    summary: 'Generar draft de respuesta con slots',
    description: 'Draft respuesta del Setter con opciones de fecha/hora',
  })
  @ApiResponse({ status: 200, description: 'Draft generado' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 404, description: 'Email inbound not found' })
  async reply(
    @Body() request: SetterReplyRequest
  ): Promise<SetterReplyResponse> {
    return this.setterService.generateReply(request);
  }
}

