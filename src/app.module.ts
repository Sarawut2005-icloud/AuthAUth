// src/app.module.ts
import { Module, OnModuleInit } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';

import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 100,
    }]),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const uri = configService.get<string>('MONGO_URI');
        console.log('--- 🛡️ Database Connection Attempt (Atlas Mode) ---');
        
        return {
          uri: uri,
          // ปรับสำหรับ MongoDB Atlas
          serverSelectionTimeoutMS: 5000, // รอ 5 วินาที
          socketTimeoutMS: 45000,         // ป้องกันการหลุดระหว่างทาง
          autoIndex: true,
          // ห้ามใส่ family: 4 เมื่อใช้ srv ของ Atlas
        };
      },
    }),
    UsersModule,
    AuthModule,
    ProductsModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule implements OnModuleInit {
  onModuleInit() {
    console.log('--- ✅ AppModule Loaded Successfully ---');
  }
}