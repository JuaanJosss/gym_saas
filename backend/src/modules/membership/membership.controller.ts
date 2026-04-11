import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { MembershipService } from './membership.service.js';
import { CreateMembershipDtoSchema, type CreateMembershipDTOType } from './dto/create-membeship.dto.js';
import { membershipQueryDtoSchema, type membershipQueryDtoType } from './dto/membership.query.js';
import { ZodValidatorPipe } from '../../common/pipes/pipe-to-queries.js';
import { type UpdateMembershipDTOType } from './dto/update-membership.dto.js';

@Controller('membership')
export class MembershipController {
  constructor(private membershipService: MembershipService) { }

  @Post()
  create(
    @Body(new ZodValidatorPipe(CreateMembershipDtoSchema))
    createMembershipDto: CreateMembershipDTOType) {
    return this.membershipService.create(createMembershipDto)
  }

  // @Get()
  // getAll(
  //   @Query(new ZodValidatorPipe(membershipQueryDtoSchema)) query: membershipQueryDtoType
  // ) {
  //   return this.membershipService.getAll(query)
  // }


  @Patch('/:id')
  update(@Param('id', ParseIntPipe) id: string, @Body() data: UpdateMembershipDTOType) {
    return this.membershipService.update({ id: +id }, data)
  }

  @Delete('/:id')
  delete(@Param('id', ParseIntPipe) id: string) {
    return this.membershipService.delete({ id: +id })
  }

}
