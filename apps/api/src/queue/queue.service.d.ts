export declare class QueueService {
    addSendBatchJob(data: any, opts?: any): Promise<{
        id: string;
        data: any;
    }>;
    addInboundJob(data: any, opts?: any): Promise<{
        id: string;
        data: any;
    }>;
    addBookedJob(data: any, opts?: any): Promise<{
        id: string;
        data: any;
    }>;
    addThrottleAlertJob(data: any, opts?: any): Promise<{
        id: string;
        data: any;
    }>;
}
//# sourceMappingURL=queue.service.d.ts.map