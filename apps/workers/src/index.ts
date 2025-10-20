import 'dotenv/config';

import pino from 'pino';

import { startBookedWorker } from './workers/booked.worker';
import { startInboundWorker } from './workers/inbound.worker';
import { startSendBatchWorker } from './workers/send-batch.worker';
import { startThrottleAlertWorker } from './workers/throttle-alert.worker';

const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport:
    process.env.NODE_ENV !== 'production'
      ? { target: 'pino-pretty', options: { colorize: true } }
      : undefined,
});

async function bootstrap() {
  logger.info('🚀 Starting workers...');

  try {
    // Start all workers
    const workers = await Promise.all([
      startSendBatchWorker(logger),
      startInboundWorker(logger),
      startBookedWorker(logger),
      startThrottleAlertWorker(logger),
    ]);

    logger.info(`✅ Started ${workers.length} workers`);

    // Graceful shutdown
    const shutdown = async () => {
      logger.info('⏳ Shutting down workers...');
      await Promise.all(workers.map((w) => w.close()));
      logger.info('✅ Workers closed');
      process.exit(0);
    };

    process.on('SIGTERM', shutdown);
    process.on('SIGINT', shutdown);
  } catch (error) {
    logger.error(error, 'Failed to start workers');
    process.exit(1);
  }
}

bootstrap();

