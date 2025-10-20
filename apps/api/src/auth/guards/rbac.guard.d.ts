import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
export type Role = 'owner' | 'ops' | 'viewer';
/**
 * Guard RBAC simple
 * - owner: acceso total
 * - ops: operaciones (envío, meetings)
 * - viewer: solo lectura
 */
export declare class RbacGuard implements CanActivate {
    private reflector;
    constructor(reflector: Reflector);
    canActivate(context: ExecutionContext): boolean;
}
//# sourceMappingURL=rbac.guard.d.ts.map