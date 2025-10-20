"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const app_module_1 = require("../../app.module");
/**
 * Script de seeding para la base de datos
 *
 * Uso:
 *   pnpm db:seed
 *
 * IMPORTANTE: Este script usa synchronize:true en desarrollo,
 * por lo que las tablas se crean automáticamente al arrancar la API.
 * Solo usa este script para insertar datos de prueba.
 */
async function seed() {
    const logger = new common_1.Logger('DatabaseSeed');
    try {
        logger.log('🌱 Starting database seed...');
        const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule, {
            logger: ['error', 'warn', 'log'],
        });
        // TODO: Implementar seeds específicos aquí
        // Ejemplo:
        // const userRepository = app.get(getRepositoryToken(User));
        // await userRepository.save({ ... });
        logger.log('✅ Database seed completed successfully!');
        await app.close();
        process.exit(0);
    }
    catch (error) {
        logger.error('❌ Database seed failed:', error);
        process.exit(1);
    }
}
seed();
//# sourceMappingURL=seed.js.map