import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './core/database/prisma.module.js';
import { SeederModule } from './core/seed/superadmin.module.js';
import { CenterModule } from './module/center/center.module.js';
import { BranchModule } from './module/branch/branch.module.js';
import { AuthModule } from './module/auth/auth.module.js';
import { CreatorModule } from './module/creator/creator.module.js';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true
  }),
    PrismaModule, SeederModule, AuthModule, CreatorModule, CenterModule, BranchModule],


})
export class AppModule { }
