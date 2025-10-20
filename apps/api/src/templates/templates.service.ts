import { Injectable } from '@nestjs/common';
import {
  ValidateTemplateRequest,
  ValidateTemplateResponse,
} from '@platform/contracts';
import { MockQualityGateAgent } from '@platform/agents';

@Injectable()
export class TemplatesService {
  private qualityGateAgent = new MockQualityGateAgent();

  async validate(
    request: ValidateTemplateRequest
  ): Promise<ValidateTemplateResponse> {
    const result = await this.qualityGateAgent.validate({
      subject: request.subject,
      body: request.body,
    });

    return {
      result: result.data.result,
    };
  }
}

