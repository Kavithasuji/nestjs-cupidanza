import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { PrismaService } from './prisma/prisma.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS
  app.enableCors({
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true,
  });

  // Enable global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const PORT = 3000;

  console.log('');
  console.log('====================================');
  console.log('Checking Database Connection...');
  console.log('====================================');

  const prismaService = app.get(PrismaService);

  try {
    await prismaService.$connect();
    console.log('PostgreSQL Connected Successfully');
  } catch (error) {
    console.error(' Database connection failed:', error);
    process.exit(1);
  }

  await app.listen(PORT);

  console.log('');
  console.log('====================================');
  console.log('Cupidanza Backend Started');
  console.log(`Server : http://localhost:${PORT}`);
  console.log('====================================');
}

bootstrap();
