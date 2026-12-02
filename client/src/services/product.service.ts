import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { Product, CreateProductDto, UpdateProductDto } from '../models/product.model';

/**
 * Servicio para interactuar con la API de productos.
 * Proporciona métodos para realizar operaciones CRUD sobre productos.
 */
class ProductService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: 'http://localhost:3000',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  /**
   * Crea un nuevo producto en el inventario.
   * @param productData Datos del producto a crear
   * @returns Producto creado
   */
  async createProduct(productData: CreateProductDto): Promise<Product> {
    try {
      const response: AxiosResponse<Product> = await this.api.post('/products', productData);
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  }

  /**
   * Obtiene todos los productos del inventario.
   * @returns Lista de productos
   */
  async getProducts(): Promise<Product[]> {
    try {
      const response: AxiosResponse<Product[]> = await this.api.get('/products');
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  }

  /**
   * Obtiene un producto específico por su ID.
   * @param id ID del producto
   * @returns Producto encontrado
   */
  async getProduct(id: number): Promise<Product> {
    try {
      const response: AxiosResponse<Product> = await this.api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching product with id ${id}:`, error);
      throw error;
    }
  }

  /**
   * Actualiza un producto existente.
   * @param id ID del producto a actualizar
   * @param productData Datos actualizados del producto
   * @returns Producto actualizado
   */
  async updateProduct(id: number, productData: UpdateProductDto): Promise<Product> {
    try {
      const response: AxiosResponse<Product> = await this.api.put(`/products/${id}`, productData);
      return response.data;
    } catch (error) {
      console.error(`Error updating product with id ${id}:`, error);
      throw error;
    }
  }

  /**
   * Elimina un producto del inventario.
   * @param id ID del producto a eliminar
   */
  async deleteProduct(id: number): Promise<void> {
    try {
      await this.api.delete(`/products/${id}`);
    } catch (error) {
      console.error(`Error deleting product with id ${id}:`, error);
      throw error;
    }
  }
}

export default new ProductService();