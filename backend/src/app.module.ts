import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ProductsModule } from './modules/products/products.module.js';
import { MembershipModule } from './modules/membership/membership.module.js';
import { MembersModule } from './modules/members/members.module.js';
import { ProductTypeModule } from './modules/product-type/product-type.module.js';
import { MembersMembershipsModule } from './modules/members_memberships/members_memberships.module.js';
import { ScheduleModule } from '@nestjs/schedule';


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ProductsModule,
    MembershipModule,
    MembersModule,
    ProductTypeModule,
    MembersMembershipsModule,
    ScheduleModule.forRoot()
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
