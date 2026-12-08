import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service.js";
import argon2 from "argon2"

@Injectable()
export class SuperAdminSeeder implements OnModuleInit {
    constructor(private prisma: PrismaService) { }
    
    
    async onModuleInit() {
        const checkSuperAdmin = await this.prisma.superadmin.findFirst({
            where: {
                phone: "+998946321434"
            }
        })
        if (checkSuperAdmin) {
            Logger.log("Super admin already exit")

        }
        else {
            const superadmin = await this.prisma.superadmin.create({
                data: {
                    fullname: "Asliddin Tojiddinov",
                    phone: "+998946321434",
                    email: `tojiddinovasliddin830@gmale.com`,
                    password: await argon2.hash("Asliddin2005"),
                    role: "SUPERADMIN",
                    date_birth: new Date("2005-09-21")
                }
            })
            const loginGenerate = await this.prisma.superadmin.findUnique({
                where:{id:superadmin.id}
            })
            const generate = `SUPAD-${loginGenerate?.id}`
            await this.prisma.superadmin.update({
                where:{id:loginGenerate?.id},
                data:{login:generate}
            })
            Logger.log("SuperAdmin is created")
        }
    }
}