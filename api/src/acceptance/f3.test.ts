import { ProductRepository } from '../domain/ports/product.repository';
import { Product, CreateProductDto, UpdateProductDto } from '../domain/models/product.model';
import { ProductRepositorySQLServer } from '../infrastructure/repositories/product-sqlserver.repository';

interface MockMSSQLPool {
  connect: jest.Mock;
  request: jest.Mock;
}

interface MockRequest {
  input: jest.Mock;
  query: jest.Mock;
}

describe('Pieza p4: SQL Server CRUD Operations', () => {
  let mockPool: MockMSSQLPool;
  let mockRequest: MockRequest;
  let productRepository: ProductRepositorySQLServer;
  let originalEnv: NodeJS.ProcessEnv;

  beforeEach(() => {
    originalEnv = { ...process.env };
    process.env.SQLSERVER_HOST = 'localhost';
    process.env.SQLSERVER_DATABASE = 'test_db';
    process.env.SQLSERVER_USER = 'test_user';
    process.env.SQLSERVER_PASSWORD = 'test_pass';
    process.env.SQLSERVER_PORT = '1433';

    mockRequest = {
      input: jest.fn().mockReturnThis(),
      query: jest.fn(),
    };

    mockPool = {
      connect: jest.fn().mockResolvedValue(mockRequest),
      request: jest.fn().mockReturnValue(mockRequest),
    };

    jest.spyOn(mssql, 'ConnectionPool').mockImplementation(() => {
      return mockPool as unknown as mssql.ConnectionPool;
    });

    productRepository = new ProductRepositorySQLServer();
  });

  afterEach(() => {
    process.env = originalEnv;
    jest.restoreAllMocks();
  });

  describe('Pieza p4: Create product in SQL Server', () => {
    it('should create a product in SQL Server database', async () => {
      const createDto: CreateProductDto = {
        name: 'Test Product',
        price: 99.99,
        stock: 10,
        category: 'Electronics',
      };

      const mockResult = {
        recordset: [
          {
            id: 1,
            name: 'Test Product',
            price: 99.99,
            stock: 10,
            category: 'Electronics',
          },
        ],
      };

      mockRequest.query.mockResolvedValue(mockResult);

      const result = await productRepository.create(createDto);

      expect(result).toBeInstanceOf(Product);
      expect(result.id).toBe(1);
      expect(result.name).toBe('Test Product');
      expect(result.price).toBe(99.99);
      expect(result.stock).toBe(10);
      expect(result.category).toBe('Electronics');
      expect(mockPool.connect).toHaveBeenCalled();
      expect(mockRequest.input).toHaveBeenCalledWith('name', expect.anything(), 'Test Product');
      expect(mockRequest.input).toHaveBeenCalledWith('price', expect.anything(), 99.99);
      expect(mockRequest.input).toHaveBeenCalledWith('stock', expect.anything(), 10);
      expect(mockRequest.input).toHaveBeenCalledWith('category', expect.anything(), 'Electronics');
      expect(mockRequest.query).toHaveBeenCalled();
    });
  });

  describe('Pieza p4: Read product from SQL Server', () => {
    it('should read a product from SQL Server database by id', async () => {
      const mockResult = {
        recordset: [
          {
            id: 1,
            name: 'Test Product',
            price: 99.99,
            stock: 10,
            category: 'Electronics',
          },
        ],
      };

      mockRequest.query.mockResolvedValue(mockResult);

      const result = await productRepository.findById(1);

      expect(result).toBeInstanceOf(Product);
      expect(result?.id).toBe(1);
      expect(result?.name).toBe('Test Product');
      expect(result?.price).toBe(99.99);
      expect(result?.stock).toBe(10);
      expect(result?.category).toBe('Electronics');
      expect(mockRequest.input).toHaveBeenCalledWith('id', expect.anything(), 1);
      expect(mockRequest.query).toHaveBeenCalled();
    });

    it('should return null when product does not exist', async () => {
      const mockResult = {
        recordset: [],
      };

      mockRequest.query.mockResolvedValue(mockResult);

      const result = await productRepository.findById(999);

      expect(result).toBeNull();
      expect(mockRequest.input).toHaveBeenCalledWith('id', expect.anything(), 999);
      expect(mockRequest.query).toHaveBeenCalled();
    });

    it('should read all products from SQL Server database', async () => {
      const mockResult = {
        recordset: [
          {
            id: 1,
            name: 'Product 1',
            price: 10.0,
            stock: 5,
            category: 'A',
          },
          {
            id: 2,
            name: 'Product 2',
            price: 20.0,
            stock: 10,
            category: 'B',
          },
        ],
      };

      mockRequest.query.mockResolvedValue(mockResult);

      const result = await productRepository.findAll();

      expect(result).toHaveLength(2);
      expect(result[0]).toBeInstanceOf(Product);
      expect(result[1]).toBeInstanceOf(Product);
      expect(mockRequest.query).toHaveBeenCalled();
    });
  });

  describe('Pieza p4: Update product in SQL Server', () => {
    it('should update a product in SQL Server database', async () => {
      const findByIdMock = {
        recordset: [
          {
            id: 1,
            name: 'Old Name',
            price: 10.0,
            stock: 5,
            category: 'Old Category',
          },
        ],
      };

      const updateMock = {
        recordset: [
          {
            id: 1,
            name: 'New Name',
            price: 15.0,
            stock: 10,
            category: 'New Category',
          },
        ],
      };

      mockRequest.query
        .mockResolvedValueOnce(findByIdMock)
        .mockResolvedValueOnce(updateMock);

      const updateDto: UpdateProductDto = {
        name: 'New Name',
        price: 15.0,
        stock: 10,
        category: 'New Category',
      };

      const result = await productRepository.update(1, updateDto);

      expect(result).toBeInstanceOf(Product);
      expect(result?.name).toBe('New Name');
      expect(result?.price).toBe(15.0);
      expect(result?.stock).toBe(10);
      expect(result?.category).toBe('New Category');
    });

    it('should return null when updating non-existent product', async () => {
      const findByIdMock = {
        recordset: [],
      };

      mockRequest.query.mockResolvedValue(findByIdMock);

      const updateDto: UpdateProductDto = {
        name: 'New Name',
      };

      const result = await productRepository.update(999, updateDto);

      expect(result).toBeNull();
    });
  });

  describe('Pieza p4: Delete product in SQL Server', () => {
    it('should delete a product from SQL Server database', async () => {
      mockRequest.query.mockResolvedValue({});

      await productRepository.delete(1);

      expect(mockRequest.input).toHaveBeenCalledWith('id', expect.anything(), 1);
      expect(mockRequest.query).toHaveBeenCalled();
    });
  });
});