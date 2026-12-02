import { Product } from '../../models/product.model';

interface ProductCardProps {
  product: Product;
  onEdit?: (product: Product) => void;
  onDelete?: (productId: number) => void;
}

export function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(price);
  };

  const getStockStatus = (stock: number): { label: string; className: string } => {
    if (stock === 0) {
      return { label: 'Sin stock', className: 'stock-out' };
    }
    if (stock < 10) {
      return { label: `Stock bajo (${stock})`, className: 'stock-low' };
    }
    return { label: `Stock: ${stock}`, className: 'stock-available' };
  };

  const stockStatus = getStockStatus(product.stock);

  return (
    <div className="product-card">
      <div className="product-header">
        <h3 className="product-name">{product.name}</h3>
        <span className="product-category">{product.category}</span>
      </div>

      <div className="product-body">
        <div className="product-price">{formatPrice(product.price)}</div>
        <div className={`product-stock ${stockStatus.className}`}>
          {stockStatus.label}
        </div>
      </div>

      <div className="product-actions">
        {onEdit && (
          <button
            type="button"
            className="btn-edit"
            onClick={() => onEdit(product)}
          >
            Editar
          </button>
        )}
        {onDelete && (
          <button
            type="button"
            className="btn-delete"
            onClick={() => onDelete(product.id)}
          >
            Eliminar
          </button>
        )}
      </div>
    </div>
  );
}