import { IngestInboundRequest, IngestInboundResponse, SendSequenceRequest, SendSequenceResponse } from '@platform/contracts';
import { EmailService } from './email.service';
export declare class EmailController {
    private readonly emailService;
    constructor(emailService: EmailService);
    send(request: SendSequenceRequest): Promise<SendSequenceResponse>;
    inbound(request: IngestInboundRequest): Promise<IngestInboundResponse>;
}
//# sourceMappingURL=email.controller.d.ts.map