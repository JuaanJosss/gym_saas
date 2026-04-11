import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { ProductTypeService } from './product-type.service.js';
import { ZodValidatorPipe } from '../../common/pipes/pipe-to-queries.js';
import { type CreateProductDTOType } from './dto/create-product.dto.js';
import { type UpdateProductTypeDTOType } from './dto/update-product-type.dt.js';
import { ProductTypeQuerySchema, type ProductTypeQuerySchemaType } from './dto/find-all_product-type.query.js';

@Controller('product-type')
export class ProductTypeController {
    constructor(private readonly productTypeService: ProductTypeService) { }

    @Post()
    create(@Body() data: CreateProductDTOType) {
        return this.productTypeService.create(data)
    }

    @Get()
    getAll(@Query(new ZodValidatorPipe(ProductTypeQuerySchema)) query: ProductTypeQuerySchemaType) {
        // return this.productTypeService.getAll(query)
    }

    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: string,
        @Body() data: UpdateProductTypeDTOType) {
        return this.productTypeService.update({ where: { id: +id }, data })
    }


    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: string) {
        return this.productTypeService.delete({ id: +id })
    }
}
