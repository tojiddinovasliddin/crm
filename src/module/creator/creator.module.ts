import { Module } from '@nestjs/common';
import { CreatorService } from './creator.service.js';
import { CreatorController } from './creator.controller.js';

@Module({
  controllers: [CreatorController],
  providers: [CreatorService],
})
export class CreatorModule {}
