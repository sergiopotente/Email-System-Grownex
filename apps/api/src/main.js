"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const helmet_1 = __importDefault(require("helmet"));
const nestjs_pino_1 = require("nestjs-pino");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, { bufferLogs: true });
    // Logger
    const logger = app.get(nestjs_pino_1.Logger);
    app.useLogger(logger);
    // Config
    const configService = app.get(config_1.ConfigService);
    const port = configService.get('API_PORT', 3001);
    const host = configService.get('API_HOST', 'localhost');
    // Security
    app.use((0, helmet_1.default)());
    // CORS
    const corsOrigins = configService
        .get('CORS_ORIGINS', 'http://localhost:3000')
        .split(',');
    app.enableCors({
        origin: corsOrigins,
        credentials: true,
    });
    // Global prefix
    app.setGlobalPrefix('v1');
    // Validation
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: {
            enableImplicitConversion: true,
        },
    }));
    // OpenAPI / Swagger
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Cold Email Outreach Platform API')
        .setDescription('API REST para plataforma de cold email outreach con IA que convierte respuestas en reuniones.')
        .setVersion('0.1.0')
        .addTag('System', 'Health checks y métricas')
        .addTag('Leads', 'Gestión de leads')
        .addTag('SPEAR', 'Generación de research personalizado')
        .addTag('Templates', 'Templates y Quality Gates')
        .addTag('Emails', 'Envío e ingest de emails')
        .addTag('Setter', 'AI Setter para booking')
        .addTag('Meetings', 'Gestión de reuniones')
        .addTag('CRM', 'Integraciones con CRMs')
        .addApiKey({
        type: 'apiKey',
        name: 'X-API-Key',
        in: 'header',
        description: 'API Key de la organización',
    }, 'ApiKeyAuth')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    await app.listen(port, host);
    logger.log(`🚀 API running on http://${host}:${port}`);
    logger.log(`📚 Swagger docs: http://${host}:${port}/api/docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map