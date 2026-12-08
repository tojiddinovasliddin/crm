import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseIntPipe, ParseEnumPipe } from '@nestjs/common';
import { CenterService } from './center.service.js';
import { CreateCenterDto } from './dto/create-center.dto.js';
import { UpdateCenterDto } from './dto/update-center.dto.js';
import { Status } from '../../generated/prisma/enums.js';


@Controller('center')
export class CenterController {
  constructor(private readonly centerService: CenterService) { }

  @Post()
  create(@Body() createCenterDto: CreateCenterDto) {
    return this.centerService.create(createCenterDto);
  }

  @Get()
  findAll() {
    return this.centerService.findAll();
  }

  // @Get(':id')
  // findOne(@Param('id', ParseIntPipe) id: number) {
  //   return this.centerService.findOne(+id);
  // }

  @Get('by/status')
  finddByStatus(@Query('status',new ParseEnumPipe(Status)) status: Status) {
    console.log(status)
    return this.centerService.findByStatus(status)
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCenterDto: UpdateCenterDto) {
    return this.centerService.update(+id, updateCenterDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.centerService.remove(+id);
  }
}
