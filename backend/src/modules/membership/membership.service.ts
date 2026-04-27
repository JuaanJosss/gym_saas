import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma_fold/prisma.service.js';
import { Membership, Prisma } from '../../generated/prisma/client.js';
import { hasNextPage } from '../../globals/utils/has-next-page.function.js';
import { membershipQueryDtoType } from './dto/membership.query.js';
import { defaultPromise } from '../../common/types/promise.type.js';
import { getMembershipType } from './dto/get-membreship.dto.js';

@Injectable()
export class MembershipService {
    constructor(private prismaService: PrismaService) { }

    async create(data: Prisma.MembershipCreateInput): Promise<Membership> {
        return await this.prismaService.membership.create({ data })
    }

    async getAll(query: membershipQueryDtoType): Promise<getMembershipType[]> {
        const { take = 5, cursor, orderby, sort } = query;

        const membership = await this.prismaService.membership.findMany({
            take,
            select: {
                id: true,
                membership_type: true,
                price: true
            }
        });
        return membership;
    }

    async update(
        where: Prisma.MembershipWhereUniqueInput,
        data: Prisma.MembershipUpdateInput) {
        const membership = await this.prismaService.membership.findUniqueOrThrow({ where })
        return await this.prismaService.membership.update({ where: { id: membership.id }, data })
    }


    async delete(id: Prisma.MembershipWhereUniqueInput): Promise<Membership> {
        const membership = await this.prismaService.membership.findUniqueOrThrow({ where: id })
        return this.prismaService.membership.delete({ where: { id: membership.id } })
    }
}
