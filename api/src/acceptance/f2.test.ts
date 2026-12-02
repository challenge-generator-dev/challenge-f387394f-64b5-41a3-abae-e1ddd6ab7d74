import { describe, it, expect, beforeEach, jest } from '@jest/globals';
import { Product, CreateProductDto, UpdateProductDto } from '../domain/models/product.model';

interface MockMySQLPool {
  execute: jest.Mock<any, any>;
}

describe('Fase 2: Implementación de operaciones CRUD en MySQL', () => {
  let mockPool: MockMySQLPool;
  let ProductRepositoryMySQL: any;

  beforeEach(() => {
    jest.resetModules();
    
    mockPool = {
      execute: jest.fn(),
    };

    jest.doMock('mysql2/promise', () => ({
      createPool: jest.fn(() => mockPool),
    }));
  });

  describe('Pieza p3: Create product in MySQL', () => {
    it('Create product in MySQL', async () => {
      const mockCreateProductDto: CreateProductDto = {
        name: 'Test Product',
        price: 99.99,
        stock: 10,
        category: 'Electronics',
      };

      const mockResult = {
        insertId: 1,
        affectedRows: 1,
      };

      mockPool.execute.mockResolvedValueOnce([mockResult]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      const result = await repository.create(mockCreateProductDto);

      expect(mockPool.execute).toHaveBeenCalledWith(
        expect.stringContaining('INSERT INTO products'),
        ['Test Product', 99.99, 10, 'Electronics']
      );

      expect(result).toBeInstanceOf(Product);
      expect(result.id).toBe(1);
      expect(result.name).toBe('Test Product');
      expect(result.price).toBe(99.99);
      expect(result.stock).toBe(10);
      expect(result.category).toBe('Electronics');
    });

    it('Create product in MySQL - handles database error', async () => {
      const mockCreateProductDto: CreateProductDto = {
        name: 'Test Product',
        price: 99.99,
        stock: 10,
        category: 'Electronics',
      };

      mockPool.execute.mockRejectedValueOnce(new Error('Database connection failed'));

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();

      await expect(repository.create(mockCreateProductDto)).rejects.toThrow('Failed to create product');
    });
  });

  describe('Pieza p3: Read product from MySQL', () => {
    it('Read product from MySQL', async () => {
      const mockProductRow = {
        id: 1,
        name: 'Test Product',
        price: '99.99',
        stock: 10,
        category: 'Electronics',
      };

      mockPool.execute.mockResolvedValueOnce([[mockProductRow]]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      const result = await repository.findById(1);

      expect(mockPool.execute).toHaveBeenCalledWith(
        expect.stringContaining('SELECT'),
        [1]
      );

      expect(result).toBeInstanceOf(Product);
      expect(result?.id).toBe(1);
      expect(result?.name).toBe('Test Product');
      expect(result?.price).toBe(99.99);
      expect(result?.stock).toBe(10);
      expect(result?.category).toBe('Electronics');
    });

    it('Read product from MySQL - product not found', async () => {
      mockPool.execute.mockResolvedValueOnce([[]]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      const result = await repository.findById(999);

      expect(result).toBeNull();
    });

    it('Read all products from MySQL', async () => {
      const mockProductRows = [
        { id: 1, name: 'Product 1', price: '10.00', stock: 5, category: 'A' },
        { id: 2, name: 'Product 2', price: '20.00', stock: 10, category: 'B' },
      ];

      mockPool.execute.mockResolvedValueOnce([mockProductRows]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      const result = await repository.findAll();

      expect(result).toHaveLength(2);
      expect(result[0]).toBeInstanceOf(Product);
      expect(result[1]).toBeInstanceOf(Product);
    });
  });

  describe('Pieza p3: Update product in MySQL', () => {
    it('Update product in MySQL', async () => {
      const existingProduct = {
        id: 1,
        name: 'Old Name',
        price: '50.00',
        stock: 5,
        category: 'Old Category',
      };

      const updateDto: UpdateProductDto = {
        name: 'New Name',
        price: 75.00,
      };

      mockPool.execute
        .mockResolvedValueOnce([[existingProduct]])
        .mockResolvedValueOnce([{ affectedRows: 1 }])
        .mockResolvedValueOnce([[{ ...existingProduct, name: 'New Name', price: '75.00' }]]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      const result = await repository.update(1, updateDto);

      expect(result).toBeInstanceOf(Product);
      expect(result?.name).toBe('New Name');
      expect(result?.price).toBe(75.00);
    });

    it('Update product in MySQL - product not found', async () => {
      mockPool.execute.mockResolvedValueOnce([[]]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      const result = await repository.update(999, { name: 'New Name' });

      expect(result).toBeNull();
    });
  });

  describe('Pieza p3: Delete product in MySQL', () => {
    it('Delete product in MySQL', async () => {
      const existingProduct = {
        id: 1,
        name: 'Product to Delete',
        price: '50.00',
        stock: 5,
        category: 'Test',
      };

      mockPool.execute
        .mockResolvedValueOnce([[existingProduct]])
        .mockResolvedValueOnce([{ affectedRows: 1 }]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      await expect(repository.delete(1)).resolves.not.toThrow();

      expect(mockPool.execute).toHaveBeenCalledWith(
        expect.stringContaining('DELETE FROM products'),
        [1]
      );
    });

    it('Delete product in MySQL - product not found', async () => {
      mockPool.execute.mockResolvedValueOnce([[]]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      await expect(repository.delete(999)).rejects.toThrow('Product with id 999 not found');
    });
  });
});