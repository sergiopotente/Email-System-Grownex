import { Module } from '@nestjs/common';

// Temporarily disabled due to circular dependency issues
// import { QueueModule } from '../queue/queue.module';

import { MeetingsController } from './meetings.controller';
import { MeetingsService } from './meetings.service';

@Module({
  imports: [
    // QueueModule, // Temporarily disabled
  ],
  controllers: [MeetingsController],
  providers: [MeetingsService],
  exports: [MeetingsService],
})
export class MeetingsModule {}

