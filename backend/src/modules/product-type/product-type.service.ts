import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma_fold/prisma.service.js';
import { Prisma, ProductType } from '../../generated/prisma/client.js';
import { hasNextPage } from '../../globals/utils/has-next-page.function.js';
import { defaultPromise } from '../../common/types/promise.type.js';
import { type ProductTypeQuerySchemaType } from './dto/find-all_product-type.query.js';

@Injectable()
export class ProductTypeService {
    constructor(private prismaService: PrismaService) { }

    async create(data: Prisma.ProductTypeCreateInput) {
        return await this.prismaService.productType.create({ data })
    }

    // async getAll(query: ProductTypeQuerySchemaType): Promise<defaultPromise<ProductType>> {
    //     const { orderby, sort, take, cursor } = query

    //     const orderByPrisma: Prisma.ProductTypeOrderByWithRelationInput = {
    //         [orderby]: sort
    //     }

    //     const productType = await this.prismaService.productType.findMany({
    //         orderBy: orderByPrisma,
    //         take: take + 1,
    //         ...(cursor && { cursor: { id: cursor }, skip: 1 })
    //     });

    //     const toReturn = hasNextPage(productType, take, m => m.id);

    //     return toReturn;
    // }

    async update(params: {
        where: Prisma.ProductTypeWhereUniqueInput,
        data: Prisma.ProductTypeUpdateInput
    }): Promise<ProductType> {
        const { where, data } = params;
        return await this.prismaService.productType.update({ where, data })
    }

    async delete(where: Prisma.ProductTypeWhereUniqueInput) {
        return await this.prismaService.productType.delete({ where })
    }
}
