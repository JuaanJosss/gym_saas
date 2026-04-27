import { ConflictException, Injectable } from '@nestjs/common';
import { CreateMemberMembershipDTOType } from './dto/create-members_membership.dto.js';
import { dateTransform } from '../../globals/utils/dateFormat.function.js';
import { defaultPromise } from '../../common/types/promise.type.js';
import { findOneMembersMembershipsDtoSchemaType } from './dto/find-one-members_memberships.dto.js';
import { hasNextPage } from '../../globals/utils/has-next-page.function.js';
import { Memberships_Members, MembershipType, Prisma, Status } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma_fold/prisma.service.js';
import { type findAllMembersMembershipsDtoSchemaType } from './dto/find-all-members_memberships.dto.js';
import { daysUntilFinished } from './enums/membership-days-used.enum.js';

import { filterValidator } from './validator/filter.validator.js';
import { MembershipMemberQueryType } from './dto/membership-members.query.js';
import { CreateCursors, OperatorCreator, PaginatorCreator } from '../../globals/utils/paginator-creator.function.js';


@Injectable()
export class MembersMembershipsService {

  constructor(private prismaService: PrismaService) { }

  async create(body: CreateMemberMembershipDTOType): Promise<Memberships_Members> {
    const { member_id, membership_id } = body




    const isExistsMembership = await this.prismaService.memberships_Members.findFirst({
      where: {
        member_id,
        status: Status.Activa,
      }
    })

    if (isExistsMembership) {
      throw new ConflictException('El usuario ya tiene una membresía activa')
    }

    const membershipType = await this.prismaService.membership.findUniqueOrThrow({ where: { id: membership_id } })

    const datenow = new Date()
    const days_used = membershipType.membership_type === MembershipType.Mensualidad ? null : 0

    const daysToAdd = membershipType.membership_type === MembershipType.Mensualidad ? daysUntilFinished.Mensualidad : daysUntilFinished.Tiquetera


    const end_date = new Date(datenow);
    end_date.setDate(datenow.getDate() + daysToAdd);
    end_date.setHours(23, 59, 59, 999);


    return await this.prismaService.$transaction(async (tx) => {
      await tx.memberships_Members.updateMany({
        where: { member_id, is_current: true },
        data: { is_current: false }
      })


      return await tx.memberships_Members.create({
        data: {
          member_id,
          membership_id,
          is_current: true,
          days_used,
          status: Status.Activa,
          start_date: datenow,
          end_date
        }
      })
    })
  }

  async findAll(params: MembershipMemberQueryType): Promise<defaultPromise<findAllMembersMembershipsDtoSchemaType>> {

    const { direction, cursor, orderby, sort, take, query } = params;

    const { limit, isNext, isPrev } = PaginatorCreator({ direction, sort, take });


    //? document not belong to memberships_members table, so, we should to do unique orderby per service
    const valuesOfotherTable = ['document', 'membership_type']


    const orderBy = (): Prisma.Memberships_MembersOrderByWithRelationInput[] => {
      let orderByDate: Prisma.Memberships_MembersOrderByWithRelationInput[] = [{ member_id: sort }, { end_date: 'desc' }, { id: sort }]

      if (orderby === valuesOfotherTable[0]) {
        return [...orderByDate, { Member: { document: sort } }]
      }

      if (orderby === valuesOfotherTable[1]) {
        return [...orderByDate, { Membership: { membership_type: sort } }]
      }

      if (orderby !== 'id') {
        return [...orderByDate, { [orderby]: sort }]
      }

      return orderByDate;
    }


    const numberfield = ['id']
    let searchFilter: Prisma.Memberships_MembersWhereInput = {}

    if (query) {
      searchFilter = filterValidator.onlyNumbers.test(query) ?
        {
          Member: {
            document: { contains: query, mode: 'insensitive' }
          }
        } :
        {
          OR: [
            { Member: { firstname: { contains: query.toLowerCase(), mode: 'insensitive' } } },
            { Member: { lastname: { contains: query.toLowerCase(), mode: 'insensitive' } } },
          ]
        }
    };


    let operator = OperatorCreator(isNext, sort);
    let cursorFilter: Prisma.Memberships_MembersWhereInput = {}
    if (cursor) {
      const parsedValue = numberfield.includes(orderby) ? Number(cursor.value) : cursor.value
      cursorFilter = {
        OR: [
          { [orderby]: { [operator]: parsedValue } },
          {
            AND: [
              { [orderby]: parsedValue },
              { id: { [operator]: cursor.id } }
            ]
          }
        ]
      }
    }

    //! omg
    const memberships = await this.prismaService.memberships_Members.findMany({
      take: take + 1,
      orderBy: orderBy(),
      select: {
        id: true,
        end_date: true,
        days_used: true,
        start_date: true,
        status: true,
        Member: {
          select: {
            document: true,
            firstname: true,
            lastname: true
          }
        },
        Membership: {
          select: {
            membership_type: true
          }
        }
      },
      where: {
        AND: [searchFilter, cursorFilter, { is_current: true }],
      }
    })


    const membershipParsed = memberships.map(
      (m) => {
        return {
          id: m.id,
          member_document: m.Member.document,
          member_firstname: m.Member.firstname,
          member_lastname: m.Member.lastname,
          membership_type: m.Membership.membership_type,
          status: m.status,
          days_used: m.days_used,
          star_date: m.start_date,
          end_date: m.end_date,
        }
      })




    return CreateCursors<findAllMembersMembershipsDtoSchemaType>(membershipParsed, limit, isNext, isPrev, cursor, orderby)
  }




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
        star_date: d.start_date,
        end_date: d.end_date,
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
