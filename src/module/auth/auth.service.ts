import { Injectable, NotFoundException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto.js';
import argon from "argon2"
import { PrismaService } from '../../core/database/prisma.service.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService,
        private jwtService: JwtService) { }

    async checkLogin(login: any, pass: string) {
        const { password, create_at, update_at, ...data } = login
        if (await argon.verify(login.password, pass)) {
            return {
                success: true,
                message: "You are logged in successfully",
                role: data.role,
                accessToken: this.jwtService.sign(data, { secret: process.env.SECRET_KEY }),
            }
        }
        else {
            throw new NotFoundException('Login or password incorrect')
        }
    }
    async login(login: LoginDto) {
        const checkSuperAdmin = await this.prisma.superadmin.findUnique({
            where: { login: login.login }
        })
        if (checkSuperAdmin) {
            return this.checkLogin(checkSuperAdmin, login.password)
        }
        const checkCreator = await this.prisma.creator.findUnique({
            where: { login: login.login }
        })
        if (checkCreator) {
            return this.checkLogin(checkCreator, login.password)
        }
        else{
            throw new NotFoundException('Login or password incorrect')
        }
    }
}
