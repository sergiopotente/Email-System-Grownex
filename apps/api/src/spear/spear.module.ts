import { Module } from '@nestjs/common';

import { SpearController } from './spear.controller';
import { SpearService } from './spear.service';

@Module({
  controllers: [SpearController],
  providers: [SpearService],
  exports: [SpearService],
})
export class SpearModule {}

