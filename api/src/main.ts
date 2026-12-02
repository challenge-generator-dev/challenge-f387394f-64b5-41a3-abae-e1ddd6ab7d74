import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// Punto de entrada del servicio de inventario.
// Las rutas quedan en la raiz (/products, /products/:id) para coincidir con el contrato compartido con el cliente.
// Las credenciales de bases de datos se leen de variables de entorno del servidor, nunca se escriben aqui.

const logger = new Logger('Bootstrap');

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  // Validacion global de entrada: descarta propiedades no declaradas en los DTOs
  // y convierte los tipos primitivos del cuerpo y de los parametros de ruta.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Permite que los repositorios liberen sus pools de conexion (onModuleDestroy)
  // cuando el proceso recibe SIGINT o SIGTERM.
  app.enableShutdownHooks();

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);

  logger.log(`Application is running on: http://localhost:${port}`);
}

bootstrap().catch((error: unknown) => {
  logger.error('No se pudo iniciar la aplicacion', error instanceof Error ? error.stack : String(error));
  process.exit(1);
});