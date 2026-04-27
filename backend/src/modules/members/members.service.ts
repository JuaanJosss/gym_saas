import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma_fold/prisma.service.js';
import { Members, Prisma } from '../../generated/prisma/client.js';
import { defaultPromise } from '../../common/types/promise.type.js';
import { GetMembersQueryType } from './dto/find-all_member.query.js';
import { filterValidator } from '../members_memberships/validator/filter.validator.js';
import { OrderByCreator, PaginatorCreator, OperatorCreator, CreateCursors } from '../../globals/utils/paginator-creator.function.js';

@Injectable()
export class MembersService {
  constructor(private prismaService: PrismaService) { }

  async create(data: Prisma.MembersCreateInput): Promise<Members> {



    const memberExist: Members | null = await this.prismaService.members.findUnique({ where: { document: data.document } })

    if (!memberExist) {
      return await this.prismaService.members.create({
        data: {
          firstname: data.firstname.toLowerCase(),
          lastname: data.lastname.toLowerCase(),
          document: data.document
        }
      })
    }

    throw new ConflictException('El Miembro ya está registrado')
  }

  async findAll(params: GetMembersQueryType): Promise<defaultPromise<Members>> {
    const { take, cursor, orderby, sort, direction, query } = params;

    const { limit, isNext, isPrev, dbSort } = PaginatorCreator({ direction, sort, take });
    const orderBy = OrderByCreator<Prisma.MembersOrderByWithRelationInput>(orderby, dbSort);

    const numberfield = ['id'];

    let searchFilter: Prisma.MembersWhereInput = {};
    if (query) {
      searchFilter = filterValidator.onlyNumbers.test(query) ?
        { document: { contains: query, mode: 'insensitive' } } :
        {
          OR: [
            { firstname: { contains: query, mode: 'insensitive' } },
            { lastname: { contains: query, mode: 'insensitive' } }
          ]
        }
    };

    let operator = OperatorCreator(isNext, sort);

    let cursorFilter: Prisma.MembersWhereInput = {}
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

    const members = await this.prismaService.members.findMany({
      take: limit + 1,
      orderBy,
      where: {
        AND: [searchFilter, cursorFilter]
      },
    });

    return CreateCursors<Members>(members, limit, isNext, isPrev, cursor, orderby)
  }

  async findOne(where: Prisma.MembersWhereUniqueInput) {
    return await this.prismaService.members.findUniqueOrThrow({ where })
  }

  async update(where: Prisma.MembersWhereUniqueInput, data: Prisma.MembersUpdateInput) {
    const member = await this.prismaService.members.findUniqueOrThrow({ where });
    return await this.prismaService.members.update({ where: member, data })
  }

  async remove(where: Prisma.MembersWhereUniqueInput) {
    const member = await this.prismaService.members.findUniqueOrThrow({ where: { id: where.id } });
    return await this.prismaService.members.delete({ where: { id: member.id } });
  }
}
