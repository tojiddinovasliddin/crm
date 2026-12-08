import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './core/database/prisma.module.js';
import { SeederModule } from './core/seed/superadmin.module.js';
import { CenterModule } from './module/center/center.module.js';
import { AuthModule } from './module/auth/auth.module.js';
import { CreatorModule } from './module/creator/creator.module.js';
import { BranchModule } from './module/branch/branch.module.js';
import { CourseModule } from './module/course/course.module.js';
import { StaffModule } from './module/staff/staff.module.js';


@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true
  }),
    PrismaModule, AuthModule, CreatorModule, SeederModule, CenterModule, BranchModule, CourseModule, StaffModule],


})
export class AppModule { }
