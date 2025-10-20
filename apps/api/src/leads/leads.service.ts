import { Injectable } from '@nestjs/common';
import { ImportLeads, Lead } from '@platform/contracts';

@Injectable()
export class LeadsService {
  async import(data: ImportLeads) {
    // TODO: Save leads to DB
    const leadIds = data.leads.map(() => crypto.randomUUID());

    return {
      imported_count: leadIds.length,
      lead_ids: leadIds,
    };
  }

  async list(params: { page: number; limit: number; status?: string }) {
    // TODO: Query from DB
    const mockLeads: Lead[] = [];

    return {
      data: mockLeads,
      pagination: {
        page: params.page,
        limit: params.limit,
        total: 0,
        totalPages: 0,
      },
    };
  }
}

