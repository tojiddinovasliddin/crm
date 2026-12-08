import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateStaffDto } from './dto/create-staff.dto.js';
import { UpdateStaffDto } from './dto/update-staff.dto.js';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Role } from '../../generated/prisma/enums.js';
import argon2 from "argon2"


@Injectable()
export class StaffService {
  constructor(private prisma: PrismaService) { }
  async CreatorRole(center_id: number, createStaffDto: CreateStaffDto) {
    const checkBranch = await this.prisma.branches.findMany({
      where: {
        center_id,
        id: {
          in: createStaffDto.branch_id
        }
      },
      select: {
        id: true
      }
    })
    if (!checkBranch) {
      throw new NotFoundException('You do not have any branches')
    }
    return checkBranch
  }
  async AdminRole(user: any) {

  }
  async addNewCourse(createStaffDto: CreateStaffDto, data: any) {
    const checkStaff = await this.prisma.staff.findFirst({
      where: {
        branch_id: { in: createStaffDto.branch_id },
        phone: createStaffDto.phone,
        email: createStaffDto.email
      }
    })

    if (checkStaff) {
      throw new ConflictException('You are add another staff with this phone number and email in this branch')

    }
    console.log(checkStaff)
    const hashpassword = await argon2.hash(createStaffDto.password)
    for (let i = 0; i < Object.keys(data).length; i++) {
      await this.prisma.staff.create({
        data: {
          ...createStaffDto,
          date_birth: new Date(createStaffDto.date_birth),
          branch_id: data[i].id,
          password: hashpassword
        }
      })
    }
    return {
      success: true,
      message: "The staff added successfully"
    }
  }

  async create(createStaffDto: CreateStaffDto, user: any) {
    const { role } = user
    if (role == Role.CREATOR) {
      const { center_id } = user
      const data = await this.CreatorRole(center_id, createStaffDto)
      return await this.addNewCourse(createStaffDto, data)
    }

    else if (role == Role.ADMIN) {
      this.AdminRole(user)
    }

  }

  async findAll(id: number, user: any) {
    const { role } = user
    if (role == Role.CREATOR) {
      const branchs_id = await this.prisma.branches.findMany({
        where: { center_id: user.center_id },
        select: { id: true }
      })
      const allStaff = await this.prisma.staff.findMany({
        where: { id: branchs_id[0].id}
      })
      console.log(branchs_id) //seach branches
    }

  }

  findOne(id: number) {
    return `This action returns a #${id} staff`;
  }

  update(id: number, updateStaffDto: UpdateStaffDto) {
    return `This action updates a #${id} staff`;
  }

  remove(id: number) {
    return `This action removes a #${id} staff`;
  }
}
