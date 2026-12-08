import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, ParseIntPipe } from '@nestjs/common';
import { BranchService } from './branch.service.js';
import { CreateBranchDto } from './dto/create-branch.dto.js';
import { UpdateBranchDto } from './dto/update-branch.dto.js';
import { ApiBasicAuth, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Role } from '../../generated/prisma/enums.js';
import { Request } from 'express';
import { Roles } from '../../common/decorator/role.decorator.js';
import { AuthGuard } from '../../common/guard/auth.guard.js';


@ApiBearerAuth()
@Controller('branch')
export class BranchController {
  constructor(private readonly branchService: BranchService) { }

  @Post()
  @ApiOperation({
    summary: `${Role.CREATOR}`
  })
  @UseGuards(AuthGuard)
  @Roles(Role.CREATOR)
  create(@Body() createBranchDto: CreateBranchDto,
    @Req() req: Request & { user: any }) {
    return this.branchService.create(createBranchDto, req.user);
  }

  @UseGuards(AuthGuard)
  @Roles(Role.CREATOR)
  @ApiOperation({
    summary: `${Role.CREATOR}`
  })
  @Get()
  findAll(@Req() req: Request & { user: any }) {
    return this.branchService.findAll(req.user);
  }

  @UseGuards(AuthGuard)
  @Roles(Role.CREATOR)
  @ApiOperation({
    summary: `${Role.CREATOR}`
  })
  @Get('id')
  findId(@Param('id', ParseIntPipe) id: number,
    @Req() req: Request & { user: any }) {
    return this.branchService.findAll(req.user);
  }

  @UseGuards(AuthGuard)
  @Roles(Role.CREATOR)
  @ApiOperation({
    summary: `${Role.CREATOR}`
  })
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number,
    @Body() updateBranchDto: UpdateBranchDto,
    @Req() req: Request & { user: any }) {
    return this.branchService.update(+id, updateBranchDto, req.user);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number,
    @Req() req: Request & { user: any }) {
    return this.branchService.remove(+id, req.user);
  }
}
