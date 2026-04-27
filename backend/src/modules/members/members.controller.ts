import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query } from '@nestjs/common';
import { MembersService } from './members.service.js';
import { CreateMemberDtoSchema, type CreateMemberDTO } from './dto/create-member.dto.js';
import { UpdateMemberDto, type IUpdateMemberDTO } from './dto/update-member.dto.js';
import { ZodValidatorPipe } from '../../common/pipes/pipe-to-queries.js';
import { getMembersQuerySchema, type GetMembersQueryType } from './dto/find-all_member.query.js';

@Controller('members')
export class MembersController {
  constructor(private readonly membersService: MembersService) { }

  @Post()
  create(@Body(new ZodValidatorPipe(CreateMemberDtoSchema)) createMemberDto: CreateMemberDTO) {
    return this.membersService.create(createMemberDto);
  }

  @Get()
  findAll(
    @Query(new ZodValidatorPipe(getMembersQuerySchema)) query: GetMembersQueryType) {
    return this.membersService.findAll(query);
  }

  @Get(':document')
  findOne(@Param('document') id: string) {
    return this.membersService.findOne({ document: id });
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: string,
    @Body(new ZodValidatorPipe(UpdateMemberDto)) updateMemberDto: IUpdateMemberDTO) {
    return this.membersService.update({ id: +id }, updateMemberDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: string) {
    return this.membersService.remove({ id: +id });
  }
}
