import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query, ParseEnumPipe } from '@nestjs/common';
import { CreatorService } from './creator.service.js';
import { CreateCreatorDto } from './dto/create-creator.dto.js';
import { UpdateCreatorDto } from './dto/update-creator.dto.js';
import { Status } from '../../generated/prisma/enums.js';

@Controller('creator')
export class CreatorController {
  constructor(private readonly creatorService: CreatorService) { }

  @Post()
  create(@Body() createCreatorDto: CreateCreatorDto) {
    return this.creatorService.create(createCreatorDto);
  }

  @Get()
  findAll() {
    return this.creatorService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.creatorService.findOne(+id);
  }

  @Get('by/status')
  findByStatus(@Query('status', new ParseEnumPipe(Status)) status: Status) {
    return this.creatorService.findByStatus(status)
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateCreatorDto: UpdateCreatorDto) {
    return this.creatorService.update(+id, updateCreatorDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.creatorService.remove(+id);
  }
}
