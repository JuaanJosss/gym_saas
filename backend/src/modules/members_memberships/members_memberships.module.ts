import { Module } from '@nestjs/common';
import { MembersMembershipsService } from './members_memberships.service.js';
import { MembersMembershipsController } from './members_memberships.controller.js';
import { MembershipDateCheckCronService } from '../../schedule/job.service.js';

@Module({
  controllers: [MembersMembershipsController],
  providers: [MembersMembershipsService, MembershipDateCheckCronService],
})
export class MembersMembershipsModule { }
