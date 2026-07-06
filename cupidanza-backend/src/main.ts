import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { PrismaService } from './prisma/prisma.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const PORT = 3000;

  console.log('');
  console.log('====================================');
  console.log('🔍 Checking Database Connection...');
  console.log('====================================');

  const prismaService = app.get(PrismaService);

  try {
    await prismaService.$connect();
    console.log('✅ PostgreSQL Connected Successfully');
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  }

  await app.listen(PORT);

  console.log('');
  console.log('====================================');
  console.log('🚀 Cupidanza Backend Started');
  console.log(`🌐 Server : http://localhost:${PORT}`);
  console.log('====================================');
}

bootstrap();
