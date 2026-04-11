import { type MembershipMemberQueryType } from './dto/membership-members.query.js';
import { ZodValidatorPipe } from '../../common/pipes/pipe-to-queries.js';
import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query } from '@nestjs/common';
import { MembersMembershipsService } from './members_memberships.service.js';
import { CreateMembersMembershipDtoSchema, type CreateMemberMembershipDTOType } from './dto/create-members_membership.dto.js';
import { UpdateMembersMembershipDtoSchema, type UpdateMembersMembershipDtoType } from './dto/update-members_membership.dto.js';
import { MembershipMemberQuerySchema } from './dto/membership-members.query.js';
import { findOneMembersMembershipsDtoSchema, type findOneMembersMembershipsDtoSchemaType } from './dto/find-one-members_memberships.dto.js';

@Controller('members-memberships')
export class MembersMembershipsController {
  constructor(private readonly membersMembershipsService: MembersMembershipsService) { }

  @Post()
  create(@Body(new ZodValidatorPipe(CreateMembersMembershipDtoSchema)) data: CreateMemberMembershipDTOType) {
    return this.membersMembershipsService.create(data);
  }

  @Get()
  findAll(@Query(new ZodValidatorPipe(MembershipMemberQuerySchema)) query: MembershipMemberQueryType) {
    // return this.membersMembershipsService.findAll(query);
  }

  @Get('find-one')
  findOne(@Query(new ZodValidatorPipe(findOneMembersMembershipsDtoSchema))
  query: findOneMembersMembershipsDtoSchemaType) {
    return this.membersMembershipsService.findOne(query);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: string, @Body(new ZodValidatorPipe(UpdateMembersMembershipDtoSchema)) updateMembersMembershipDto: UpdateMembersMembershipDtoType) {
    return this.membersMembershipsService.update({ id: +id }, updateMembersMembershipDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: string) {
    return this.membersMembershipsService.remove({ id: +id });
  }
}
