import { Module } from '@nestjs/common';
import { QueueService } from './queue.service';

/**
 * QueueModule - Simplified version using mock implementation
 * 
 * TODO: Re-implement with BullMQ when circular dependency is resolved
 * Original implementation had dependency injection issues with IORedis + BullMQ
 * 
 * For now, QueueService uses console.log mocks for queue operations
 */
@Module({
  providers: [QueueService],
  exports: [QueueService],
})
export class QueueModule {}

