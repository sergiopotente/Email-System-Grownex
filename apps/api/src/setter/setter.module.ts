import { Module } from '@nestjs/common';

import { SetterController } from './setter.controller';
import { SetterService } from './setter.service';

@Module({
  controllers: [SetterController],
  providers: [SetterService],
  exports: [SetterService],
})
export class SetterModule {}

