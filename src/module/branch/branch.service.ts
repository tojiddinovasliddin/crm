import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBranchDto } from './dto/create-branch.dto.js';
import { UpdateBranchDto } from './dto/update-branch.dto.js';
import { PrismaService } from '../../core/database/prisma.service.js';

import { Status } from '../../generated/prisma/enums.js';

@Injectable()
export class BranchService {
  constructor(private prisma: PrismaService) { }
  async create(createBranchDto: CreateBranchDto, user: any) {
    const { center_id } = user
    const checkBranch = await this.prisma.branches.findFirst({
      where: { center_id, name: createBranchDto.name }
    })
    if (checkBranch) {
      throw new ConflictException('You already sent this branch to the centre')
    }

    const checkPhone = await this.prisma.branches.findUnique({
      where: { phone: createBranchDto.phone }
    })
    if (checkPhone) {
      throw new ConflictException('This phone is already used')
    }
    await this.prisma.branches.create({
      data: { ...createBranchDto, center_id }
    })
    return {
      success: true,
      data: "The branch successfully added"
    }

  }

  async findAll(user: any) {
    const { center_id } = user
    const MyBranches = await this.prisma.branches.findMany({
      where: { center_id }
    })
    return {
      success: true,
      data: MyBranches
    }
  }

  async findId(id: number, user: any) {
    const { center_id } = user
    const checkId = await this.prisma.branches.findUnique({
      where: { id, center_id }
    })
    if (!checkId) {
      throw new NotFoundException('The branch not found with this ID')
    }

    return {
      success: true,
      data: checkId
    }
  }
  async update(id: number, updateBranchDto: UpdateBranchDto, user: any) {
    const { center_id } = user
    if (Object.keys(updateBranchDto).length == 0) {
      throw new BadRequestException("The data must be one or more to update")
    }
    const checkID = await this.prisma.branches.findUnique({
      where: { id, status: Status.ACTIVE, center_id }
    })
    if (!checkID) {
      throw new NotFoundException('The branch not with this ID')
    }
    if (updateBranchDto.name) {
      const checkName = await this.prisma.branches.findFirst({
        where: {
          name: updateBranchDto.name,
          id: { not: id }
        }
      })
      if (checkName) {
        throw new ConflictException("You  use this name in another branch")
      }
    }
    if (updateBranchDto.phone) {
      const checkPhone = await this.prisma.branches.findFirst({
        where: {
          phone: updateBranchDto.phone,
          id: { not: id }
        }
      })
      if (checkPhone) {
        throw new ConflictException("You  use this phone in another branch")
      }
    }
    await this.prisma.branches.update({
      where: { id },
      data: { ...updateBranchDto }
    })
    return {
      success: true,
      message: "The branch succefully updated"
    }
  }

  async remove(id: number, user: any) {
    const { center_id } = user
    const checkID = await this.prisma.branches.findFirst({
      where: { id, center_id, status: Status.ACTIVE }
    })
    if (!checkID) {
      throw new NotFoundException('The branch not with this ID')
    }

    await this.prisma.branches.update({
      where: { id },
      data: { status: Status.INACTIVE }
    })
    return {
      success: true,
      message: "The branch successfully deleted"
    }
  }
}
