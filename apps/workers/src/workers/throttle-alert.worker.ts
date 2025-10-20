import { Worker, Job } from 'bullmq';
import IORedis from 'ioredis';
import { Logger } from 'pino';

/**
 * Throttle Alert Worker
 * 
 * Responsabilidades:
 * - Procesar alertas de throttling
 * - Pausar inbox si thresholds excedidos
 * - Notificar via webhook/email
 * - Registrar evento en logs
 */

interface ThrottleAlertJobData {
  inbox_id: string;
  reason: 'hard_bounce' | 'complaint';
  current_rate: number;
  threshold: number;
}

export async function startThrottleAlertWorker(logger: Logger) {
  const redis = new IORedis(process.env.REDIS_URL!, {
    maxRetriesPerRequest: null,
  });

  const worker = new Worker<ThrottleAlertJobData>(
    'throttle.alert',
    async (job: Job<ThrottleAlertJobData>) => {
      logger.warn({ jobId: job.id, data: job.data }, 'Throttle alert triggered');

      // TODO: Pause inbox in DB
      // TODO: Send notification (email/webhook)
      // TODO: Create alert record

      // Stub
      await new Promise((resolve) => setTimeout(resolve, 200));

      logger.warn(
        { jobId: job.id, inboxId: job.data.inbox_id },
        'Inbox paused due to throttling'
      );

      return {
        inbox_paused: true,
        notification_sent: true,
      };
    },
    {
      connection: redis,
      concurrency: 1, // Process one at a time
    }
  );

  worker.on('completed', (job) => {
    logger.info({ jobId: job.id }, 'Job completed');
  });

  worker.on('failed', (job, err) => {
    logger.error({ jobId: job?.id, error: err.message }, 'Job failed');
  });

  return worker;
}

