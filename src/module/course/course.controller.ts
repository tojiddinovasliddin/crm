import { Controller, Get, Post, Body, Patch, Param, Delete, Req, UseGuards } from '@nestjs/common';
import { CourseService } from './course.service.js';
import { CreateCourseDto } from './dto/create-course.dto.js';
import { UpdateCourseDto } from './dto/update-course.dto.js';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Role } from '../../generated/prisma/enums.js';
import { Roles } from '../../common/decorator/role.decorator.js';
import { AuthGuard } from '../../common/guard/auth.guard.js';

@Controller('course')
@ApiBearerAuth()
export class CourseController {
  constructor(private readonly courseService: CourseService) { }

  @ApiOperation({
    summary: `${Role.CREATOR}, ${Role.ADMIN}`
  })
  @UseGuards(AuthGuard)
  @Roles(Role.CREATOR,Role.ADMIN)
  @Post()
  create(@Body() createCourseDto: CreateCourseDto,
    @Req() req: Request & { user: any }) {
    return this.courseService.create(createCourseDto, req.user);
  }

  @Get()
  findAll() {
    return this.courseService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.courseService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCourseDto: UpdateCourseDto) {
    return this.courseService.update(+id, updateCourseDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.courseService.remove(+id);
  }
}
