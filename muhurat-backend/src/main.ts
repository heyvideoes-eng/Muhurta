import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import helmet from 'helmet';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);
  
  // Security
  app.use(helmet({
    crossOriginEmbedderPolicy: false,
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", 'https://apis.google.com'],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        imgSrc: ["'self'", 'data:', 'https://images.unsplash.com', 'https://*.googleusercontent.com'],
        connectSrc: ["'self'", 'https://*.google.com'],
      },
    },
  }));
  
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe({ 
    whitelist: true, 
    transform: true,
    forbidNonWhitelisted: true,
  }));
  
  app.enableCors({
    origin: '*', // Refine this for production
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // Swagger Documentation
  const config = new DocumentBuilder()
    .setTitle('🔱 Muhurat Premium API')
    .setDescription('The heartbeat of the Muhurat Luxury Jewellery Platform. Enterprise-grade commerce engine.')
    .setVersion('2.0.0')
    .addTag('Luxury Catalog')
    .addTag('Bespoke Orders')
    .addTag('AI Concierge')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);
  
  const port = process.env.PORT || 3000;
  await app.listen(port);
  
  logger.log(`🔱 Muhurat Backend Operational on: http://localhost:${port}/api`);
  logger.log(`📄 API Documentation available at: http://localhost:${port}/docs`);
}
bootstrap();

