import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';

import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

/**
 * Guard para validar API Key
 * Verifica header X-API-Key y lo valida contra la DB
 */
@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Check if endpoint is public
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest<Request>();
    const apiKey = request.headers['x-api-key'] as string;

    if (!apiKey) {
      throw new UnauthorizedException('API Key requerida');
    }

    // TODO: Validar API Key contra DB y cargar Account
    // Por ahora mock para desarrollo
    const mockAccount = {
      id: '00000000-0000-0000-0000-000000000001',
      name: 'Dev Account',
      role: 'owner',
    };

    // Inyectar account en request para uso posterior
    (request as any).account = mockAccount;

    return true;
  }
}

