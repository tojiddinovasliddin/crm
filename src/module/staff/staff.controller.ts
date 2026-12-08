import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, ParseIntPipe } from '@nestjs/common';
import { StaffService } from './staff.service.js';
import { CreateStaffDto } from './dto/create-staff.dto.js';
import { UpdateStaffDto } from './dto/update-staff.dto.js';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { RoleGuard } from '../../common/guard/role.guard.js';
import { AuthGuard } from '../../common/guard/auth.guard.js';
import { Role } from '../../generated/prisma/enums.js';
import { Roles } from '../../common/decorator/role.decorator.js';

@Controller('staff')
@ApiBearerAuth()
export class StaffController {
  constructor(private readonly staffService: StaffService) { }

  @ApiOperation({
    summary: `${Role.CREATOR} ${Role.ADMIN}`
  })
  @UseGuards(AuthGuard)
  @Roles(Role.CREATOR, Role.ADMIN)
  @Post()
  create(@Body() createStaffDto: CreateStaffDto,
    @Req() req: Request & { user: any }) {
    return this.staffService.create(createStaffDto, req.user);
  }

  @UseGuards(AuthGuard)
  @Roles(Role.CREATOR,Role.ADMIN)
  @Get(':branch_id')
  findAll(@Param('branch_id', ParseIntPipe) branch_id: number,
    @Req() req: Request & { user: any }) {
    return this.staffService.findAll(branch_id,req.user);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.staffService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateStaffDto: UpdateStaffDto) {
    return this.staffService.update(+id, updateStaffDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.staffService.remove(+id);
  }
}
