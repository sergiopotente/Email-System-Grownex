import { Injectable, Optional } from '@nestjs/common';
import {
  IngestInboundRequest,
  IngestInboundResponse,
  SendSequenceRequest,
  SendSequenceResponse,
} from '@platform/contracts';

import { QueueService } from '../queue/queue.service';

@Injectable()
export class EmailService {
  constructor(@Optional() private readonly queueService?: QueueService) {}

  async sendSequence(
    request: SendSequenceRequest
  ): Promise<SendSequenceResponse> {
    const jobIds: string[] = [];

    // Encolar un job por cada lead
    if (!this.queueService) {
      console.warn('[EmailService] QueueService not available');
      return { queued_count: 0, job_ids: [] };
    }
    
    for (const leadId of request.lead_ids) {
      const job = await this.queueService.addSendBatchJob({
        sequence_id: request.sequence_id,
        lead_id: leadId,
        start_immediately: request.start_immediately,
      });

      jobIds.push(job.id!);
    }

    return {
      queued_count: jobIds.length,
      job_ids: jobIds,
    };
  }

  async ingestInbound(
    request: IngestInboundRequest
  ): Promise<IngestInboundResponse> {
    // TODO: Create EmailInbound record in DB
    const emailInboundId = crypto.randomUUID();

    // Encolar para procesamiento (clasificación de intent)
    if (!this.queueService) {
      console.warn('[EmailService] QueueService not available');
      return { email_inbound_id: emailInboundId, job_id: 'no-queue-service' };
    }
    
    const job = await this.queueService.addInboundJob({
      email_inbound_id: emailInboundId,
      email_msg_id: request.email_msg_id,
      from_email: request.from_email,
      body_text: request.body_text,
      subject: request.subject,
    });

    return {
      email_inbound_id: emailInboundId,
      job_id: job.id!,
    };
  }
}

