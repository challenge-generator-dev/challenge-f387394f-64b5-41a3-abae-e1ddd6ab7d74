/**
 * Modelo de Producto que representa la estructura de datos de un producto
 * en el sistema de gestión de inventario.
 */
export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
}

export interface CreateProductDto {
  name: string;
  price: number;
  stock: number;
  category: string;
}

export interface UpdateProductDto {
  name?: string;
  price?: number;
  stock?: number;
  category?: string;
}