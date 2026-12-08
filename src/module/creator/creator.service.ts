import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCreatorDto } from './dto/create-creator.dto.js';
import { UpdateCreatorDto } from './dto/update-creator.dto.js';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Status } from '../../generated/prisma/enums.js';
import argon from "argon2"
import { not } from 'supertest/lib/cookies.js';

@Injectable()
export class CreatorService {
  constructor(private prisma: PrismaService) { }
  async create(createCreatorDto: CreateCreatorDto) {
    const checkCenter = await this.prisma.centers.findUnique({
      where: {
        id: createCreatorDto.center_id, status: Status.ACTIVE
      }
    })
    if (!checkCenter) {
      throw new NotFoundException("Before connecting the creator to the centre, you must add the centre")
    }
    const checkPhone = await this.prisma.creator.findUnique({
      where: { phone: createCreatorDto.phone }
    })

    if (checkPhone) {
      throw new ConflictException('This phone has been registered by another creator')
    }
    const checkCreator = await this.prisma.creator.findUnique({
      where: { center_id: createCreatorDto.center_id },
      select: { fullname: true }
    })
    if (checkCreator) {
      throw new ConflictException("Creator already connected to this centre")
    }

    const logingenerate = await this.prisma.creator.create({
      data: {
        ...createCreatorDto,
        password: await argon.hash(createCreatorDto.password)
      }
    })
    const generate = `CRE-${logingenerate.id}`

    await this.prisma.creator.update({
      where: { id: logingenerate.id },
      data: { login: generate }
    })
    return {
      success: true,
      message: "The creator successfully added"
    }
  }

  async findAll() {
    const allCreator = await this.prisma.creator.findMany({
      select: {
        id: true,
        fullname: true,
        phone: true,
        photo: true,
        login: true,
        center: {
          select: {
            name: true
          },
        },
        role: true,
        status: true
      }
    })
    return {
      success: true,
      data: allCreator
    }
  }

  async findOne(id: number) {
    const ACreator = await this.prisma.creator.findUnique({
      where: { id: id },
      select: {
        id: true,
        fullname: true,
        phone: true,
        photo: true,
        login: true,
        center: {
          select: {
            name: true
          },
        },
        role: true,
        status: true
      }
    })
    if (!ACreator) {
      throw new NotFoundException("The creator was not found with this ID")
    }
    return {
      success: true,
      data: ACreator
    }
  }
  async findByStatus(status: Status) {
    const data = await this.prisma.creator.findMany({
      where: { status },

      select: {
        id: true,
        fullname: true,
        phone: true,
        photo: true,
        login: true,
        center: {
          select: { name: true }
        },
        role: true,
        status: true

      }
    })
    return {
      success: true,
      data: data
    }
  }

  async update(id: number, updateCreatorDto: UpdateCreatorDto) {
    if (!Object.keys(updateCreatorDto).length) {
      throw new NotFoundException("The data must be one or more to update")
    }
    const checkID = await this.prisma.creator.findUnique({
      where: { id }
    })
    if (!checkID) {
      throw new NotFoundException("The creator not found with this ID")
    }
    if (updateCreatorDto.phone) {
      const checkPhone = await this.prisma.creator.findFirst({
        where: {
          phone: updateCreatorDto.phone,
          id: { not: id }
        }
      })
      if (checkPhone) {
        throw new ConflictException('A creator already registerd with this phone')
      }
    }
    if (updateCreatorDto.center_id) {
      const checkCenter = await this.prisma.centers.findUnique({
        where: { id: updateCreatorDto.center_id, status: Status.ACTIVE }
      })
      if (!checkCenter) {
        throw new NotFoundException('Center not found')
      }
    }
    const hashpassword = updateCreatorDto.password ? await argon.hash(updateCreatorDto.password) : checkID.password
    await this.prisma.creator.update({
      where: { id },
      data: {
        ...updateCreatorDto,
        password: hashpassword
      }
    })

    return {
      success: true,
      message: "The creator successfully updates"
    }
  }
  async remove(id: number) {
    const checkID = await this.prisma.creator.findUnique({
      where: {
        id,
        status: Status.ACTIVE
      }
    })
    if (!checkID) {
      throw new NotFoundException('The creator not found with this ID')
    }
    await this.prisma.creator.update({
      where: { id },
      data: {
        status: Status.INACTIVE
      }
    })
    return {
      success: true,
      message: "The creator successfully deleted"
    }
  }
}
