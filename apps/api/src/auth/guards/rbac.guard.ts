import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';

import { REQUIRED_ROLES_KEY } from '../decorators/roles.decorator';

export type Role = 'owner' | 'ops' | 'viewer';

/**
 * Guard RBAC simple
 * - owner: acceso total
 * - ops: operaciones (envío, meetings)
 * - viewer: solo lectura
 */
@Injectable()
export class RbacGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(
      REQUIRED_ROLES_KEY,
      [context.getHandler(), context.getClass()]
    );

    if (!requiredRoles) {
      return true; // No roles required
    }

    const request = context.switchToHttp().getRequest<Request>();
    const account = (request as any).account;

    if (!account) {
      throw new ForbiddenException('No account found');
    }

    const hasRole = requiredRoles.includes(account.role);

    if (!hasRole) {
      throw new ForbiddenException(
        `Rol requerido: ${requiredRoles.join(' o ')}`
      );
    }

    return true;
  }
}

