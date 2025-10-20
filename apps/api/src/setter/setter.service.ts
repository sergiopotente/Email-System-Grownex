import { Injectable, NotFoundException } from '@nestjs/common';
import {
  SetterReplyRequest,
  SetterReplyResponse,
} from '@platform/contracts';
import { MockSetterAgent } from '@platform/agents';

@Injectable()
export class SetterService {
  private setterAgent = new MockSetterAgent();

  async generateReply(
    request: SetterReplyRequest
  ): Promise<SetterReplyResponse> {
    // TODO: Fetch EmailInbound from DB
    const mockEmailInbound = {
      id: request.inbound_email_id,
      account_id: '00000000-0000-0000-0000-000000000001',
      lead_id: '00000000-0000-0000-0000-000000000002',
      email_msg_id: '<msg-123@example.com>',
      from_email: 'john.doe@example.com',
      to_email: 'reply@coldoutreach.dev',
      subject: 'Re: Quick question',
      body_text: 'Interested but very busy this week. Next week?',
      intent: 'interested_no_time' as const,
      intent_confidence: 0.85,
      classification_metadata: {},
      received_at: new Date(),
      created_at: new Date(),
    };

    if (!mockEmailInbound) {
      throw new NotFoundException('Email inbound not found');
    }

    const result = await this.setterAgent.generateReply({
      inbound_email: mockEmailInbound,
      preferred_dates: request.preferred_dates,
      calendar_link: request.calendar_link,
      setter_mode: request.setter_mode,
    });

    return result.data.reply;
  }
}

