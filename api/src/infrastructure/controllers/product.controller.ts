import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { ProductService } from '../../application/services/product.service';
import { CreateProductDto, UpdateProductDto, Product } from '../../domain/models/product.model';

// Controlador HTTP de productos. Valida la entrada y delega en el servicio de aplicacion.
// La logica de persistencia vive en los repositorios de infraestructura, no aqui.
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  async submitNewProduct(@Body() createProductDto: CreateProductDto): Promise<Product> {
    const errors = await validate(plainToClass(CreateProductDto, createProductDto));
    if (errors.length > 0) {
      throw new HttpException(
        { message: 'Validation failed', errors: errors.map(err => Object.values(err.constraints ?? {})) },
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.productService.registerProduct(createProductDto);
  }

  @Get()
  async findAll(): Promise<Product[]> {
    return this.productService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: number): Promise<Product> {
    const product = await this.productService.findById(id);
    if (!product) {
      throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
    }
    return product;
  }

  @Put(':id')
  async applyProductChanges(
    @Param('id') id: number,
    @Body() updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const errors = await validate(plainToClass(UpdateProductDto, updateProductDto));
    if (errors.length > 0) {
      throw new HttpException(
        { message: 'Validation failed', errors: errors.map(err => Object.values(err.constraints ?? {})) },
        HttpStatus.BAD_REQUEST,
      );
    }
    const product = await this.productService.applyChanges(id, updateProductDto);
    if (!product) {
      throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
    }
    return product;
  }

  @Delete(':id')
  async delete(@Param('id') id: number): Promise<void> {
    await this.productService.delete(id);
  }
}