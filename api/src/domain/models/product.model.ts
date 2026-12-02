import { IsInt, IsNumber, IsOptional, IsPositive, IsString, Min } from 'class-validator';

/**
 * Entidad de dominio Product.
 * Garantiza sus invariantes (precio positivo, stock no negativo) al construirse.
 */
export class Product {
  id: number;

  @IsString()
  name: string;

  @IsNumber({}, { message: 'Price must be a number' })
  @IsPositive({ message: 'Price must be positive' })
  price: number;

  @IsInt({ message: 'Stock must be an integer' })
  @Min(0, { message: 'Stock cannot be negative' })
  stock: number;

  @IsString()
  category: string;

  constructor(
    id: number,
    name: string,
    price: number,
    stock: number,
    category: string,
  ) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.stock = stock;
    this.category = category;
    this.validateInvariants();
  }

  private validateInvariants(): void {
    if (this.price <= 0) {
      throw new Error('Price must be greater than zero');
    }
    if (this.stock < 0) {
      throw new Error('Stock cannot be negative');
    }
  }
}

/**
 * DTO de entrada para crear un producto.
 * Todos los campos son obligatorios y se validan con class-validator.
 */
export class CreateProductDto {
  @IsString()
  name: string;

  @IsNumber({}, { message: 'Price must be a number' })
  @IsPositive({ message: 'Price must be positive' })
  price: number;

  @IsInt({ message: 'Stock must be an integer' })
  @Min(0, { message: 'Stock cannot be negative' })
  stock: number;

  @IsString()
  category: string;
}

/**
 * DTO de entrada para actualizar parcialmente un producto.
 * Cada campo es opcional; si se envía, debe cumplir las mismas reglas.
 */
export class UpdateProductDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsNumber({}, { message: 'Price must be a number' })
  @IsPositive({ message: 'Price must be positive' })
  @IsOptional()
  price?: number;

  @IsInt({ message: 'Stock must be an integer' })
  @Min(0, { message: 'Stock cannot be negative' })
  @IsOptional()
  stock?: number;

  @IsString()
  @IsOptional()
  category?: string;
}