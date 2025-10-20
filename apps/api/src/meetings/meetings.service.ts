import { Injectable, Optional } from '@nestjs/common';
import {
  CreateMeetingRequest,
  CreateMeetingResponse,
  Meeting,
} from '@platform/contracts';

import { QueueService } from '../queue/queue.service';

@Injectable()
export class MeetingsService {
  constructor(@Optional() private readonly queueService?: QueueService) {}

  async create(
    request: CreateMeetingRequest
  ): Promise<CreateMeetingResponse> {
    // Calcular end_at basado en duration
    const startAt = new Date(request.start_at);
    const endAt = new Date(
      startAt.getTime() + (request.duration_minutes || 15) * 60000
    );

    // TODO: Create meeting in DB
    const meeting: Meeting = {
      id: crypto.randomUUID(),
      account_id: '00000000-0000-0000-0000-000000000001',
      lead_id: request.lead_id,
      inbound_email_id: request.inbound_email_id,
      title: request.title,
      description: request.description,
      start_at: startAt,
      end_at: endAt,
      timezone: request.timezone,
      location: 'https://meet.google.com/stub-meeting-link',
      calendar_event_id: 'gcal_stub_event_id',
      status: 'scheduled',
      tracking: request.tracking,
      created_at: new Date(),
      updated_at: new Date(),
    };

    // Encolar job para crear evento en Calendar + sincronizar con CRM
    if (this.queueService) {
      await this.queueService.addBookedJob({
        meeting_id: meeting.id,
        tracking: request.tracking,
      });
    }

    return {
      meeting,
      calendar_link: meeting.location,
    };
  }

  async list(params: {
    page: number;
    limit: number;
    status?: string;
    leadId?: string;
  }) {
    // TODO: Query from DB
    const mockMeetings: Meeting[] = [];

    return {
      data: mockMeetings,
      pagination: {
        page: params.page,
        limit: params.limit,
        total: 0,
        totalPages: 0,
      },
    };
  }
}

