import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { CreateProductDtoSchema, type CreateProductDTOType } from './dto/create-product.dto.js';
import { UpdateProductDtoSchema, type UpdateProductDTOType } from './dto/update-product.dto.js';
import { ZodValidatorPipe } from '../../common/pipes/pipe-to-queries.js';
import { productQuerySchema, type productQuerySchemaType } from './dto/find-all-product.query.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) { }

  @Post()
  create(@Body(new ZodValidatorPipe(CreateProductDtoSchema)) createProductDto: CreateProductDTOType) {
    return this.productsService.create(createProductDto);
  }

  @Get()
  findAll(@Query(new ZodValidatorPipe(productQuerySchema)) query: productQuerySchemaType) {
    // return this.productsService.getAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: string) {
    return this.productsService.getOne({ id: +id });
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: string, @Body(new ZodValidatorPipe(UpdateProductDtoSchema)) updateProductDto: UpdateProductDTOType) {
    return this.productsService.update({ id: +id }, updateProductDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: string) {
    return this.productsService.delete({ id: +id });
  }
}
