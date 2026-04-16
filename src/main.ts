import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix("api/v1");
  app.setGlobalPrefix("api/v1");

  const config = new DocumentBuilder()
     .setTitle("Api de Autosale")
     .setDescription("Api para la gestion de vehiculos en Autosale")
     .setVersion("1.0")
     .build();

     const document =SwaggerModule.createDocument(app, config);
     SwaggerModule.setup("api/v1/docs", app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
