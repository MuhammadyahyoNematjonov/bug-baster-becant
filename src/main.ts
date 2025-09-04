import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { existsSync, mkdirSync } from 'fs';
import * as express from 'express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'; // Swagger import

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ValidationPipe
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // Uploads papkani static qilish
  const uploadDir = './uploads';
  if (!existsSync(uploadDir)) {
    mkdirSync(uploadDir);
  }

  app.use('/uploads', express.static(uploadDir));

  // Swagger konfiguratsiyasi
  const config = new DocumentBuilder()
    .setTitle('My API')
    .setDescription('API dokumentatsiyasi')
    .setVersion('1.0')
    .addBearerAuth() // Agar JWT auth bo'lsa
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document); // Swagger UI /api-docs da

  await app.listen(3000);
  console.log('Server running on http://localhost:3000');
  console.log('Swagger docs available on http://localhost:3000/api-docs');
}
bootstrap();
