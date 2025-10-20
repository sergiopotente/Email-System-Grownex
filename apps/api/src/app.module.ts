import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';

import { AuthModule } from './auth/auth.module';
import { CrmModule } from './crm/crm.module';
import { DatabaseModule } from './database/database.module';
import { EmailModule } from './email/email.module';
import { HealthModule } from './health/health.module';
import { LeadsModule } from './leads/leads.module';
import { MeetingsModule } from './meetings/meetings.module';
// Temporarily disabled due to circular dependency issues
// import { QueueModule } from './queue/queue.module';
import { SetterModule } from './setter/setter.module';
import { SpearModule } from './spear/spear.module';
import { TemplatesModule } from './templates/templates.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),

    // Logger
    LoggerModule.forRoot({
      pinoHttp: {
        transport:
          process.env.NODE_ENV !== 'production'
            ? {
                target: 'pino-pretty',
                options: {
                  colorize: true,
                  singleLine: true,
                },
              }
            : undefined,
        level: process.env.LOG_LEVEL || 'info',
        genReqId: (req: any) =>
          req.headers['x-correlation-id'] || req.headers['x-request-id'],
        customProps: (req: any) => ({
          correlationId: req.id,
        }),
      },
    }),

    // Database
    DatabaseModule,

    // Queue - Temporarily disabled
    // QueueModule,

    // Auth
    AuthModule,

    // Feature modules
    HealthModule,
    LeadsModule,
    SpearModule,
    TemplatesModule,
    EmailModule,
    SetterModule,
    MeetingsModule,
    CrmModule,
  ],
})
export class AppModule {}

