import { Module } from '@nestjs/common';
import { CenterService } from './center.service.js';
import { CenterController } from './center.controller.js';

@Module({
  controllers: [CenterController],
  providers: [CenterService],
})
export class CenterModule {}
