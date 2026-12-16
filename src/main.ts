import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module.js';
import { WinstonModule } from 'nest-winston';
import { winstonConfig } from './common/logger/winston.config.js';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter.js';
import { ResponseTransformInterceptor } from './common/interceptors/response-transform.interceptor.js';
import { RequestTimingInterceptor } from './common/interceptors/request-timing.interceptor.js';

async function bootstrap() {
  const logger = WinstonModule.createLogger(winstonConfig);

  const app = await NestFactory.create(AppModule, {
    logger,
  });

  app.useGlobalFilters(new AllExceptionsFilter(logger));

  app.useGlobalInterceptors(
    new ResponseTransformInterceptor(),
    new RequestTimingInterceptor(logger),
  );
  
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
