import { Injectable } from '@nestjs/common';

@Injectable()
export class QueueService {
  // Temporary mock implementation until BullMQ circular dependency is resolved
  // TODO: Implement with BullMQ when dependency injection is fixed
  
  async addSendBatchJob(data: any, opts?: any) {
    console.log('[QueueService] Mock: Would add send-batch job', { data, opts });
    return { id: `mock-${Date.now()}`, data };
  }

  async addInboundJob(data: any, opts?: any) {
    console.log('[QueueService] Mock: Would add inbound job', { data, opts });
    return { id: `mock-${Date.now()}`, data };
  }

  async addBookedJob(data: any, opts?: any) {
    console.log('[QueueService] Mock: Would add booked job', { data, opts });
    return { id: `mock-${Date.now()}`, data };
  }

  async addThrottleAlertJob(data: any, opts?: any) {
    console.log('[QueueService] Mock: Would add throttle-alert job', { data, opts });
    return { id: `mock-${Date.now()}`, data };
  }
}

