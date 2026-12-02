// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Logger } from '@nestjs/common';
import { Product, CreateProductDto, UpdateProductDto } from '../../domain/models/product.model';
import { ProductRepository } from '../../domain/ports/product.repository';

// El paquete 'mssql' no incluye declaraciones de tipos; se carga con require.
// eslint-disable-next-line @typescript-eslint/no-var-requires
const mssql: any = require('mssql');

@Injectable()
export class ProductRepositorySQLServer implements ProductRepository {
  private readonly logger = new Logger(ProductRepositorySQLServer.name);
  private pool: any;

  constructor() {
    this.initializePool();
  }

  private initializePool(): void {
    throw new Error('TODO(reto): initializePool');
  }

  async create(product: CreateProductDto): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async findById(id: number): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async update(id: number, product: UpdateProductDto): Promise<Product | null> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: number): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.close();
  }
}