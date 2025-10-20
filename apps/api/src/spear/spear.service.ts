import { Injectable, NotFoundException } from '@nestjs/common';
import {
  GenerateSpearRequest,
  GenerateSpearResponse,
} from '@platform/contracts';
import { MockSpearAgent } from '@platform/agents';

@Injectable()
export class SpearService {
  private spearAgent = new MockSpearAgent();

  async generate(
    request: GenerateSpearRequest
  ): Promise<GenerateSpearResponse> {
    // TODO: Fetch lead from DB
    const mockLead = {
      id: request.lead_id,
      account_id: '00000000-0000-0000-0000-000000000001',
      email: 'john.doe@example.com',
      first_name: 'John',
      last_name: 'Doe',
      company: 'Example Corp',
      title: 'VP of Operations',
      linkedin_url: 'https://linkedin.com/in/johndoe',
      website: 'https://example.com',
      company_size: '50-200',
      industry: 'SaaS',
      location: 'San Francisco, CA',
      enrichment_data: {},
      status: 'new' as const,
      created_at: new Date(),
      updated_at: new Date(),
    };

    if (!mockLead) {
      throw new NotFoundException('Lead not found');
    }

    // Call SPEAR agent
    const result = await this.spearAgent.generate({
      lead: mockLead,
      use_linkedin: request.use_linkedin,
      use_company_website: request.use_company_website,
      use_news: request.use_news,
    });

    // TODO: Save SPEAR to DB

    return {
      spear: {
        id: crypto.randomUUID(),
        ...result.data.spear,
        created_at: new Date(),
      },
    };
  }
}

