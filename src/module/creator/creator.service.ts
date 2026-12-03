import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCreatorDto } from './dto/create-creator.dto.js';
import { UpdateCreatorDto } from './dto/update-creator.dto.js';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Status } from '../../generated/prisma/enums.js';


@Injectable()
export class CreatorService {
  constructor(private prisma: PrismaService) { }
  async create(createCreatorDto: CreateCreatorDto) {
    const check_center = await this.prisma.centers.findUnique({
      where: {
        id: createCreatorDto.center_id, status: Status.ACTIVE
      }
    })
    if (!check_center) {
      throw new NotFoundException("Center not found")
    }
    const checkUser = await this.prisma.creator.findUnique({
      where: {
        center_id: createCreatorDto.center_id
      },
      select: {
        name: true
      }
    })
    console.log(checkUser)
    if(checkUser != null){
      throw new ConflictException("Before adding a creator to this centre, you must delete the other")
    }
    await this.prisma.creator.create({
      data:{
        ...createCreatorDto
      }
    })
    return{
      success:true,
      message:"The creator has been connected to the centre successfully"
    }
  }


  findAll() {
    return `This action returns all creator`;
  }

  findOne(id: number) {
    return `This action returns a #${id} creator`;
  }

  update(id: number, updateCreatorDto: UpdateCreatorDto) {
    return `This action updates a #${id} creator`;
  }

  remove(id: number) {
    return `This action removes a #${id} creator`;
  }
}
