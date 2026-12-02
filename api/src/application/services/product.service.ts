import { Inject, Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ProductRepository } from '../../domain/ports/product.repository';
import { Product, CreateProductDto, UpdateProductDto } from '../../domain/models/product.model';

// Servicio de aplicacion de productos. Orquesta los casos de uso sobre el puerto
// ProductRepository; la implementacion concreta (MySQL o SQL Server) la inyecta el modulo.
@Injectable()
export class ProductService {
  constructor(@Inject('ProductRepository') private readonly productRepository: ProductRepository) {}

  async registerProduct(createProductDto: CreateProductDto): Promise<Product> {
    try {
      return await this.productRepository.create(createProductDto);
    } catch (error) {
      throw new HttpException('Failed to create product', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async findAll(): Promise<Product[]> {
    try {
      return await this.productRepository.findAll();
    } catch (error) {
      throw new HttpException('Failed to fetch products', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async findById(id: number): Promise<Product | null> {
    try {
      const product = await this.productRepository.findById(id);
      if (!product) {
        throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
      }
      return product;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to fetch product', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async applyChanges(id: number, updateProductDto: UpdateProductDto): Promise<Product | null> {
    try {
      const product = await this.productRepository.update(id, updateProductDto);
      if (!product) {
        throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
      }
      return product;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to update product', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await this.productRepository.delete(id);
    } catch (error) {
      throw new HttpException('Failed to delete product', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}