import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiSecurity, ApiTags } from '@nestjs/swagger';
import {
  IngestInboundRequest,
  IngestInboundResponse,
  SendSequenceRequest,
  SendSequenceResponse,
} from '@platform/contracts';

import { ApiKeyGuard } from '../auth/guards/api-key.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RbacGuard } from '../auth/guards/rbac.guard';

import { EmailService } from './email.service';

@ApiTags('Emails')
@ApiSecurity('ApiKeyAuth')
@UseGuards(ApiKeyGuard, RbacGuard)
@Controller()
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Post('send')
  @Roles('owner', 'ops')
  @ApiOperation({
    summary: 'Encolar secuencia de emails',
    description: 'Encola emails respetando rate limits y adaptive throttling',
  })
  @ApiResponse({ status: 200, description: 'Secuencia encolada' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async send(
    @Body() request: SendSequenceRequest
  ): Promise<SendSequenceResponse> {
    return this.emailService.sendSequence(request);
  }

  @Post('inbound')
  @Roles('owner', 'ops')
  @ApiOperation({
    summary: 'Ingestar email inbound',
    description: 'Webhook o IMAP para procesar respuestas',
  })
  @ApiResponse({ status: 200, description: 'Email encolado para procesamiento' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async inbound(
    @Body() request: IngestInboundRequest
  ): Promise<IngestInboundResponse> {
    return this.emailService.ingestInbound(request);
  }
}

