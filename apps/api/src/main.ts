import 'reflect-metadata';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { Logger } from 'nestjs-pino';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });

  // Logger
  const logger = app.get(Logger);
  app.useLogger(logger);

  // Config
  const configService = app.get(ConfigService);
  const port = configService.get<number>('API_PORT', 3001);
  const host = configService.get<string>('API_HOST', 'localhost');

  // Security
  app.use(helmet());

  // CORS
  const corsOrigins = configService
    .get<string>('CORS_ORIGINS', 'http://localhost:3000')
    .split(',');
  app.enableCors({
    origin: corsOrigins,
    credentials: true,
  });

  // Global prefix
  app.setGlobalPrefix('v1');

  // Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    })
  );

  // OpenAPI / Swagger
  const config = new DocumentBuilder()
    .setTitle('Cold Email Outreach Platform API')
    .setDescription(
      'API REST para plataforma de cold email outreach con IA que convierte respuestas en reuniones.'
    )
    .setVersion('0.1.0')
    .addTag('System', 'Health checks y métricas')
    .addTag('Leads', 'Gestión de leads')
    .addTag('SPEAR', 'Generación de research personalizado')
    .addTag('Templates', 'Templates y Quality Gates')
    .addTag('Emails', 'Envío e ingest de emails')
    .addTag('Setter', 'AI Setter para booking')
    .addTag('Meetings', 'Gestión de reuniones')
    .addTag('CRM', 'Integraciones con CRMs')
    .addApiKey(
      {
        type: 'apiKey',
        name: 'X-API-Key',
        in: 'header',
        description: 'API Key de la organización',
      },
      'ApiKeyAuth'
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(port, host);

  logger.log(`🚀 API running on http://${host}:${port}`);
  logger.log(`📚 Swagger docs: http://${host}:${port}/api/docs`);
}

bootstrap();

