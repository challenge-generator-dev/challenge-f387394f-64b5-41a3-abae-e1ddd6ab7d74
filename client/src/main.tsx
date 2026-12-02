import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { ProductForm } from './components/organisms/ProductForm';

// Raíz de la aplicación: monta el formulario de alta/edición de productos.
function Root() {
  const [savedCount, setSavedCount] = useState<number>(0);

  const handleSaved = () => {
    setSavedCount((previous) => previous + 1);
  };

  return (
    <main className="app-shell">
      <header>
        <h1>Inventario de productos</h1>
        <p role="status" aria-live="polite">
          Productos guardados en esta sesión: {savedCount}
        </p>
      </header>
      <section aria-labelledby="product-form-title">
        <h2 id="product-form-title">Alta de producto</h2>
        <ProductForm onSuccess={handleSaved} />
      </section>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);