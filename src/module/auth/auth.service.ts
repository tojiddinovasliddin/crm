import { Injectable, NotFoundException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto.js';
import argon from "argon2"
import { PrismaService } from '../../core/database/prisma.service.js';
import { access } from 'fs';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class AuthService {
    constructor(private prisma:PrismaService,
        private jwtService :JwtService
    ){}
    async login(logindto:LoginDto){

        const checkUser = await this.prisma.superadmin.findFirst({
            where:{
                phone : logindto.phone
            }
        })
        if(!checkUser){
            throw new NotFoundException("phone or password incorrect")
        }
        if(!await argon.verify(checkUser.password,logindto.password)){
                throw new NotFoundException("phone or password incorrect")
        }
        return{
            success:true,
            message:"You are login",
            accessTokent: this.jwtService.sign(checkUser,{secret:process.env.SECRET_KEY,})
        }
    }
}
