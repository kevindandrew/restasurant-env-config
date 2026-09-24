import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { CategoriesModule } from './categories/categories.module.js';
import { DishesModule } from './dishes/dishes.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { UsersModule } from './users/users.module.js';
import { ConfigModule } from '@nestjs/config';
import { enValidationSchema } from './config/env.validation.js';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UsersModule,
    CategoriesModule,
    DishesModule,
    OrdersModule,
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: enValidationSchema
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
