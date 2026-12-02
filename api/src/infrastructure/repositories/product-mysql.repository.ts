// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Logger } from '@nestjs/common';
import { Product, CreateProductDto, UpdateProductDto } from '../../domain/models/product.model';
import { ProductRepository } from '../../domain/ports/product.repository';
import * as mysql from 'mysql2/promise';

@Injectable()
export class ProductRepositoryMySQL implements ProductRepository {
  private readonly logger = new Logger(ProductRepositoryMySQL.name);
  private pool: mysql.Pool;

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
    await this.pool.end();
    this.logger.log('MySQL connection pool closed');
  }
}