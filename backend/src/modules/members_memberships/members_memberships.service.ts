import { ConflictException, Injectable, Query } from '@nestjs/common';
import { CreateMemberMembershipDTOType } from './dto/create-members_membership.dto.js';
import { dateTransform } from '../../globals/utils/dateFormat.function.js';
import { defaultPromise } from '../../common/types/promise.type.js';
import { findOneMembersMembershipsDtoSchemaType } from './dto/find-one-members_memberships.dto.js';
import { hasNextPage } from '../../globals/utils/has-next-page.function.js';
import { MembershipMemberQueryType } from './dto/membership-members.query.js';
import { Memberships_Members, MembershipType, Prisma, Status } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma_fold/prisma.service.js';
import { type findAllMembersMembershipsDtoSchemaType } from './dto/find-all-members_memberships.dto.js';
import { ValidDaysToKeepActiveMembership } from './enums/membership-days-used.enum.js';
import { patternValidator } from 'src/common/validators/queries.validator.js';
import { filterValidator } from './validator/filter.validator.js';

@Injectable()
export class MembersMembershipsService {

  constructor(private prismaService: PrismaService) { }

  async create(body: CreateMemberMembershipDTOType): Promise<Memberships_Members> {
    const { member_id, membership_id } = body

    const isExistsMembership = await this.prismaService.memberships_Members.findFirst({
      where: {
        member_id,
        status: Status.Activa
      }
    })

    if (isExistsMembership) {
      throw new ConflictException('El usuario ya tiene una membresía activa')
    }


    const membership = await this.prismaService.membership.findUniqueOrThrow({ where: { id: membership_id } })
    const days_used = membership.membership_type === MembershipType.Mensualidad ? null : 0

    const finishDate = new Date()
    const end_date = membership.membership_type === MembershipType.Mensualidad ?
      new Date(finishDate.setDate(finishDate.getDate() + ValidDaysToKeepActiveMembership.Mensualidad)) :
      new Date(finishDate.setDate(finishDate.getDate() + ValidDaysToKeepActiveMembership.Tiquetera))


    const data: Prisma.Memberships_MembersUncheckedCreateInput = {
      member_id,
      membership_id,
      days_used,
      status: Status.Activa,
      start_date: new Date(),
      end_date,
      created_at: new Date()
    }

    return await this.prismaService.memberships_Members.create({ data });
  }

  // async findAll(params: MembershipMemberQueryType):
  //   Promise<defaultPromise<findAllMembersMembershipsDtoSchemaType>> {
  //   const { orderby, sort, take, cursor, query } = params;

  //   const orderByPrisma: Prisma.Memberships_MembersOrderByWithRelationInput = {
  //     [orderby]: sort
  //   }


  //   let where: Prisma.Memberships_MembersWhereInput | undefined = query ?
  //     filterValidator.onlyNumbers.test(query) ? {
  //       Member: {
  //         document: { contains: query, mode: 'insensitive' }
  //       }
  //     } : {
  //       Member: {
  //         OR: [
  //           { firstname: { contains: query, mode: 'insensitive' } },
  //           { lastname: { contains: query, mode: 'insensitive' } }
  //         ]
  //       }
  //     } : undefined



  //   const whereCompleted: Prisma.Memberships_MembersWhereInput = {
  //     ...where,
  //     status: Status.Activa
  //   }

  //   const memberships = await this.prismaService.memberships_Members.findMany({
  //     take: take + 1,
  //     orderBy: { Member: { lastname: 'asc' } },
  //     ...(cursor && {
  //       cursor: { id: cursor },
  //       skip: 1
  //     }),
  //     where: whereCompleted,
  //     select: {
  //       id: true,
  //       end_date: true,
  //       days_used: true,
  //       start_date: true,
  //       status: true,
  //       Member: {
  //         select: {
  //           document: true,
  //           firstname: true,
  //           lastname: true
  //         }
  //       },
  //       Membership: {
  //         select: {
  //           membership_type: true
  //         }
  //       }
  //     }

  //   })

  //   const { data, nextCursor } = hasNextPage(
  //     memberships,
  //     take,
  //     m => m.id
  //   );


  //   return {
  //     data: data.map(d => ({
  //       id: d.id,
  //       member_document: d.Member.document,
  //       member_firstname: d.Member.firstname,
  //       member_lastname: d.Member.lastname,
  //       membership_type: d.Membership.membership_type,
  //       star_date: dateTransform(d.start_date),
  //       end_date: dateTransform(d.end_date),
  //       days_used: d.days_used ?? undefined,
  //       status: d.status
  //     })),
  //     nextCursor
  //   }
  // }


  async findOne(query: findOneMembersMembershipsDtoSchemaType):
    Promise<defaultPromise<findAllMembersMembershipsDtoSchemaType>> {

    let where: Prisma.Memberships_MembersWhereInput | undefined = undefined
    if (filterValidator.onlyNumbers.test(query.query)) {
      where = {
        status: Status.Activa,
        Member: {
          document: query.query
        }
      }
    }
    else {
      where = {
        status: Status.Activa,
        Member: {
          OR: [
            { firstname: { contains: query.query, mode: 'insensitive' } },
            { lastname: { contains: query.query, mode: 'insensitive' } }
          ]
        }
      }
    }



    const membership = await this.prismaService.memberships_Members.findMany({
      where,
      include: {
        Member: true,
        Membership: true
      }
    })

    const { data, nextCursor } = hasNextPage(
      membership,
      12,
      m => m.Member.firstname
    );


    return {
      data: data.map(d => ({
        id: d.id,
        member_document: d.Member.document,
        member_firstname: d.Member.firstname,
        member_lastname: d.Member.lastname,
        membership_type: d.Membership.membership_type,
        star_date: dateTransform(d.start_date),
        end_date: dateTransform(d.end_date),
        days_used: d.days_used ?? undefined,
        status: d.status
      })),
      nextCursor
    }
  }

  async update(
    where: Prisma.Memberships_MembersWhereUniqueInput,
    data: Prisma.Memberships_MembersUncheckedUpdateInput) {

    const mMembership = await this.prismaService.memberships_Members.findUniqueOrThrow({ where })

    return await this.prismaService.memberships_Members.update({ where: { id: mMembership.id }, data });
  }

  async remove(where: Prisma.Memberships_MembersWhereUniqueInput) {
    const mMembership = await this.prismaService.memberships_Members.findUniqueOrThrow({ where })

    return await this.prismaService.memberships_Members.delete({ where: { id: mMembership.id } });
  }
}
