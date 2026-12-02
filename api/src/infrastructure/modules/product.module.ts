import { Module } from '@nestjs/common';
import { ProductController } from '../controllers/product.controller';
import { ProductService } from '../../application/services/product.service';
import { ProductRepositoryMySQL } from '../repositories/product-mysql.repository';
import { ProductRepositorySQLServer } from '../repositories/product-sqlserver.repository';

// Modulo de productos: cablea el controlador, el servicio de aplicacion y los adaptadores de salida.
// El contrato ProductRepository vive en la capa de dominio como interface (solo tipo, no existe en runtime).
// Por eso el puerto se expone al contenedor de DI mediante el token de cadena 'ProductRepository',
// que es el mismo que ProductService inyecta con @Inject('ProductRepository').
// Cada clase concreta se registra una sola vez en todo el arbol de providers.

@Module({
  controllers: [ProductController],
  providers: [
    ProductService,
    ProductRepositoryMySQL,
    ProductRepositorySQLServer,
    {
      provide: 'ProductRepository',
      useClass: ProductRepositoryMySQL,
    },
  ],
  exports: [ProductService, 'ProductRepository'],
})
export class ProductModule {}