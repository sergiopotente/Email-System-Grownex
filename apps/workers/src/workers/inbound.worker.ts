import { Worker, Job } from 'bullmq';
import IORedis from 'ioredis';
import { Logger } from 'pino';
import { MockClassifierAgent } from '@platform/agents';

/**
 * Inbound Worker
 * 
 * Responsabilidades:
 * - Parsear email inbound
 * - Clasificar intent con IA
 * - Extraer tracking spine del hilo
 * - Actualizar EmailInbound con classification
 * - Trigger Setter si intent es positivo
 */

interface InboundJobData {
  email_inbound_id: string;
  email_msg_id: string;
  from_email: string;
  subject: string;
  body_text: string;
}

export async function startInboundWorker(logger: Logger) {
  const redis = new IORedis(process.env.REDIS_URL!, {
    maxRetriesPerRequest: null,
  });

  const classifierAgent = new MockClassifierAgent();

  const worker = new Worker<InboundJobData>(
    'inbound',
    async (job: Job<InboundJobData>) => {
      logger.info({ jobId: job.id, data: job.data }, 'Processing inbound');

      // Classify intent
      const result = await classifierAgent.classify({
        email_body: job.data.body_text,
        email_subject: job.data.subject,
      });

      logger.info(
        { jobId: job.id, intent: result.data.classification.intent },
        'Intent classified'
      );

      // TODO: Update EmailInbound in DB with classification
      // TODO: If positive intent, trigger Setter or create meeting

      return {
        classified: true,
        intent: result.data.classification.intent,
        confidence: result.data.classification.confidence,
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

