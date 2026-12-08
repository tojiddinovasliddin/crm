import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCenterDto } from './dto/create-center.dto.js';
import { UpdateCenterDto } from './dto/update-center.dto.js';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Status } from '../../generated/prisma/enums.js';

@Injectable()
export class CenterService {
  constructor(private prisma:PrismaService){}
  async create(createCenterDto: CreateCenterDto) {
    const checkCenter = await this.prisma.centers.findFirst({
      where:{name:createCenterDto.name}
    })
    if(checkCenter){
      throw new NotFoundException("The centre has already been added")
    }
    await this.prisma.centers.create({
      data:{...createCenterDto}
    })
    return{
      success:true,
      message:"The centre has been successfully added"
    }
  }

  async findAll() {
    const allCenter = await this.prisma.centers.findMany()
    return{
      success:true,
      data:allCenter
    }
  }

  // findOne(id: number) {
  //   return `This action returns a #${id} center`;
  // }
  async findByStatus(status:Status){
    const byStatus = await this.prisma.centers.findMany({
      where:{status:status}
    })
    return{
      status:true,
      data:byStatus
    }
  }

  async update(id: number, updateCenterDto: UpdateCenterDto) {
    const checkId = await this.prisma.centers.findUnique({
      where:{id}
    })
    if(!checkId){
      throw new NotFoundException("The centre not found with this ID")
    }
    const checkName = await this.prisma.centers.findUnique({
      where:{name:updateCenterDto.name}
    })
    if(checkName){
      throw new ConflictException("The centre name already exists")
    }
    await this.prisma.centers.update({
      where:{id},
      data:{name:updateCenterDto.name}
    })
    return{
      success:true,
      message:"The centre has been successfully updated"
    }
  }

  async remove(id: number) {
    const check = await this.prisma.centers.findUnique({
      where:{id,status:{
        not:Status.INACTIVE
      }}
    })
    if(!check){
      throw new NotFoundException("Before deleting the centre, you must add")
    }
    await this.prisma.centers.update({
      where:{id},
      data:{status:Status.INACTIVE}
    })
    return{
      success:true,
      message:"The centre has been successfully deleted"
    }
  }
}
