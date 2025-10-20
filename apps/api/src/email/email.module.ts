import { Module } from '@nestjs/common';

// Temporarily disabled due to circular dependency issues
// import { QueueModule } from '../queue/queue.module';

import { EmailController } from './email.controller';
import { EmailService } from './email.service';

@Module({
  imports: [
    // QueueModule, // Temporarily disabled
  ],
  controllers: [EmailController],
  providers: [EmailService],
  exports: [EmailService],
})
export class EmailModule {}

