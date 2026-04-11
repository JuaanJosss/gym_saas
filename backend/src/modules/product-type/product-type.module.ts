import { Module } from '@nestjs/common';
import { ProductTypeService } from './product-type.service.js';
import { ProductTypeController } from './product-type.controller.js';

@Module({
  providers: [ProductTypeService],
  controllers: [ProductTypeController]
})
export class ProductTypeModule { }
