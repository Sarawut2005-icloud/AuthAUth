// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  try {
    console.log('--- 🚀 Starting Application ---');
    const app = await NestFactory.create(AppModule);
    
    // ลองคอมเมนต์บรรทัดพวกนี้ออกชั่วคราวเพื่อเช็คว่ามันพังที่ Guard หรือเปล่า
    // app.useGlobalPipes(new ValidationPipe({...})); 

    await app.listen(3000);
    console.log('--- ✅ Server is live at http://localhost:3000 ---');
  } catch (error) {
    console.error('--- ❌ ERROR DURING BOOTSTRAP ---');
    console.error(error); // บรรทัดนี้จะบอกว่าทำไมมันถึงรันไม่สุด
  }
}
bootstrap();