import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma_fold/prisma.service.js';
import { Prisma, Product } from '../../generated/prisma/client.js';
import { productQuerySchemaType } from './dto/find-all-product.query.js';
import { defaultPromise } from '../../common/types/promise.type.js';
import { hasNextPage } from '../../globals/utils/has-next-page.function.js';

@Injectable()
export class ProductsService {
  constructor(private readonly prismaService: PrismaService) { }

  async create(data: Prisma.ProductUncheckedCreateInput): Promise<Product> {
    return await this.prismaService.product.create({ data })
  }

  // async getAll(query: productQuerySchemaType): Promise<defaultPromise<Product>> {
  //   const { take, cursor, orderby, sort } = query;

  //   const orderByPrisma: Prisma.ProductOrderByWithRelationInput = {
  //     [orderby]: sort
  //   }

  //   const product = await this.prismaService.product.findMany({
  //     take,
  //     orderBy: orderByPrisma,
  //     ...(cursor && { cursor: { id: cursor }, skip: 1 })
  //   })

  //   const toReturn = hasNextPage(product, take, p => p.id);
  //   return toReturn;
  // }

  async update(
    where: Prisma.ProductWhereUniqueInput,
    data: Prisma.ProductUncheckedUpdateInput
  ): Promise<Product> {
    const product = await this.prismaService.product.findUniqueOrThrow({ where })

    return await this.prismaService.product.update({ where: { id: product.id }, data })
  }


  async getOne(productUnique: Prisma.ProductWhereUniqueInput): Promise<Product> {
    const product = await this.prismaService.product.findUnique({ where: productUnique })
    if (!product) {
      throw new NotFoundException('Product Not found');
    }
    return product;
  }


  async delete(id: Prisma.ProductWhereUniqueInput): Promise<Product> {
    const product = await this.prismaService.product.findUniqueOrThrow({ where: id })

    return this.prismaService.product.delete({
      where: { id: product.id }
    })

  }
}
