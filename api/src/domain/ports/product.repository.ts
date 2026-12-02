import { Product, CreateProductDto, UpdateProductDto } from '../models/product.model';

export interface ProductRepository {
  create(product: CreateProductDto): Promise<Product>;
  findAll(): Promise<Product[]>;
  findById(id: number): Promise<Product | null>;
  update(id: number, product: UpdateProductDto): Promise<Product | null>;
  delete(id: number): Promise<void>;
}