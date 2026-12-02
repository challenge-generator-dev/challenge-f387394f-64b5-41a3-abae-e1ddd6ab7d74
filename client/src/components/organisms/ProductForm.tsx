import { useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import type { Product, CreateProductDto, UpdateProductDto } from '../../models/product.model';
import ProductService from '../../services/product.service';

// Formulario de alta y edición de productos. Delega la persistencia en el servicio HTTP.
interface ProductFormProps {
  product?: Product;
  onSuccess?: () => void;
}

const productService = new ProductService();

const EMPTY_PRODUCT: CreateProductDto = {
  name: '',
  price: 0,
  stock: 0,
  category: '',
};

export function ProductForm({ product, onSuccess }: ProductFormProps) {
  const [formData, setFormData] = useState<CreateProductDto>({
    name: product?.name ?? '',
    price: product?.price ?? 0,
    stock: product?.stock ?? 0,
    category: product?.category ?? '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEditing = product !== undefined;

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' || name === 'stock' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (product) {
        const updateData: UpdateProductDto = {
          name: formData.name,
          price: formData.price,
          stock: formData.stock,
          category: formData.category,
        };
        await productService.updateProduct(product.id, updateData);
      } else {
        await productService.createProduct(formData);
        setFormData(EMPTY_PRODUCT);
      }

      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar el producto');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="product-form" noValidate={false}>
      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="name">Nombre del producto</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          minLength={3}
          maxLength={100}
        />
      </div>

      <div className="form-group">
        <label htmlFor="price">Precio</label>
        <input
          type="number"
          id="price"
          name="price"
          value={formData.price}
          onChange={handleChange}
          required
          min={0}
          step={0.01}
        />
      </div>

      <div className="form-group">
        <label htmlFor="stock">Stock</label>
        <input
          type="number"
          id="stock"
          name="stock"
          value={formData.stock}
          onChange={handleChange}
          required
          min={0}
          step={1}
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">Categoría</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Seleccionar categoría</option>
          <option value="electronics">Electrónica</option>
          <option value="clothing">Ropa</option>
          <option value="food">Alimentos</option>
          <option value="books">Libros</option>
          <option value="other">Otros</option>
        </select>
      </div>

      <button type="submit" disabled={loading}>
        {loading ? 'Guardando...' : isEditing ? 'Actualizar producto' : 'Crear producto'}
      </button>
    </form>
  );
}