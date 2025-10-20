import { Module } from '@nestjs/common';

import { ApiKeyGuard } from './guards/api-key.guard';
import { RbacGuard } from './guards/rbac.guard';

@Module({
  providers: [ApiKeyGuard, RbacGuard],
  exports: [ApiKeyGuard, RbacGuard],
})
export class AuthModule {}

