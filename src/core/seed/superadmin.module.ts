import { Module } from "@nestjs/common";
import { SuperAdminSeeder } from "./superadminseeder.js";

@Module({
    providers: [SuperAdminSeeder],
    exports: [SuperAdminSeeder]
})
export class SeederModule {}