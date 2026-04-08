import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ===== Swagger Setup =====
  const config = new DocumentBuilder()
    .setTitle('My Website API')
    .setDescription('API documentation for admin portal')
    .setVersion('1.0')
    .addBearerAuth() // Adds JWT auth option
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/swagger', app, document);

  // ========================

  await app.listen(process.env.PORT || 3000);
}
bootstrap();
