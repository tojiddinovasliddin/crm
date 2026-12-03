import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCenterDto } from './dto/create-center.dto.js';
import { UpdateCenterDto } from './dto/update-center.dto.js';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Status } from '../../generated/prisma/enums.js';

@Injectable()
export class CenterService {
  constructor(private prisma: PrismaService) { }
  async create(createCenterDto: CreateCenterDto) {

    const checkCenter = await this.prisma.centers.findUnique({
      where: {
        name: createCenterDto.name
      }
    })

    if (checkCenter?.status == Status.INACTIVE) {
      await this.prisma.centers.update({
        where: {
          name: createCenterDto.name
        },
        data: {
          status: Status.ACTIVE
        }
      })
      return {
        success: true,
        message: "Center has been successfully created"
      }
    }
    if (checkCenter) {
      throw new ConflictException("A center with this name already exists")
    }

    await this.prisma.centers.create({
      data: {
        ...createCenterDto,
      }
    })
    return {
      success: true,
      message: "Center has been successfully created"

    }
  }

  async findAll() {
    const allCenter = await this.prisma.centers.findMany({
      where: { status: Status.ACTIVE }
      , select: {
        id: true,
        name: true,
        phone: true,
        status: true,
        photo: true
      }
    })
    return {
      success: true,
      data: allCenter
    }
  }

  async findOne(id: number) {
    const center = await this.prisma.centers.findUnique({
      where: {
        id, status: Status.ACTIVE
      }
    })
    if (!center) {
      throw new NotFoundException("Center not found with this ID")
    }
    return {
      success: true,
      data: center
    }
  }

  async update(id: number, updateCenterDto: UpdateCenterDto) {

    const checkCenter = await this.prisma.centers.findUnique({
      where: {
        id,
        status: Status.ACTIVE,
      }
    })
    if (!checkCenter) {
      throw new NotFoundException("Before update the center,you must add")
    } 

    const checkName = await this.prisma.centers.findUnique({
      where: {
        name: updateCenterDto.name
      }
    })
    if (checkName && checkName.id != id) {
      throw new ConflictException("A centre used this name")
    }
    await this.prisma.centers.update({
      where: {
        id
      },
      data: {
        ...updateCenterDto
      }
    })
    return {
      success: true,
      message: "Center succefully update"
    }
  }

  async remove(id: number) {
    const checkCenter = await this.prisma.centers.findUnique({
      where: { id, status: Status.ACTIVE }
    })

    if (!checkCenter) {
      throw new NotFoundException("Before deleting center, you must add")
    }
    await this.prisma.centers.update({
      where: {
        id
      },
      data: {
        status: Status.INACTIVE
      }
    })
    return {
      success: true,
      message: "The center has been deleted succeffully"
    }
  }
}
