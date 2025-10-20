import { IngestInboundRequest, IngestInboundResponse, SendSequenceRequest, SendSequenceResponse } from '@platform/contracts';
import { QueueService } from '../queue/queue.service';
export declare class EmailService {
    private readonly queueService?;
    constructor(queueService?: QueueService | undefined);
    sendSequence(request: SendSequenceRequest): Promise<SendSequenceResponse>;
    ingestInbound(request: IngestInboundRequest): Promise<IngestInboundResponse>;
}
//# sourceMappingURL=email.service.d.ts.map