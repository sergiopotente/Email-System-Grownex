import { Worker, Job } from 'bullmq';
import IORedis from 'ioredis';
import { Logger } from 'pino';

/**
 * Booked Worker
 * 
 * Responsabilidades:
 * - Crear evento en Google Calendar (stub)
 * - Generar .ics con tracking metadata
 * - Sincronizar con CRM (HubSpot/GHL)
 * - Enviar webhook a API externa si configurado
 */

interface BookedJobData {
  meeting_id: string;
  tracking: Record<string, any>;
}

export async function startBookedWorker(logger: Logger) {
  const redis = new IORedis(process.env.REDIS_URL!, {
    maxRetriesPerRequest: null,
  });

  const worker = new Worker<BookedJobData>(
    'booked',
    async (job: Job<BookedJobData>) => {
      logger.info({ jobId: job.id, data: job.data }, 'Processing booked');

      // TODO: Fetch meeting from DB
      // TODO: Create Google Calendar event (stub)
      // TODO: Generate .ics with tracking in description/location
      // TODO: Sync to HubSpot/GHL via API
      // TODO: Send webhook if configured

      // Stub
      await new Promise((resolve) => setTimeout(resolve, 500));

      logger.info(
        { jobId: job.id, meetingId: job.data.meeting_id },
        'Meeting booked and synced'
      );

      return {
        calendar_event_id: `gcal_event_${job.data.meeting_id}`,
        crm_synced: true,
      };
    },
    {
      connection: redis,
      concurrency: parseInt(process.env.WORKER_CONCURRENCY || '5'),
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

