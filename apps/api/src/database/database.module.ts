import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        url: configService.get<string>('DATABASE_URL'),
        entities: [__dirname + '/../**/*.entity{.ts,.js}'],
        synchronize: configService.get<string>('NODE_ENV') === 'development', // Solo en dev
        logging: configService.get<string>('NODE_ENV') === 'development',
        poolSize: configService.get<number>('DATABASE_POOL_MAX', 10),
        extra: {
          min: configService.get<number>('DATABASE_POOL_MIN', 2),
          max: configService.get<number>('DATABASE_POOL_MAX', 10),
        },
      }),
    }),
  ],
})
export class DatabaseModule {}

